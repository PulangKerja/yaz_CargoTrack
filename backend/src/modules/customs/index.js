import express from 'express';
import crypto from 'node:crypto';
import { getDb } from '../../db/database.js';
import { authenticate, authorize } from '../identity/index.js';
import { AppError, recordAudit, createNotification, createException, toCsv } from '../shared/utils.js';

export const customsRouter = express.Router();
customsRouter.use(authenticate);

// GET /api/v1/customs
customsRouter.get('/', (req, res, next) => {
  try {
    const db = getDb();
    const { status, channel, search } = req.query;
    const clauses = ['organization_id = ?'];
    const params = [req.user.organization_id];

    if (status && status !== 'Semua' && status !== 'all') {
      clauses.push('status = ?');
      params.push(status);
    }
    if (channel && channel !== 'Semua' && channel !== 'all') {
      clauses.push('channel = ?');
      params.push(channel);
    }
    if (search) {
      clauses.push('(declaration_number LIKE ? OR shipment_number LIKE ? OR broker_name LIKE ? OR container_number LIKE ?)');
      const q = `%${search}%`;
      params.push(q, q, q, q);
    }

    const rows = db
      .prepare(`SELECT * FROM customs_declarations WHERE ${clauses.join(' AND ')} ORDER BY created_at DESC`)
      .all(...params);

    const allRows = db
      .prepare('SELECT status, channel, duration_days FROM customs_declarations WHERE organization_id = ?')
      .all(req.user.organization_id);
    const incompleteDocs = db
      .prepare("SELECT COUNT(*) as cnt FROM documents WHERE organization_id = ? AND is_mandatory = 1 AND status != 'Tersedia'")
      .get(req.user.organization_id).cnt;

    const avgDuration =
      allRows.length > 0
        ? Number((allRows.reduce((acc, d) => acc + Number(d.duration_days || 0), 0) / allRows.length).toFixed(1))
        : 0;

    const summary = {
      in_progress: allRows.filter((d) => ['Diajukan', 'Dalam Pemeriksaan', 'Menunggu Pembayaran'].includes(d.status)).length,
      on_hold: allRows.filter((d) => d.status === 'Tertahan').length,
      red_channel_count: allRows.filter((d) => d.channel === 'Merah').length,
      incomplete_docs: incompleteDocs,
      avg_duration_days: avgDuration,
      released_count: allRows.filter((d) => d.status === 'Released').length,
    };

    res.json({ data: rows, summary });
  } catch (err) {
    next(err);
  }
});

// GET /api/v1/customs/export/csv
customsRouter.get('/export/csv', (req, res, next) => {
  try {
    const db = getDb();
    const rows = db
      .prepare('SELECT * FROM customs_declarations WHERE organization_id = ? ORDER BY created_at DESC')
      .all(req.user.organization_id);
    const csv = toCsv(rows, [
      { key: 'declaration_number', label: 'Nomor Deklarasi' },
      { key: 'declaration_type', label: 'Jenis' },
      { key: 'shipment_number', label: 'Nomor Shipment' },
      { key: 'container_number', label: 'Kontainer' },
      { key: 'broker_name', label: 'Customs Broker' },
      { key: 'channel', label: 'Jalur' },
      { key: 'customs_value_idr', label: 'Nilai Pabean (IDR)' },
      { key: 'duty_tax_idr', label: 'Bea & Pajak (IDR)' },
      { key: 'status', label: 'Status Clearance' },
      { key: 'duration_days', label: 'Durasi (Hari)' },
    ]);
    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader('Content-Disposition', 'attachment; filename="customs-clearance.csv"');
    res.send(csv);
  } catch (err) {
    next(err);
  }
});

// POST /api/v1/customs
customsRouter.post('/', authorize('CUSTOMS_BROKER', 'LOGISTICS', 'MANAGEMENT'), (req, res, next) => {
  try {
    const db = getDb();
    const {
      declaration_number,
      declaration_type = 'PIB',
      shipment_id,
      customs_office = 'KPU Bea Cukai Tanjung Priok',
      broker_name = 'PT Mitra Kepabeanan',
      channel = 'Hijau',
      customs_value_idr = 0,
      duty_tax_idr = 0,
      status = 'Diajukan',
      hold_reason = null,
    } = req.body || {};

    if (!shipment_id) {
      throw new AppError(400, 'VALIDATION_ERROR', 'Shipment terkait wajib dipilih.');
    }

    const shipment = db
      .prepare('SELECT * FROM shipments WHERE (id = ? OR shipment_number = ?) AND organization_id = ?')
      .get(shipment_id, shipment_id, req.user.organization_id);
    if (!shipment) throw new AppError(404, 'SHIPMENT_NOT_FOUND', 'Shipment tidak ditemukan.');

    const declNum =
      declaration_number?.trim() ||
      `${declaration_type}-${new Date().getFullYear()}-${String(Math.floor(100000 + Math.random() * 899999))}`;
    const dup = db.prepare('SELECT id FROM customs_declarations WHERE declaration_number = ?').get(declNum);
    if (dup) throw new AppError(409, 'DUPLICATE_DECLARATION', `Nomor deklarasi ${declNum} sudah ada.`);

    const id = `decl-${crypto.randomUUID().slice(0, 8)}`;
    db.prepare(`
      INSERT INTO customs_declarations (
        id, organization_id, declaration_number, declaration_type, shipment_id, shipment_number,
        container_number, customs_office, broker_name, channel, customs_value_idr, duty_tax_idr,
        status, hold_reason, duration_days, submitted_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0.2, ?)
    `).run(
      id,
      req.user.organization_id,
      declNum,
      declaration_type,
      shipment.id,
      shipment.shipment_number,
      shipment.container_number || '-',
      customs_office,
      broker_name,
      channel,
      Number(customs_value_idr),
      Number(duty_tax_idr),
      status,
      hold_reason,
      new Date().toISOString()
    );

    // Seed standard 6 mandatory documents for this declaration
    const mandatoryTypes = [
      'Commercial Invoice',
      'Packing List',
      'Bill of Lading',
      'Certificate of Origin',
      'Izin Impor',
      'Bukti Bayar',
    ];
    const insertDoc = db.prepare(`
      INSERT INTO documents (
        id, organization_id, doc_type, title, entity_type, entity_id, declaration_id,
        shipment_id, version_label, status, is_mandatory
      ) VALUES (?, ?, ?, ?, 'CUSTOMS', ?, ?, ?, '-', 'Belum Tersedia', 1)
    `);
    for (const t of mandatoryTypes) {
      insertDoc.run(`doc-${crypto.randomUUID().slice(0, 8)}`, req.user.organization_id, t, t, id, id, shipment.id);
    }

    recordAudit(db, {
      orgId: req.user.organization_id,
      user: req.user,
      action: 'CUSTOMS_DECLARATION_CREATED',
      entityType: 'SHIPMENT',
      entityId: shipment.id,
      after: { label: `${declNum} (${channel})` },
      reason: `Deklarasi ${declaration_type} diajukan melalui ${broker_name}`,
      requestId: req.requestId,
    });

    const created = db.prepare('SELECT * FROM customs_declarations WHERE id = ?').get(id);
    res.status(201).json({ data: created });
  } catch (err) {
    next(err);
  }
});

// PATCH /api/v1/customs/:id
customsRouter.patch('/:id', authorize('CUSTOMS_BROKER', 'LOGISTICS', 'FINANCE', 'MANAGEMENT'), (req, res, next) => {
  try {
    const db = getDb();
    const decl = db
      .prepare('SELECT * FROM customs_declarations WHERE id = ? AND organization_id = ?')
      .get(req.params.id, req.user.organization_id);
    if (!decl) throw new AppError(404, 'DECLARATION_NOT_FOUND', 'Deklarasi kepabeanan tidak ditemukan.');

    const { status, channel, hold_reason, duration_days } = req.body || {};
    const nextStatus = status || decl.status;
    const nextChannel = channel || decl.channel;
    const releasedAt = nextStatus === 'Released' ? new Date().toISOString() : decl.released_at;

    db.prepare(`
      UPDATE customs_declarations
      SET status = ?, channel = ?, hold_reason = ?, duration_days = ?, released_at = ?,
          version = version + 1, updated_at = datetime('now')
      WHERE id = ?
    `).run(
      nextStatus,
      nextChannel,
      hold_reason ?? decl.hold_reason,
      duration_days !== undefined ? Number(duration_days) : decl.duration_days,
      releasedAt,
      decl.id
    );

    // Sync parent shipment status if applicable
    if (decl.shipment_id) {
      if (nextStatus === 'Tertahan') {
        db.prepare("UPDATE shipments SET status = 'Tertahan', is_delayed = 1, updated_at = datetime('now') WHERE id = ?").run(decl.shipment_id);
        createNotification(db, {
          orgId: req.user.organization_id,
          title: `Clearance Tertahan (Jalur ${nextChannel}): ${decl.declaration_number}`,
          message: `${decl.shipment_number} • ${hold_reason || 'Menunggu kelengkapan pemeriksaan Bea Cukai'}`,
          severity: 'CRITICAL',
          category: 'CUSTOMS',
          entityType: 'SHIPMENT',
          entityId: decl.shipment_id,
        });
        createException(db, {
          orgId: req.user.organization_id,
          severity: 'Kritis',
          exceptionType: `Customs Hold (Jalur ${nextChannel})`,
          entityType: 'CUSTOMS',
          entityId: decl.id,
          entityRef: `${decl.declaration_number} / ${decl.shipment_number}`,
          title: `Deklarasi ${decl.declaration_number} Tertahan di Bea Cukai`,
          description: hold_reason || 'Menunggu kelengkapan dokumen atau pemeriksaan fisik SPJM.',
          ownerName: req.user.full_name,
          ownerRole: req.user.role,
        });
      } else if (nextStatus === 'Released') {
        db.prepare("UPDATE shipments SET status = 'Customs Cleared', current_stage = MAX(current_stage, 7), updated_at = datetime('now') WHERE id = ?").run(decl.shipment_id);
        db.prepare("UPDATE milestones SET status = 'COMPLETED', actual_date = COALESCE(actual_date, ?), updated_by = ? WHERE shipment_id = ? AND stage_number <= 6").run(
          new Date().toISOString().slice(0, 10),
          req.user.full_name,
          decl.shipment_id
        );
        createNotification(db, {
          orgId: req.user.organization_id,
          title: `SPPB Terbit / Released: ${decl.declaration_number}`,
          message: `${decl.shipment_number} telah lolos kepabeanan dan siap keluar terminal.`,
          severity: 'INFO',
          category: 'CUSTOMS',
          entityType: 'SHIPMENT',
          entityId: decl.shipment_id,
        });
      }

      recordAudit(db, {
        orgId: req.user.organization_id,
        user: req.user,
        action: 'CUSTOMS_STATUS_UPDATED',
        entityType: 'SHIPMENT',
        entityId: decl.shipment_id,
        before: { label: `${decl.status} (${decl.channel})` },
        after: { label: `${nextStatus} (${nextChannel})` },
        reason: hold_reason || `Pembaruan status kepabeanan ${decl.declaration_number}`,
        requestId: req.requestId,
      });
    }

    const updated = db.prepare('SELECT * FROM customs_declarations WHERE id = ?').get(decl.id);
    res.json({ data: updated });
  } catch (err) {
    next(err);
  }
});
