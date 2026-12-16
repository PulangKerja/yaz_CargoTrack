import express from 'express';
import crypto from 'node:crypto';
import { getDb } from '../../db/database.js';
import { authenticate, authorize } from '../identity/index.js';
import { AppError, recordAudit, createNotification, toCsv } from '../shared/utils.js';

export const costRouter = express.Router();
costRouter.use(authenticate);

// GET /api/v1/costs
costRouter.get('/', (req, res, next) => {
  try {
    const db = getDb();
    const { shipment_id, category, payment_status, search } = req.query;
    const clauses = ['organization_id = ?'];
    const params = [req.user.organization_id];

    if (shipment_id) {
      clauses.push('(shipment_id = ? OR shipment_number = ?)');
      params.push(shipment_id, shipment_id);
    }
    if (category && category !== 'all') {
      clauses.push('category = ?');
      params.push(category);
    }
    if (payment_status && payment_status !== 'all') {
      clauses.push('payment_status = ?');
      params.push(payment_status);
    }
    if (search) {
      clauses.push('(category LIKE ? OR vendor_name LIKE ? OR shipment_number LIKE ? OR invoice_number LIKE ?)');
      const q = `%${search}%`;
      params.push(q, q, q, q);
    }

    const rows = db
      .prepare(`SELECT * FROM costs WHERE ${clauses.join(' AND ')} ORDER BY created_at DESC`)
      .all(...params);

    const allRows = db.prepare('SELECT * FROM costs WHERE organization_id = ?').all(req.user.organization_id);
    const totalEstimatedIdr = allRows.reduce((sum, c) => sum + Number(c.estimated_idr || 0), 0);
    const totalActualIdr = allRows.reduce((sum, c) => sum + Number(c.actual_idr || 0), 0);
    const varianceIdr = totalActualIdr - totalEstimatedIdr;
    const variancePct = totalEstimatedIdr > 0 ? Number(((varianceIdr / totalEstimatedIdr) * 100).toFixed(2)) : 0;

    res.json({
      data: rows,
      summary: {
        total_estimated_idr: totalEstimatedIdr,
        total_actual_idr: totalActualIdr,
        variance_idr: varianceIdr,
        variance_pct: variancePct,
        category_count: new Set(allRows.map((c) => c.category)).size,
      },
    });
  } catch (err) {
    next(err);
  }
});

// GET /api/v1/costs/export/csv
costRouter.get('/export/csv', (req, res, next) => {
  try {
    const db = getDb();
    const rows = db.prepare('SELECT * FROM costs WHERE organization_id = ? ORDER BY created_at DESC').all(req.user.organization_id);
    const csv = toCsv(rows, [
      { key: 'shipment_number', label: 'Shipment' },
      { key: 'category', label: 'Kategori Biaya' },
      { key: 'vendor_name', label: 'Vendor' },
      { key: 'currency', label: 'Mata Uang' },
      { key: 'estimated_amount', label: 'Estimasi' },
      { key: 'actual_amount', label: 'Aktual' },
      { key: 'actual_idr', label: 'Aktual (IDR)' },
      { key: 'doc_status', label: 'Status Dokumen' },
      { key: 'payment_status', label: 'Status Pembayaran' },
    ]);
    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader('Content-Disposition', 'attachment; filename="landed-cost-report.csv"');
    res.send(csv);
  } catch (err) {
    next(err);
  }
});

// POST /api/v1/costs
costRouter.post('/', authorize('FINANCE', 'LOGISTICS', 'CUSTOMS_BROKER', 'MANAGEMENT'), (req, res, next) => {
  try {
    const db = getDb();
    const {
      shipment_id,
      category,
      vendor_name,
      currency = 'IDR',
      exchange_rate,
      estimated_amount = 0,
      actual_amount = 0,
      doc_status = 'Lengkap',
      payment_status = 'Menunggu Persetujuan',
      invoice_number,
      notes,
    } = req.body || {};

    if (!category || !vendor_name) {
      throw new AppError(400, 'VALIDATION_ERROR', 'Kategori biaya dan nama vendor wajib diisi.');
    }

    const rate = Number(exchange_rate || (currency === 'USD' ? 15800 : currency === 'EUR' ? 17100 : 1));
    const estIdr = Number(estimated_amount) * rate;
    const actIdr = Number(actual_amount) * rate;
    const id = `cost-${crypto.randomUUID().slice(0, 8)}`;

    db.prepare(`
      INSERT INTO costs (
        id, organization_id, shipment_id, shipment_number, category, vendor_name, currency,
        exchange_rate, estimated_amount, actual_amount, estimated_idr, actual_idr,
        doc_status, payment_status, invoice_number, notes, created_by
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(
      id,
      req.user.organization_id,
      shipment_id || null,
      shipment_id || '-',
      category,
      vendor_name.trim(),
      currency,
      rate,
      Number(estimated_amount),
      Number(actual_amount),
      estIdr,
      actIdr,
      doc_status,
      payment_status,
      invoice_number || null,
      notes || null,
      req.user.id
    );

    if (actIdr > estIdr && estIdr > 0) {
      createNotification(db, {
        orgId: req.user.organization_id,
        title: `Biaya Melebihi Estimasi: ${category}`,
        message: `${vendor_name} (${shipment_id || 'Umum'}) aktual melebihi anggaran awal.`,
        severity: 'MEDIUM',
        category: 'DEMURRAGE',
        entityType: 'COST',
        entityId: id,
      });
    }

    recordAudit(db, {
      orgId: req.user.organization_id,
      user: req.user,
      action: 'COST_RECORDED',
      entityType: shipment_id ? 'SHIPMENT' : 'COST',
      entityId: shipment_id || id,
      after: { label: `${category}: ${currency} ${actual_amount}` },
      reason: notes || `Pencatatan biaya ${category}`,
      requestId: req.requestId,
    });

    const created = db.prepare('SELECT * FROM costs WHERE id = ?').get(id);
    res.status(201).json({ data: created });
  } catch (err) {
    next(err);
  }
});

// PATCH /api/v1/costs/:id/payment (Finance/Admin only)
costRouter.patch('/:id/payment', authorize('FINANCE', 'MANAGEMENT'), (req, res, next) => {
  try {
    const db = getDb();
    const cost = db.prepare('SELECT * FROM costs WHERE id = ? AND organization_id = ?').get(req.params.id, req.user.organization_id);
    if (!cost) throw new AppError(404, 'COST_NOT_FOUND', 'Data biaya tidak ditemukan.');

    const { payment_status, doc_status } = req.body || {};
    const nextPay = payment_status || cost.payment_status;
    const nextDoc = doc_status || cost.doc_status;

    db.prepare(`
      UPDATE costs
      SET payment_status = ?, doc_status = ?, approved_by = ?, updated_at = datetime('now')
      WHERE id = ?
    `).run(nextPay, nextDoc, req.user.id, cost.id);

    recordAudit(db, {
      orgId: req.user.organization_id,
      user: req.user,
      action: 'COST_PAYMENT_UPDATED',
      entityType: 'COST',
      entityId: cost.id,
      before: { payment_status: cost.payment_status },
      after: { payment_status: nextPay },
      requestId: req.requestId,
    });

    const updated = db.prepare('SELECT * FROM costs WHERE id = ?').get(cost.id);
    res.json({ data: updated });
  } catch (err) {
    next(err);
  }
});
