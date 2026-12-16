import express from 'express';
import crypto from 'node:crypto';
import path from 'node:path';
import multer from 'multer';
import { getDb, getStorageDir } from '../../db/database.js';
import { authenticate, authorize } from '../identity/index.js';
import { AppError, recordAudit, createNotification, createException } from '../shared/utils.js';

export const receivingRouter = express.Router();
receivingRouter.use(authenticate);

const photoUpload = multer({
  storage: multer.diskStorage({
    destination: (_req, _file, cb) => cb(null, getStorageDir()),
    filename: (_req, file, cb) => {
      const ext = path.extname(file.originalname || '').toLowerCase() || '.jpg';
      cb(null, `gr-photo-${Date.now()}-${crypto.randomUUID().slice(0, 6)}${ext}`);
    },
  }),
  limits: { fileSize: 8 * 1024 * 1024 },
});

// GET /api/v1/receipts
receivingRouter.get('/', (req, res, next) => {
  try {
    const db = getDb();
    const { warehouse, status, search } = req.query;
    const clauses = ['organization_id = ?'];
    const params = [req.user.organization_id];

    if (warehouse && warehouse !== 'Semua Gudang' && warehouse !== 'all') {
      clauses.push('warehouse_name = ?');
      params.push(warehouse);
    }
    if (status && status !== 'Semua' && status !== 'all') {
      clauses.push('discrepancy_status LIKE ?');
      params.push(`%${status}%`);
    }
    if (search) {
      clauses.push('(gr_number LIKE ? OR shipment_number LIKE ? OR po_number LIKE ? OR warehouse_name LIKE ?)');
      const q = `%${search}%`;
      params.push(q, q, q, q);
    }

    const rows = db
      .prepare(`SELECT * FROM goods_receipts WHERE ${clauses.join(' AND ')} ORDER BY created_at DESC`)
      .all(...params);

    const allRows = db.prepare('SELECT * FROM goods_receipts WHERE organization_id = ?').all(req.user.organization_id);
    const summary = {
      arrived_today: allRows.length,
      waiting_unload: allRows.filter((r) => r.discrepancy_status === 'Menunggu Bongkar').length,
      completed: allRows.filter((r) => r.discrepancy_status.startsWith('Sesuai')).length,
      discrepancy_or_damaged: allRows.filter((r) => r.discrepancy_status.startsWith('Selisih') || r.discrepancy_status.startsWith('Rusak')).length,
    };

    res.json({ data: rows, summary });
  } catch (err) {
    next(err);
  }
});

// POST /api/v1/receipts (KF-11 Penjadwalan Penerimaan / Dock Appointment)
receivingRouter.post('/', authorize('WAREHOUSE', 'LOGISTICS', 'MANAGEMENT'), (req, res, next) => {
  try {
    const db = getDb();
    const {
      shipment_id,
      warehouse_name,
      dock_slot = 'Dock A-01',
      appointment_at,
      unit_label = 'Koli',
      qty_expected,
      discrepancy_note,
    } = req.body || {};
    if (!shipment_id || !warehouse_name || !qty_expected) {
      throw new AppError(400, 'VALIDATION_ERROR', 'Shipment, gudang tujuan, dan kuantitas diharapkan wajib diisi.');
    }

    const shipment = db
      .prepare('SELECT * FROM shipments WHERE (id = ? OR shipment_number = ?) AND organization_id = ?')
      .get(shipment_id, shipment_id, req.user.organization_id);
    if (!shipment) throw new AppError(404, 'SHIPMENT_NOT_FOUND', 'Shipment tidak ditemukan.');

    const grNum = `GR-${new Date().getFullYear()}-${String(Math.floor(1000 + Math.random() * 8999))}`;
    const id = `gr-${crypto.randomUUID().slice(0, 8)}`;

    db.prepare(`
      INSERT INTO goods_receipts (
        id, organization_id, gr_number, shipment_id, shipment_number, po_number,
        warehouse_name, dock_slot, appointment_at, unit_label, qty_expected, qty_received, qty_damaged,
        discrepancy_status, discrepancy_note, stock_status
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0, 0, 'Menunggu Bongkar', ?, 'Pending')
    `).run(
      id,
      req.user.organization_id,
      grNum,
      shipment.id,
      shipment.shipment_number,
      shipment.po_number || '-',
      warehouse_name,
      dock_slot,
      appointment_at || new Date(Date.now() + 24 * 3600 * 1000).toISOString(),
      unit_label,
      Number(qty_expected),
      discrepancy_note || `Jadwal bongkar ${dock_slot}`
    );

    recordAudit(db, {
      orgId: req.user.organization_id,
      user: req.user,
      action: 'GOODS_RECEIPT_SCHEDULED',
      entityType: 'SHIPMENT',
      entityId: shipment.id,
      after: { label: `${grNum} (${warehouse_name})` },
      requestId: req.requestId,
    });

    const created = db.prepare('SELECT * FROM goods_receipts WHERE id = ?').get(id);
    res.status(201).json({ data: created });
  } catch (err) {
    next(err);
  }
});

// PATCH /api/v1/receipts/:id/record (Catat Penerimaan + Unggah Foto Bukti)
receivingRouter.patch(
  '/:id/record',
  authorize('WAREHOUSE', 'LOGISTICS', 'MANAGEMENT'),
  photoUpload.single('photo'),
  (req, res, next) => {
    try {
      const db = getDb();
      const gr = db
        .prepare('SELECT * FROM goods_receipts WHERE id = ? AND organization_id = ?')
        .get(req.params.id, req.user.organization_id);
      if (!gr) throw new AppError(404, 'RECEIPT_NOT_FOUND', 'Data Goods Receipt tidak ditemukan.');

      const qtyReceived = Number(req.body?.qty_received ?? gr.qty_received);
      const qtyDamaged = Number(req.body?.qty_damaged ?? 0);
      const note = req.body?.discrepancy_note ?? gr.discrepancy_note;

      if (qtyReceived < 0 || qtyDamaged < 0) {
        throw new AppError(422, 'INVALID_QUANTITY', 'Kuantitas diterima dan rusak tidak boleh bernilai negatif.');
      }

      let statusText = 'Sesuai (Lengkap)';
      const diff = qtyReceived - Number(gr.qty_expected);
      if (qtyDamaged > 0) {
        statusText = `Rusak (${qtyDamaged} Kemasan)`;
      } else if (diff < 0) {
        statusText = `Selisih (${diff} ${gr.unit_label})`;
      } else if (diff > 0) {
        statusText = `Selisih (+${diff} ${gr.unit_label})`;
      }

      const photoName = req.file ? req.file.originalname : gr.photo_name;
      const photoPath = req.file ? `/uploads/${req.file.filename}` : gr.photo_path;

      db.prepare(`
        UPDATE goods_receipts
        SET qty_received = ?, qty_damaged = ?, discrepancy_status = ?, discrepancy_note = ?,
            photo_name = ?, photo_path = ?, received_by = ?, received_at = ?, updated_at = datetime('now')
        WHERE id = ?
      `).run(
        qtyReceived,
        qtyDamaged,
        statusText,
        note,
        photoName,
        photoPath,
        req.user.full_name,
        new Date().toISOString(),
        gr.id
      );

      // Sync shipment to Goods Received (Stage 8)
      if (gr.shipment_id) {
        db.prepare("UPDATE shipments SET status = 'Goods Received', current_stage = MAX(current_stage, 8), updated_at = datetime('now') WHERE id = ?").run(gr.shipment_id);
        db.prepare("UPDATE milestones SET status = 'COMPLETED', actual_date = COALESCE(actual_date, ?), updated_by = ? WHERE shipment_id = ? AND stage_number <= 8").run(
          new Date().toISOString().slice(0, 10),
          req.user.full_name,
          gr.shipment_id
        );
      }

      if (qtyDamaged > 0 || diff !== 0) {
        createNotification(db, {
          orgId: req.user.organization_id,
          title: `Selisih / Kerusakan Penerimaan: ${gr.gr_number}`,
          message: `${gr.shipment_number} di ${gr.warehouse_name}: ${statusText}. ${note || ''}`,
          severity: 'HIGH',
          category: 'RECEIPT',
          entityType: 'RECEIPT',
          entityId: gr.id,
        });
        createException(db, {
          orgId: req.user.organization_id,
          severity: qtyDamaged > 0 ? 'Tinggi' : 'Sedang',
          exceptionType: qtyDamaged > 0 ? 'Barang Rusak (Damaged)' : 'Selisih Kuantitas (Shortage)',
          entityType: 'RECEIPT',
          entityId: gr.id,
          entityRef: `${gr.gr_number} / ${gr.shipment_number}`,
          title: `${statusText} di ${gr.warehouse_name}`,
          description: note || `Diharapkan ${gr.qty_expected}, diterima ${qtyReceived}, rusak ${qtyDamaged}.`,
          ownerName: req.user.full_name,
          ownerRole: req.user.role,
        });
      }

      // Automatically move damaged items to Quarantine stock status
      const autoStockStatus = qtyDamaged > 0 || diff !== 0 ? 'Quarantine' : 'Available';
      db.prepare('UPDATE goods_receipts SET stock_status = ? WHERE id = ?').run(autoStockStatus, gr.id);

      recordAudit(db, {
        orgId: req.user.organization_id,
        user: req.user,
        action: 'GOODS_RECEIPT_RECORDED',
        entityType: 'SHIPMENT',
        entityId: gr.shipment_id || gr.id,
        before: { label: `${gr.qty_received}/${gr.qty_expected} (${gr.discrepancy_status})` },
        after: { label: `${qtyReceived}/${gr.qty_expected} (${statusText})` },
        reason: note || `Penerimaan dicatat oleh ${req.user.full_name}`,
        requestId: req.requestId,
      });

      const updated = db.prepare('SELECT * FROM goods_receipts WHERE id = ?').get(gr.id);
      res.json({ data: updated });
    } catch (err) {
      next(err);
    }
  }
);

// PATCH /api/v1/receipts/:id/putaway (KF-16 Barang Masuk Stok Gudang & Karantina)
receivingRouter.patch('/:id/putaway', authorize('WAREHOUSE', 'MANAGEMENT'), (req, res, next) => {
  try {
    const db = getDb();
    const gr = db
      .prepare('SELECT * FROM goods_receipts WHERE id = ? AND organization_id = ?')
      .get(req.params.id, req.user.organization_id);
    if (!gr) throw new AppError(404, 'RECEIPT_NOT_FOUND', 'Data Goods Receipt tidak ditemukan.');

    const { putaway_location, stock_status, qc_release_note } = req.body || {};
    if (!putaway_location?.trim()) {
      throw new AppError(400, 'VALIDATION_ERROR', 'Lokasi rak / penyimpanan gudang wajib diisi.');
    }

    const allowedStatuses = ['Available', 'Quarantine', 'Blocked', 'Damaged'];
    const nextStatus = allowedStatuses.includes(stock_status) ? stock_status : 'Available';

    // KF-13 & KF-16: Damaged goods cannot enter Available stock without explicit QC release note
    if (gr.qty_damaged > 0 && nextStatus === 'Available' && !String(qc_release_note || '').trim()) {
      throw new AppError(
        422,
        'QC_RELEASE_REQUIRED',
        'Barang dengan temuan kerusakan tidak boleh masuk stok Available tanpa catatan pelepasan Quality Control.'
      );
    }

    db.prepare(
      "UPDATE goods_receipts SET putaway_location = ?, stock_status = ?, version = version + 1, updated_at = datetime('now') WHERE id = ?"
    ).run(putaway_location.trim(), nextStatus, gr.id);

    recordAudit(db, {
      orgId: req.user.organization_id,
      user: req.user,
      action: 'WAREHOUSE_PUTAWAY_CONFIRMED',
      entityType: 'RECEIPT',
      entityId: gr.id,
      before: { putaway_location: gr.putaway_location, stock_status: gr.stock_status },
      after: { putaway_location: putaway_location.trim(), stock_status: nextStatus },
      reason: qc_release_note || `Putaway ke lokasi ${putaway_location.trim()}`,
      requestId: req.requestId,
    });

    res.json({ data: db.prepare('SELECT * FROM goods_receipts WHERE id = ?').get(gr.id) });
  } catch (err) {
    next(err);
  }
});
