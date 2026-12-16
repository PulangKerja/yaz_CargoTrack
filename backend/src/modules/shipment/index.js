import express from 'express';
import crypto from 'node:crypto';
import { getDb } from '../../db/database.js';
import { authenticate, authorize } from '../identity/index.js';
import { AppError, assertVersionMatch, recordAudit, createNotification, createException, toCsv } from '../shared/utils.js';

export const shipmentRouter = express.Router();
shipmentRouter.use(authenticate);

const STAGE_TEMPLATES = [
  [1, 'PO_CREATED', 'PO Dibuat'],
  [2, 'GOODS_READY', 'Barang Siap'],
  [3, 'BOOKING_CONFIRMED', 'Booking Dikonfirmasi'],
  [4, 'DEPARTED_ORIGIN', 'Berangkat dari Asal'],
  [5, 'ARRIVED_DESTINATION', 'Tiba di Tujuan'],
  [6, 'CUSTOMS_CLEARANCE', 'Customs Clearance'],
  [7, 'PORT_RELEASED', 'Keluar Pelabuhan'],
  [8, 'WAREHOUSE_ARRIVED', 'Tiba di Gudang'],
  [9, 'CLOSED', 'Ditutup'],
];

const STAGE_TO_STATUS = {
  1: 'Draft',
  2: 'Booked',
  3: 'Booked',
  4: 'In Transit',
  5: 'Arrived',
  6: 'Customs In Progress',
  7: 'Out for Delivery',
  8: 'Goods Received',
  9: 'Closed',
};

// GET /api/v1/shipments
shipmentRouter.get('/', (req, res, next) => {
  try {
    const db = getDb();
    const { jenis, moda, status, delayed, search, range } = req.query;
    const clauses = ['organization_id = ?'];
    const params = [req.user.organization_id];

    if (jenis && jenis !== 'all' && jenis !== 'semua') {
      clauses.push('lower(shipment_type) = lower(?)');
      params.push(jenis);
    }
    if (moda && moda !== 'all' && moda !== 'semua') {
      clauses.push('lower(mode) = lower(?)');
      params.push(moda);
    }
    if (status && status !== 'all' && status !== 'semua') {
      if (status === 'Customs Clearance') {
        clauses.push("status IN ('Customs In Progress','Customs Cleared','Customs Clearance')");
      } else if (status === 'Tiba di Tujuan') {
        clauses.push("status IN ('Arrived','Goods Received','Tiba di Tujuan','Closed')");
      } else if (status === 'Tertahan') {
        clauses.push("status IN ('Tertahan','Customs Hold')");
      } else {
        clauses.push('status = ?');
        params.push(status);
      }
    }
    if (delayed === 'true' || delayed === '1') {
      clauses.push('is_delayed = 1');
    }
    if (search) {
      clauses.push(
        '(shipment_number LIKE ? OR po_number LIKE ? OR supplier_name LIKE ? OR bl_or_awb LIKE ? OR container_number LIKE ? OR origin_port_name LIKE ? OR destination_port_name LIKE ?)'
      );
      const q = `%${search}%`;
      params.push(q, q, q, q, q, q, q);
    }
    if (range === 'week' || range === 'next14') {
      // Keep active non-closed shipments for upcoming window
      clauses.push("status NOT IN ('Closed','Cancelled')");
    }

    const rows = db
      .prepare(`SELECT * FROM shipments WHERE ${clauses.join(' AND ')} ORDER BY updated_at DESC, created_at DESC`)
      .all(...params);

    const allRows = db.prepare('SELECT status, mode, is_delayed FROM shipments WHERE organization_id = ?').all(req.user.organization_id);
    const summary = {
      total: allRows.length,
      in_transit: allRows.filter((s) => s.status === 'In Transit').length,
      in_transit_sea: allRows.filter((s) => s.status === 'In Transit' && s.mode === 'Laut').length,
      in_transit_air: allRows.filter((s) => s.status === 'In Transit' && s.mode === 'Udara').length,
      held_or_exception: allRows.filter((s) => ['Tertahan', 'Customs Hold'].includes(s.status) || s.is_delayed === 1).length,
      arriving_this_week: allRows.filter((s) => ['Arrived', 'Customs In Progress', 'Customs Cleared', 'Out for Delivery'].includes(s.status)).length,
    };

    res.json({ data: rows, summary });
  } catch (err) {
    next(err);
  }
});

// GET /api/v1/shipments/export/csv
shipmentRouter.get('/export/csv', (req, res, next) => {
  try {
    const db = getDb();
    const rows = db
      .prepare('SELECT * FROM shipments WHERE organization_id = ? ORDER BY created_at DESC')
      .all(req.user.organization_id);

    const csv = toCsv(rows, [
      { key: 'shipment_number', label: 'Nomor Shipment' },
      { key: 'po_number', label: 'Nomor PO' },
      { key: 'shipment_type', label: 'Jenis' },
      { key: 'mode', label: 'Moda' },
      { key: 'supplier_name', label: 'Pemasok' },
      { key: 'bl_or_awb', label: 'BL / AWB' },
      { key: 'container_number', label: 'Kontainer' },
      { key: 'origin_port_name', label: 'Asal' },
      { key: 'destination_port_name', label: 'Tujuan' },
      { key: 'etd', label: 'ETD' },
      { key: 'eta_current', label: 'ETA Terbaru' },
      { key: 'delay_days', label: 'Deviasi (Hari)' },
      { key: 'status', label: 'Status' },
    ]);

    recordAudit(db, {
      orgId: req.user.organization_id,
      user: req.user,
      action: 'EXPORT_SHIPMENTS_CSV',
      entityType: 'SHIPMENT',
      entityId: 'ALL',
      requestId: req.requestId,
    });

    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader('Content-Disposition', 'attachment; filename="shipments-tracking.csv"');
    res.send(csv);
  } catch (err) {
    next(err);
  }
});

// GET /api/v1/shipments/:id
shipmentRouter.get('/:id', (req, res, next) => {
  try {
    const db = getDb();
    const shipment = db
      .prepare('SELECT * FROM shipments WHERE (id = ? OR shipment_number = ?) AND organization_id = ?')
      .get(req.params.id, req.params.id, req.user.organization_id);
    if (!shipment) {
      throw new AppError(404, 'SHIPMENT_NOT_FOUND', 'Shipment tidak ditemukan.');
    }

    const milestones = db
      .prepare('SELECT * FROM milestones WHERE shipment_id = ? ORDER BY stage_number ASC')
      .all(shipment.id);

    const audits = db
      .prepare("SELECT * FROM audit_events WHERE entity_type = 'SHIPMENT' AND entity_id = ? ORDER BY occurred_at DESC")
      .all(shipment.id);

    const documents = db
      .prepare('SELECT * FROM documents WHERE shipment_id = ? ORDER BY is_mandatory DESC, title ASC')
      .all(shipment.id);

    const customs = db
      .prepare('SELECT * FROM customs_declarations WHERE shipment_id = ?')
      .all(shipment.id);

    const receipts = db
      .prepare('SELECT * FROM goods_receipts WHERE shipment_id = ?')
      .all(shipment.id);

    const costs = db
      .prepare('SELECT * FROM costs WHERE shipment_id = ?')
      .all(shipment.id);

    const exceptions = db
      .prepare("SELECT * FROM exceptions WHERE (entity_id = ? OR entity_ref LIKE ?) ORDER BY created_at DESC")
      .all(shipment.id, `%${shipment.shipment_number}%`);

    let containers = [];
    try {
      containers = shipment.containers_json ? JSON.parse(shipment.containers_json) : [];
    } catch {
      containers = [];
    }
    if (containers.length === 0 && shipment.container_number) {
      containers = [{ number: shipment.container_number, size: shipment.mode === 'Udara' ? 'Air ULD' : "40' HC", seal: shipment.seal_number || '-', weight_kg: 0 }];
    }

    res.json({
      data: {
        ...shipment,
        containers,
        milestones,
        audits: audits.map((a) => ({
          ...a,
          before: a.before_json ? JSON.parse(a.before_json) : null,
          after: a.after_json ? JSON.parse(a.after_json) : null,
        })),
        documents,
        customs,
        receipts,
        costs,
        exceptions,
      },
    });
  } catch (err) {
    next(err);
  }
});

// GET /api/v1/shipments/:id/timeline
shipmentRouter.get('/:id/timeline', (req, res, next) => {
  try {
    const db = getDb();
    const shipment = db
      .prepare('SELECT id, shipment_number, status, current_stage FROM shipments WHERE (id = ? OR shipment_number = ?) AND organization_id = ?')
      .get(req.params.id, req.params.id, req.user.organization_id);
    if (!shipment) throw new AppError(404, 'SHIPMENT_NOT_FOUND', 'Shipment tidak ditemukan.');

    const milestones = db.prepare('SELECT * FROM milestones WHERE shipment_id = ? ORDER BY stage_number ASC').all(shipment.id);
    res.json({ data: { shipment, milestones } });
  } catch (err) {
    next(err);
  }
});

// POST /api/v1/shipments
shipmentRouter.post('/', authorize('LOGISTICS', 'PROCUREMENT', 'FORWARDER', 'MANAGEMENT'), (req, res, next) => {
  try {
    const db = getDb();
    const {
      shipment_number,
      shipment_type = 'Impor',
      mode = 'Laut',
      po_id,
      po_number,
      qty_to_ship,
      supplier_name,
      origin_country = 'Tiongkok',
      forwarder_name = 'Maersk Logistics Indonesia',
      broker_name = 'PT Mitra Kepabeanan',
      carrier_name = 'Maersk Line',
      vessel_or_flight = 'MV CargoTrack Voyager / V.101E',
      bl_or_awb,
      container_number,
      seal_number,
      origin_port_code = 'CNSHA',
      origin_port_name = 'Shanghai (CNSHA)',
      destination_port_code = 'IDTPP',
      destination_port_name = 'Tanjung Priok (IDTPP)',
      etd,
      eta_initial,
      cargo_summary,
      is_priority = 0,
    } = req.body || {};

    let resolvedPo = null;
    if (po_id || po_number) {
      resolvedPo = db
        .prepare('SELECT * FROM purchase_orders WHERE (id = ? OR po_number = ?) AND organization_id = ?')
        .get(po_id || '', po_number || '', req.user.organization_id);
    }

    const finalSupplier = supplier_name || resolvedPo?.supplier_name;
    if (!finalSupplier || !etd || !eta_initial) {
      throw new AppError(400, 'VALIDATION_ERROR', 'Pemasok, ETD, dan ETA awal wajib diisi.');
    }

    // Quantity over-allocation guard (PRD Fitur MVP #1)
    if (resolvedPo && qty_to_ship && Number(qty_to_ship) > 0) {
      const items = db.prepare('SELECT * FROM purchase_order_items WHERE po_id = ?').all(resolvedPo.id);
      if (items.length > 0) {
        const primaryItem = items[0];
        const remaining = Number(primaryItem.qty_ordered) - Number(primaryItem.qty_shipped);
        if (Number(qty_to_ship) > remaining && req.user.role !== 'ADMIN') {
          throw new AppError(
            422,
            'QTY_EXCEEDS_PO',
            `Kuantitas shipment (${qty_to_ship}) melebihi sisa kuantitas terbuka PO (${remaining} ${primaryItem.unit}).`
          );
        }
        const newShipped = Math.min(Number(primaryItem.qty_ordered), Number(primaryItem.qty_shipped) + Number(qty_to_ship));
        db.prepare('UPDATE purchase_order_items SET qty_shipped = ? WHERE id = ?').run(newShipped, primaryItem.id);
        const newPoStatus = newShipped >= Number(primaryItem.qty_ordered) ? 'Fully Shipped' : 'Partial Shipped';
        db.prepare("UPDATE purchase_orders SET status = ?, updated_at = datetime('now') WHERE id = ?").run(newPoStatus, resolvedPo.id);
      }
    }

    const num = shipment_number?.trim() || `SHP-${new Date().getFullYear()}-${String(Math.floor(1100 + Math.random() * 8800))}`;
    const exists = db.prepare('SELECT id FROM shipments WHERE shipment_number = ?').get(num);
    if (exists) throw new AppError(409, 'DUPLICATE_SHIPMENT_NUMBER', `Nomor shipment ${num} sudah digunakan.`);

    db.prepare(`
      INSERT INTO shipments (
        id, organization_id, shipment_number, shipment_type, mode, status, current_stage,
        po_id, po_number, supplier_name, origin_country, forwarder_name, broker_name,
        carrier_name, vessel_or_flight, bl_or_awb, container_number, seal_number,
        origin_port_code, origin_port_name, destination_port_code, destination_port_name,
        etd, eta_initial, eta_current, estimated_port_exit, is_priority, cargo_summary, created_by
      ) VALUES (?, ?, ?, ?, ?, 'In Transit', 4, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(
      num,
      req.user.organization_id,
      num,
      shipment_type,
      mode,
      resolvedPo?.id || null,
      resolvedPo?.po_number || po_number || null,
      finalSupplier,
      origin_country || resolvedPo?.origin_country || 'Tiongkok',
      forwarder_name,
      broker_name,
      carrier_name,
      vessel_or_flight,
      bl_or_awb || (mode === 'Udara' ? `AWB: 126-${Math.floor(10000000 + Math.random() * 89999999)}` : `BL: MAEU${Math.floor(10000000 + Math.random() * 89999999)}`),
      container_number || (mode === 'Udara' ? 'ULD-AIR-01' : `MSKU${Math.floor(1000000 + Math.random() * 8999999)} (40' HC)`),
      seal_number || `SL-${Math.floor(100000 + Math.random() * 899999)}`,
      origin_port_code,
      origin_port_name,
      destination_port_code,
      destination_port_name,
      etd,
      eta_initial,
      eta_initial,
      eta_initial,
      is_priority ? 1 : 0,
      cargo_summary || 'Kargo Komersial',
      req.user.id
    );

    // Initialize 9 standard milestones
    const insertMilestone = db.prepare(`
      INSERT INTO milestones (
        id, shipment_id, stage_number, code, title, status, planned_date, estimated_date, actual_date, location, updated_by
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    const baseMs = new Date(etd).getTime();
    for (const [stageNum, code, title] of STAGE_TEMPLATES) {
      const planned = new Date(baseMs + (stageNum - 4) * 3 * 86400000).toISOString().slice(0, 10);
      const mStatus = stageNum < 4 ? 'COMPLETED' : stageNum === 4 ? 'IN_PROGRESS' : 'PENDING';
      const actual = stageNum < 4 ? planned : null;
      insertMilestone.run(
        `${num}-m-${stageNum}`,
        num,
        stageNum,
        code,
        title,
        mStatus,
        planned,
        planned,
        actual,
        stageNum <= 4 ? origin_port_name : destination_port_name,
        req.user.full_name
      );
    }

    recordAudit(db, {
      orgId: req.user.organization_id,
      user: req.user,
      action: 'SHIPMENT_CREATED',
      entityType: 'SHIPMENT',
      entityId: num,
      after: { label: 'In Transit', shipment_number: num, mode, etd, eta: eta_initial },
      reason: 'Pembuatan shipment baru dari sistem operasional',
      requestId: req.requestId,
    });

    const created = db.prepare('SELECT * FROM shipments WHERE id = ?').get(num);
    res.status(201).json({ data: created });
  } catch (err) {
    next(err);
  }
});

// PATCH /api/v1/shipments/:id/eta (KF-08 Perubahan ETA)
shipmentRouter.patch('/:id/eta', authorize('LOGISTICS', 'FORWARDER', 'MANAGEMENT'), (req, res, next) => {
  try {
    const db = getDb();
    const shipment = db
      .prepare('SELECT * FROM shipments WHERE (id = ? OR shipment_number = ?) AND organization_id = ?')
      .get(req.params.id, req.params.id, req.user.organization_id);
    if (!shipment) throw new AppError(404, 'SHIPMENT_NOT_FOUND', 'Shipment tidak ditemukan.');

    const { eta_current, reason, version } = req.body || {};
    assertVersionMatch(version, shipment.version, `Shipment ${shipment.shipment_number}`);
    if (!eta_current || !reason?.trim()) {
      throw new AppError(422, 'VALIDATION_ERROR', 'ETA terbaru dan alasan perubahan ETA wajib diisi untuk audit.');
    }

    const initialMs = new Date(shipment.eta_initial).getTime();
    const newMs = new Date(eta_current).getTime();
    const delayDays = Math.max(0, Math.round((newMs - initialMs) / 86400000));
    const isDelayed = delayDays > 0 ? 1 : 0;

    db.prepare(`
      UPDATE shipments
      SET eta_current = ?, delay_days = ?, is_delayed = ?, delay_reason = ?,
          version = version + 1, updated_at = datetime('now')
      WHERE id = ?
    `).run(eta_current, delayDays, isDelayed, reason.trim(), shipment.id);

    recordAudit(db, {
      orgId: req.user.organization_id,
      user: req.user,
      action: 'ETA_UPDATED',
      entityType: 'SHIPMENT',
      entityId: shipment.id,
      before: { label: shipment.eta_current },
      after: { label: eta_current },
      reason: reason.trim(),
      requestId: req.requestId,
    });

    if (delayDays > 0) {
      createNotification(db, {
        orgId: req.user.organization_id,
        title: `Perubahan ETA (+${delayDays} Hari): ${shipment.shipment_number}`,
        message: `${shipment.shipment_number} (${shipment.origin_port_code} → ${shipment.destination_port_code}): ${reason.trim()}`,
        severity: delayDays >= 3 ? 'CRITICAL' : 'HIGH',
        category: 'DELAY',
        entityType: 'SHIPMENT',
        entityId: shipment.id,
      });
      createException(db, {
        orgId: req.user.organization_id,
        severity: delayDays >= 3 ? 'Kritis' : 'Tinggi',
        exceptionType: `Keterlambatan ETA (+${delayDays} Hari)`,
        entityType: 'SHIPMENT',
        entityId: shipment.id,
        entityRef: shipment.shipment_number,
        title: `Pergeseran ETA +${delayDays} hari pada ${shipment.shipment_number}`,
        description: reason.trim(),
        ownerName: req.user.full_name,
        ownerRole: req.user.role,
      });
    }

    const updated = db.prepare('SELECT * FROM shipments WHERE id = ?').get(shipment.id);
    res.json({ data: updated });
  } catch (err) {
    next(err);
  }
});

// POST /api/v1/shipments/:id/events (KF-07 Pembaruan Milestone & Status)
shipmentRouter.post('/:id/events', authorize('LOGISTICS', 'FORWARDER', 'CUSTOMS_BROKER', 'WAREHOUSE', 'MANAGEMENT'), (req, res, next) => {
  try {
    const db = getDb();
    const shipment = db
      .prepare('SELECT * FROM shipments WHERE (id = ? OR shipment_number = ?) AND organization_id = ?')
      .get(req.params.id, req.params.id, req.user.organization_id);
    if (!shipment) throw new AppError(404, 'SHIPMENT_NOT_FOUND', 'Shipment tidak ditemukan.');

    if (['Closed', 'Cancelled'].includes(shipment.status)) {
      throw new AppError(422, 'SHIPMENT_TERMINAL', 'Shipment sudah ditutup atau dibatalkan.');
    }

    const { stage_number, status_override, actual_date, location, notes } = req.body || {};
    const targetStage = Number(stage_number || shipment.current_stage);

    if (targetStage < 1 || targetStage > 9) {
      throw new AppError(400, 'INVALID_STAGE', 'Nomor tahap milestone harus antara 1 sampai 9.');
    }
    if (targetStage < shipment.current_stage && !status_override) {
      throw new AppError(422, 'BACKWARD_TRANSITION_FORBIDDEN', 'Transisi mundur milestone dilarang oleh aturan workflow.');
    }

    const nowDate = actual_date || new Date().toISOString().slice(0, 10);

    // Complete previous stages and set target stage
    for (let s = 1; s <= 9; s++) {
      if (s < targetStage) {
        db.prepare(`
          UPDATE milestones
          SET status = 'COMPLETED', actual_date = COALESCE(actual_date, ?), updated_by = ?, updated_at = datetime('now')
          WHERE shipment_id = ? AND stage_number = ?
        `).run(nowDate, req.user.full_name, shipment.id, s);
      } else if (s === targetStage) {
        const mStat = targetStage === 9 ? 'COMPLETED' : 'IN_PROGRESS';
        db.prepare(`
          UPDATE milestones
          SET status = ?, actual_date = CASE WHEN ? = 9 THEN ? ELSE actual_date END,
              location = COALESCE(?, location), notes = COALESCE(?, notes),
              updated_by = ?, updated_at = datetime('now')
          WHERE shipment_id = ? AND stage_number = ?
        `).run(mStat, targetStage, nowDate, location || null, notes || null, req.user.full_name, shipment.id, s);
      }
    }

    const nextStatus = status_override || STAGE_TO_STATUS[targetStage] || shipment.status;
    db.prepare(`
      UPDATE shipments
      SET current_stage = ?, status = ?, ata = CASE WHEN ? >= 5 AND ata IS NULL THEN ? ELSE ata END,
          version = version + 1, updated_at = datetime('now')
      WHERE id = ?
    `).run(targetStage, nextStatus, targetStage, nowDate, shipment.id);

    recordAudit(db, {
      orgId: req.user.organization_id,
      user: req.user,
      action: 'MILESTONE_UPDATED',
      entityType: 'SHIPMENT',
      entityId: shipment.id,
      before: { label: shipment.status, stage: shipment.current_stage },
      after: { label: nextStatus, stage: targetStage },
      reason: notes || `Milestone diperbarui ke tahap ${targetStage}`,
      requestId: req.requestId,
    });

    const updated = db.prepare('SELECT * FROM shipments WHERE id = ?').get(shipment.id);
    const milestones = db.prepare('SELECT * FROM milestones WHERE shipment_id = ? ORDER BY stage_number ASC').all(shipment.id);
    res.json({ data: { ...updated, milestones } });
  } catch (err) {
    next(err);
  }
});

// PATCH /api/v1/shipments/:id/containers (Multi-kontainer & port transit)
shipmentRouter.patch('/:id/containers', authorize('LOGISTICS', 'FORWARDER', 'MANAGEMENT'), (req, res, next) => {
  try {
    const db = getDb();
    const shipment = db
      .prepare('SELECT * FROM shipments WHERE (id = ? OR shipment_number = ?) AND organization_id = ?')
      .get(req.params.id, req.params.id, req.user.organization_id);
    if (!shipment) throw new AppError(404, 'SHIPMENT_NOT_FOUND', 'Shipment tidak ditemukan.');

    const containers = Array.isArray(req.body?.containers) ? req.body.containers : [];
    const transitPort = req.body?.transit_port_name ?? shipment.transit_port_name;
    const summaryLabel = containers.length > 1
      ? `${containers.length}x Kontainer (${containers[0].number})`
      : containers[0]?.number || shipment.container_number;

    db.prepare(
      "UPDATE shipments SET containers_json = ?, container_number = ?, transit_port_name = ?, version = version + 1, updated_at = datetime('now') WHERE id = ?"
    ).run(JSON.stringify(containers), summaryLabel, transitPort, shipment.id);

    recordAudit(db, {
      orgId: req.user.organization_id,
      user: req.user,
      action: 'SHIPMENT_CONTAINERS_UPDATED',
      entityType: 'SHIPMENT',
      entityId: shipment.id,
      after: { label: `${containers.length} kontainer tercatat` },
      reason: 'Pembaruan daftar kontainer & segel',
      requestId: req.requestId,
    });

    res.json({ data: db.prepare('SELECT * FROM shipments WHERE id = ?').get(shipment.id) });
  } catch (err) {
    next(err);
  }
});

// POST /api/v1/shipments/:id/close (Penutupan terkontrol dengan cek penghambat)
shipmentRouter.post('/:id/close', authorize('LOGISTICS', 'MANAGEMENT'), (req, res, next) => {
  try {
    const db = getDb();
    const shipment = db
      .prepare('SELECT * FROM shipments WHERE (id = ? OR shipment_number = ?) AND organization_id = ?')
      .get(req.params.id, req.params.id, req.user.organization_id);
    if (!shipment) throw new AppError(404, 'SHIPMENT_NOT_FOUND', 'Shipment tidak ditemukan.');

    const blockers = [];
    const incompleteDocs = db
      .prepare("SELECT title FROM documents WHERE shipment_id = ? AND is_mandatory = 1 AND status != 'Tersedia'")
      .all(shipment.id);
    if (incompleteDocs.length > 0) {
      blockers.push(`Dokumen wajib belum lengkap: ${incompleteDocs.map((d) => d.title).join(', ')}`);
    }
    const openExcs = db
      .prepare("SELECT exception_code FROM exceptions WHERE (entity_id = ? OR entity_ref LIKE ?) AND status != 'Selesai'")
      .all(shipment.id, `%${shipment.shipment_number}%`);
    if (openExcs.length > 0) {
      blockers.push(`Masih ada ${openExcs.length} exception aktif: ${openExcs.map((e) => e.exception_code).join(', ')}`);
    }

    const reason = String(req.body?.reason || '').trim();
    if (blockers.length > 0 && !req.body?.force_with_exception) {
      return res.status(422).json({
        error: {
          code: 'CLOSE_BLOCKED',
          message: 'Shipment memiliki penghambat penutupan. Selesaikan terlebih dahulu atau tutup dengan pengecualian beralasan.',
          details: blockers,
          request_id: req.requestId,
        },
      });
    }
    if (req.body?.force_with_exception && !reason) {
      throw new AppError(422, 'REASON_REQUIRED', 'Penutupan dengan pengecualian wajib menyertakan alasan resmi.');
    }

    const nowDate = new Date().toISOString().slice(0, 10);
    db.prepare(
      "UPDATE shipments SET status = 'Closed', current_stage = 9, close_reason = ?, version = version + 1, updated_at = datetime('now') WHERE id = ?"
    ).run(reason || 'Ditutup normal setelah rekonsiliasi', shipment.id);
    db.prepare(
      "UPDATE milestones SET status = 'COMPLETED', actual_date = COALESCE(actual_date, ?), updated_by = ? WHERE shipment_id = ?"
    ).run(nowDate, req.user.full_name, shipment.id);

    recordAudit(db, {
      orgId: req.user.organization_id,
      user: req.user,
      action: 'SHIPMENT_CLOSED',
      entityType: 'SHIPMENT',
      entityId: shipment.id,
      before: { label: shipment.status },
      after: { label: 'Closed' },
      reason: reason || 'Shipment selesai & ditutup',
      requestId: req.requestId,
    });

    res.json({ data: db.prepare('SELECT * FROM shipments WHERE id = ?').get(shipment.id) });
  } catch (err) {
    next(err);
  }
});

// POST /api/v1/shipments/:id/cancel
shipmentRouter.post('/:id/cancel', authorize('LOGISTICS', 'MANAGEMENT'), (req, res, next) => {
  try {
    const db = getDb();
    const shipment = db
      .prepare('SELECT * FROM shipments WHERE (id = ? OR shipment_number = ?) AND organization_id = ?')
      .get(req.params.id, req.params.id, req.user.organization_id);
    if (!shipment) throw new AppError(404, 'SHIPMENT_NOT_FOUND', 'Shipment tidak ditemukan.');

    const reason = String(req.body?.reason || '').trim();
    if (!reason) throw new AppError(422, 'REASON_REQUIRED', 'Alasan pembatalan shipment wajib diisi.');

    db.prepare(
      "UPDATE shipments SET status = 'Cancelled', cancel_reason = ?, version = version + 1, updated_at = datetime('now') WHERE id = ?"
    ).run(reason, shipment.id);

    recordAudit(db, {
      orgId: req.user.organization_id,
      user: req.user,
      action: 'SHIPMENT_CANCELLED',
      entityType: 'SHIPMENT',
      entityId: shipment.id,
      before: { label: shipment.status },
      after: { label: 'Cancelled' },
      reason,
      requestId: req.requestId,
    });

    res.json({ data: db.prepare('SELECT * FROM shipments WHERE id = ?').get(shipment.id) });
  } catch (err) {
    next(err);
  }
});
