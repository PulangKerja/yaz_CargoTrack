import express from 'express';
import crypto from 'node:crypto';
import { getDb } from '../../db/database.js';
import { authenticate, authorize } from '../identity/index.js';
import { AppError, assertVersionMatch, recordAudit, createNotification, toCsv } from '../shared/utils.js';

export const procurementRouter = express.Router();
procurementRouter.use(authenticate);

// GET /api/v1/purchase-orders
procurementRouter.get('/', (req, res, next) => {
  try {
    const db = getDb();
    const { jenis, status, supplier, month, search } = req.query;
    const clauses = ['po.organization_id = ?'];
    const params = [req.user.organization_id];

    if (jenis && jenis !== 'semua' && jenis !== 'all') {
      clauses.push('lower(po.po_type) = lower(?)');
      params.push(jenis);
    }
    if (status && status !== 'semua' && status !== 'all') {
      clauses.push('po.status = ?');
      params.push(status);
    }
    if (supplier && supplier !== 'semua' && supplier !== 'all') {
      clauses.push('po.supplier_name = ?');
      params.push(supplier);
    }
    if (month) {
      clauses.push('po.po_date LIKE ?');
      params.push(`${month}%`);
    }
    if (search) {
      clauses.push('(po.po_number LIKE ? OR po.supplier_name LIKE ? OR po.origin_country LIKE ? OR po.incoterm LIKE ?)');
      const q = `%${search}%`;
      params.push(q, q, q, q);
    }

    const pos = db
      .prepare(`SELECT po.* FROM purchase_orders po WHERE ${clauses.join(' AND ')} ORDER BY po.po_date DESC, po.created_at DESC`)
      .all(...params);

    const getItems = db.prepare('SELECT * FROM purchase_order_items WHERE po_id = ?');
    const getShipments = db.prepare('SELECT id, shipment_number, status FROM shipments WHERE po_id = ?');

    const enriched = pos.map((po) => {
      const items = getItems.all(po.id);
      const shipments = getShipments.all(po.id);
      const qtyOrdered = items.reduce((sum, i) => sum + Number(i.qty_ordered || 0), 0);
      const qtyShipped = items.reduce((sum, i) => sum + Number(i.qty_shipped || 0), 0);
      const qtyReceived = items.reduce((sum, i) => sum + Number(i.qty_received || 0), 0);
      const unit = items[0]?.unit || 'Unit';
      return {
        ...po,
        items,
        shipments,
        qty_ordered: qtyOrdered,
        qty_shipped: qtyShipped,
        qty_open: Math.max(0, qtyOrdered - qtyShipped),
        qty_received: qtyReceived,
        unit,
        progress_pct: qtyOrdered > 0 ? Math.min(100, Math.round((qtyShipped / qtyOrdered) * 100)) : 0,
      };
    });

    // KPI summary across organization
    const allPos = db.prepare('SELECT status FROM purchase_orders WHERE organization_id = ?').all(req.user.organization_id);
    const summary = {
      total_active: allPos.filter((p) => p.status !== 'Cancelled').length,
      waiting_confirmation: allPos.filter((p) => ['Draft', 'Menunggu Persetujuan'].includes(p.status)).length,
      ready_to_ship: allPos.filter((p) => ['PO Confirmed', 'Partial Shipped'].includes(p.status)).length,
      closed: allPos.filter((p) => ['Fully Shipped', 'Closed'].includes(p.status)).length,
    };

    res.json({ data: enriched, summary });
  } catch (err) {
    next(err);
  }
});

// GET /api/v1/purchase-orders/export/csv
procurementRouter.get('/export/csv', (req, res, next) => {
  try {
    const db = getDb();
    const pos = db
      .prepare('SELECT * FROM purchase_orders WHERE organization_id = ? ORDER BY po_date DESC')
      .all(req.user.organization_id);
    const csv = toCsv(pos, [
      { key: 'po_number', label: 'Nomor PO' },
      { key: 'po_date', label: 'Tanggal PO' },
      { key: 'po_type', label: 'Jenis' },
      { key: 'supplier_name', label: 'Pemasok' },
      { key: 'origin_country', label: 'Negara Asal' },
      { key: 'incoterm', label: 'Incoterm' },
      { key: 'currency', label: 'Mata Uang' },
      { key: 'total_amount', label: 'Nilai Total' },
      { key: 'status', label: 'Status' },
    ]);
    recordAudit(db, {
      orgId: req.user.organization_id,
      user: req.user,
      action: 'EXPORT_PO_CSV',
      entityType: 'PURCHASE_ORDER',
      entityId: 'ALL',
      requestId: req.requestId,
    });
    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader('Content-Disposition', 'attachment; filename="purchase-orders.csv"');
    res.send(csv);
  } catch (err) {
    next(err);
  }
});

// GET /api/v1/purchase-orders/:id
procurementRouter.get('/:id', (req, res, next) => {
  try {
    const db = getDb();
    const po = db
      .prepare('SELECT * FROM purchase_orders WHERE (id = ? OR po_number = ?) AND organization_id = ?')
      .get(req.params.id, req.params.id, req.user.organization_id);
    if (!po) throw new AppError(404, 'PO_NOT_FOUND', 'Purchase Order tidak ditemukan.');

    const items = db.prepare('SELECT * FROM purchase_order_items WHERE po_id = ?').all(po.id);
    const shipments = db.prepare('SELECT * FROM shipments WHERE po_id = ?').all(po.id);
    const audits = db
      .prepare("SELECT * FROM audit_events WHERE entity_type = 'PURCHASE_ORDER' AND entity_id = ? ORDER BY occurred_at DESC")
      .all(po.id);

    res.json({ data: { ...po, items, shipments, audits } });
  } catch (err) {
    next(err);
  }
});

// POST /api/v1/purchase-orders
procurementRouter.post('/', authorize('PROCUREMENT', 'LOGISTICS', 'MANAGEMENT'), (req, res, next) => {
  try {
    const db = getDb();
    const {
      po_number,
      po_type = 'Impor',
      supplier_name,
      origin_country,
      destination_country = 'Indonesia',
      incoterm,
      currency = 'USD',
      po_date,
      expected_ready_date,
      notes,
      items = [],
    } = req.body || {};

    if (!supplier_name || !origin_country || !incoterm) {
      throw new AppError(400, 'VALIDATION_ERROR', 'Pemasok, negara asal, dan incoterm wajib diisi.');
    }

    const generatedNumber = po_number?.trim() || `PO-${new Date().getFullYear()}-${String(Math.floor(1000 + Math.random() * 9000))}`;
    const existing = db.prepare('SELECT id FROM purchase_orders WHERE po_number = ?').get(generatedNumber);
    if (existing) {
      throw new AppError(409, 'DUPLICATE_PO_NUMBER', `Nomor PO ${generatedNumber} sudah terdaftar.`);
    }

    const validItems = Array.isArray(items) && items.length > 0
      ? items
      : [{ sku: 'SKU-001', description: 'Barang Dagangan Utama', hs_code: '8542.31.00', qty_ordered: 100, unit: 'Unit', unit_price: 100 }];

    const totalAmount = validItems.reduce((sum, it) => sum + Number(it.qty_ordered || 0) * Number(it.unit_price || 0), 0);
    const id = `po-${crypto.randomUUID().slice(0, 8)}`;
    const dateVal = po_date || new Date().toISOString().slice(0, 10);

    db.prepare(`
      INSERT INTO purchase_orders (
        id, organization_id, po_number, po_type, supplier_name, origin_country,
        destination_country, incoterm, currency, total_amount, po_date,
        expected_ready_date, status, notes, created_by
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'Menunggu Persetujuan', ?, ?)
    `).run(
      id,
      req.user.organization_id,
      generatedNumber,
      po_type,
      supplier_name.trim(),
      origin_country.trim(),
      destination_country.trim(),
      incoterm.trim(),
      currency,
      totalAmount,
      dateVal,
      expected_ready_date || null,
      notes || null,
      req.user.id
    );

    const insertItem = db.prepare(`
      INSERT INTO purchase_order_items (
        id, po_id, sku, description, hs_code, qty_ordered, qty_shipped, qty_received, unit, unit_price, weight_kg, volume_cbm
      ) VALUES (?, ?, ?, ?, ?, ?, 0, 0, ?, ?, ?, ?)
    `);

    for (const it of validItems) {
      insertItem.run(
        `poi-${crypto.randomUUID().slice(0, 8)}`,
        id,
        it.sku || 'SKU-GEN',
        it.description || 'Item PO',
        it.hs_code || null,
        Number(it.qty_ordered || 1),
        it.unit || 'Unit',
        Number(it.unit_price || 0),
        Number(it.weight_kg || 0),
        Number(it.volume_cbm || 0)
      );
    }

    recordAudit(db, {
      orgId: req.user.organization_id,
      user: req.user,
      action: 'PO_CREATED',
      entityType: 'PURCHASE_ORDER',
      entityId: id,
      after: { po_number: generatedNumber, supplier_name, total_amount: totalAmount, status: 'Menunggu Persetujuan' },
      requestId: req.requestId,
    });

    const created = db.prepare('SELECT * FROM purchase_orders WHERE id = ?').get(id);
    const createdItems = db.prepare('SELECT * FROM purchase_order_items WHERE po_id = ?').all(id);

    res.status(201).json({ data: { ...created, items: createdItems } });
  } catch (err) {
    next(err);
  }
});

// POST /api/v1/purchase-orders/:id/approve (Enforces Segregation of Duties)
procurementRouter.post('/:id/approve', authorize('PROCUREMENT', 'MANAGEMENT'), (req, res, next) => {
  try {
    const db = getDb();
    const po = db
      .prepare('SELECT * FROM purchase_orders WHERE id = ? AND organization_id = ?')
      .get(req.params.id, req.user.organization_id);
    if (!po) throw new AppError(404, 'PO_NOT_FOUND', 'Purchase Order tidak ditemukan.');

    if (!['Draft', 'Menunggu Persetujuan'].includes(po.status)) {
      throw new AppError(422, 'INVALID_STATE_TRANSITION', `PO dengan status ${po.status} tidak dapat disetujui lagi.`);
    }

    // Segregation of Duties rule from PRD (Section Pengguna dan Hak Akses -> Segregasi Tugas)
    if (po.created_by === req.user.id && req.user.role !== 'ADMIN') {
      throw new AppError(
        403,
        'SEGREGATION_OF_DUTIES_VIOLATION',
        'Aturan segregasi tugas: Pembuat PO tidak diperbolehkan menyetujui PO yang dibuatnya sendiri.'
      );
    }

    db.prepare(`
      UPDATE purchase_orders
      SET status = 'PO Confirmed', approved_by = ?, version = version + 1, updated_at = datetime('now')
      WHERE id = ?
    `).run(req.user.id, po.id);

    recordAudit(db, {
      orgId: req.user.organization_id,
      user: req.user,
      action: 'PO_APPROVED',
      entityType: 'PURCHASE_ORDER',
      entityId: po.id,
      before: { status: po.status },
      after: { status: 'PO Confirmed' },
      reason: req.body?.reason || 'Disetujui sesuai kebijakan procurement',
      requestId: req.requestId,
    });

    createNotification(db, {
      orgId: req.user.organization_id,
      title: `PO Disetujui: ${po.po_number}`,
      message: `${po.po_number} (${po.supplier_name}) telah dikonfirmasi dan siap dibuatkan shipment.`,
      severity: 'INFO',
      category: 'PO',
      entityType: 'PURCHASE_ORDER',
      entityId: po.id,
    });

    const updated = db.prepare('SELECT * FROM purchase_orders WHERE id = ?').get(po.id);
    res.json({ data: updated });
  } catch (err) {
    next(err);
  }
});

// POST /api/v1/purchase-orders/:id/revise (KF-02 Revisi PO terkontrol)
procurementRouter.post('/:id/revise', authorize('PROCUREMENT', 'MANAGEMENT'), (req, res, next) => {
  try {
    const db = getDb();
    const po = db
      .prepare('SELECT * FROM purchase_orders WHERE id = ? AND organization_id = ?')
      .get(req.params.id, req.user.organization_id);
    if (!po) throw new AppError(404, 'PO_NOT_FOUND', 'Purchase Order tidak ditemukan.');
    if (['Closed', 'Cancelled'].includes(po.status)) {
      throw new AppError(422, 'PO_LOCKED', `PO berstatus ${po.status} tidak dapat direvisi.`);
    }

    assertVersionMatch(req.body?.version, po.version, `PO ${po.po_number}`);

    const { incoterm, expected_ready_date, qty_ordered, unit_price, reason } = req.body || {};
    if (!reason?.trim()) throw new AppError(422, 'REASON_REQUIRED', 'Alasan revisi PO wajib diisi.');

    const items = db.prepare('SELECT * FROM purchase_order_items WHERE po_id = ?').all(po.id);
    let newTotal = po.total_amount;
    if (items.length > 0 && (qty_ordered !== undefined || unit_price !== undefined)) {
      const it = items[0];
      const nextQty = qty_ordered !== undefined ? Number(qty_ordered) : Number(it.qty_ordered);
      const nextPrice = unit_price !== undefined ? Number(unit_price) : Number(it.unit_price);
      if (nextQty < Number(it.qty_shipped)) {
        throw new AppError(
          422,
          'QTY_BELOW_SHIPPED',
          `Jumlah revisi (${nextQty}) tidak boleh lebih kecil dari jumlah yang sudah dikirim (${it.qty_shipped}).`
        );
      }
      db.prepare('UPDATE purchase_order_items SET qty_ordered = ?, unit_price = ? WHERE id = ?').run(nextQty, nextPrice, it.id);
      const updatedItems = db.prepare('SELECT * FROM purchase_order_items WHERE po_id = ?').all(po.id);
      newTotal = updatedItems.reduce((s, r) => s + Number(r.qty_ordered) * Number(r.unit_price), 0);
    }

    db.prepare(`
      UPDATE purchase_orders
      SET incoterm = ?, expected_ready_date = ?, total_amount = ?, version = version + 1, updated_at = datetime('now')
      WHERE id = ?
    `).run(incoterm || po.incoterm, expected_ready_date || po.expected_ready_date, newTotal, po.id);

    recordAudit(db, {
      orgId: req.user.organization_id,
      user: req.user,
      action: 'PO_REVISED',
      entityType: 'PURCHASE_ORDER',
      entityId: po.id,
      before: { incoterm: po.incoterm, total_amount: po.total_amount, version: po.version },
      after: { incoterm: incoterm || po.incoterm, total_amount: newTotal, version: po.version + 1 },
      reason: reason.trim(),
      requestId: req.requestId,
    });

    res.json({ data: db.prepare('SELECT * FROM purchase_orders WHERE id = ?').get(po.id) });
  } catch (err) {
    next(err);
  }
});

// POST /api/v1/purchase-orders/:id/split (KF-03 Split PO menjaga konservasi kuantitas total)
procurementRouter.post('/:id/split', authorize('PROCUREMENT', 'MANAGEMENT'), (req, res, next) => {
  try {
    const db = getDb();
    const po = db
      .prepare('SELECT * FROM purchase_orders WHERE id = ? AND organization_id = ?')
      .get(req.params.id, req.user.organization_id);
    if (!po) throw new AppError(404, 'PO_NOT_FOUND', 'Purchase Order tidak ditemukan.');

    const splitQty = Number(req.body?.split_qty || 0);
    const reason = String(req.body?.reason || '').trim();
    if (splitQty <= 0) throw new AppError(422, 'INVALID_SPLIT_QTY', 'Kuantitas split harus lebih dari 0.');
    if (!reason) throw new AppError(422, 'REASON_REQUIRED', 'Alasan Split PO wajib diisi.');

    const items = db.prepare('SELECT * FROM purchase_order_items WHERE po_id = ?').all(po.id);
    if (items.length === 0) throw new AppError(422, 'NO_PO_ITEMS', 'PO tidak memiliki item barang.');

    const primary = items[0];
    const openQty = Number(primary.qty_ordered) - Number(primary.qty_shipped);
    if (splitQty >= openQty) {
      throw new AppError(
        422,
        'SPLIT_EXCEEDS_OPEN',
        `Kuantitas split (${splitQty}) harus lebih kecil dari sisa kuantitas terbuka (${openQty} ${primary.unit}).`
      );
    }

    const parentNewQty = Number(primary.qty_ordered) - splitQty;
    const parentNewTotal = parentNewQty * Number(primary.unit_price);
    const childTotal = splitQty * Number(primary.unit_price);

    // Update parent PO
    db.prepare('UPDATE purchase_order_items SET qty_ordered = ? WHERE id = ?').run(parentNewQty, primary.id);
    db.prepare("UPDATE purchase_orders SET total_amount = ?, version = version + 1, updated_at = datetime('now') WHERE id = ?").run(
      parentNewTotal,
      po.id
    );

    // Create child PO
    const childId = `po-${crypto.randomUUID().slice(0, 8)}`;
    const childNumber = `${po.po_number}-S${String(Math.floor(10 + Math.random() * 89))}`;
    db.prepare(`
      INSERT INTO purchase_orders (
        id, organization_id, po_number, po_type, parent_po_id, supplier_id, supplier_name,
        origin_country, destination_country, incoterm, currency, total_amount, po_date,
        expected_ready_date, status, notes, created_by
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'PO Confirmed', ?, ?)
    `).run(
      childId,
      po.organization_id,
      childNumber,
      po.po_type,
      po.id,
      po.supplier_id,
      po.supplier_name,
      po.origin_country,
      po.destination_country,
      po.incoterm,
      po.currency,
      childTotal,
      po.po_date,
      po.expected_ready_date,
      `Split dari ${po.po_number}: ${reason}`,
      req.user.id
    );

    db.prepare(`
      INSERT INTO purchase_order_items (
        id, po_id, sku, description, hs_code, qty_ordered, qty_shipped, qty_received, unit, unit_price, weight_kg, volume_cbm
      ) VALUES (?, ?, ?, ?, ?, ?, 0, 0, ?, ?, ?, ?)
    `).run(
      `poi-${crypto.randomUUID().slice(0, 8)}`,
      childId,
      primary.sku,
      primary.description,
      primary.hs_code,
      splitQty,
      primary.unit,
      primary.unit_price,
      primary.weight_kg,
      primary.volume_cbm
    );

    recordAudit(db, {
      orgId: req.user.organization_id,
      user: req.user,
      action: 'PO_SPLIT',
      entityType: 'PURCHASE_ORDER',
      entityId: po.id,
      before: { qty_ordered: primary.qty_ordered },
      after: { parent_qty: parentNewQty, child_po: childNumber, child_qty: splitQty },
      reason,
      requestId: req.requestId,
    });

    res.status(201).json({
      data: {
        parent_po: db.prepare('SELECT * FROM purchase_orders WHERE id = ?').get(po.id),
        child_po: db.prepare('SELECT * FROM purchase_orders WHERE id = ?').get(childId),
      },
    });
  } catch (err) {
    next(err);
  }
});

// POST /api/v1/purchase-orders/:id/close (KF-15 Rekonsiliasi & Penyelesaian PO)
procurementRouter.post('/:id/close', authorize('PROCUREMENT', 'MANAGEMENT'), (req, res, next) => {
  try {
    const db = getDb();
    const po = db
      .prepare('SELECT * FROM purchase_orders WHERE id = ? AND organization_id = ?')
      .get(req.params.id, req.user.organization_id);
    if (!po) throw new AppError(404, 'PO_NOT_FOUND', 'Purchase Order tidak ditemukan.');

    const blockers = [];
    const activeShips = db
      .prepare("SELECT shipment_number, status FROM shipments WHERE po_id = ? AND status NOT IN ('Goods Received','Closed','Cancelled')")
      .all(po.id);
    if (activeShips.length > 0) {
      blockers.push(`Masih ada ${activeShips.length} shipment aktif (${activeShips.map((s) => s.shipment_number).join(', ')})`);
    }
    const openExcs = db
      .prepare("SELECT exception_code FROM exceptions WHERE (entity_id = ? OR entity_ref LIKE ?) AND status != 'Selesai'")
      .all(po.id, `%${po.po_number}%`);
    if (openExcs.length > 0) {
      blockers.push(`Masih ada ${openExcs.length} exception terbuka (${openExcs.map((e) => e.exception_code).join(', ')})`);
    }

    if (blockers.length > 0 && !req.body?.force_close_with_reason) {
      return res.status(422).json({
        error: {
          code: 'RECONCILIATION_BLOCKED',
          message: 'PO belum dapat ditutup karena masih ada penghambat rekonsiliasi.',
          details: blockers,
          request_id: req.requestId,
        },
      });
    }

    db.prepare("UPDATE purchase_orders SET status = 'Closed', version = version + 1, updated_at = datetime('now') WHERE id = ?").run(po.id);

    recordAudit(db, {
      orgId: req.user.organization_id,
      user: req.user,
      action: 'PO_CLOSED',
      entityType: 'PURCHASE_ORDER',
      entityId: po.id,
      before: { status: po.status },
      after: { status: 'Closed' },
      reason: req.body?.reason || 'PO direkonsiliasi dan ditutup',
      requestId: req.requestId,
    });

    res.json({ data: db.prepare('SELECT * FROM purchase_orders WHERE id = ?').get(po.id) });
  } catch (err) {
    next(err);
  }
});

// PATCH /api/v1/purchase-orders/:id
procurementRouter.patch('/:id', authorize('PROCUREMENT', 'LOGISTICS', 'MANAGEMENT'), (req, res, next) => {
  try {
    const db = getDb();
    const po = db
      .prepare('SELECT * FROM purchase_orders WHERE id = ? AND organization_id = ?')
      .get(req.params.id, req.user.organization_id);
    if (!po) throw new AppError(404, 'PO_NOT_FOUND', 'Purchase Order tidak ditemukan.');

    assertVersionMatch(req.body?.version, po.version, `PO ${po.po_number}`);

    const { status, cancel_reason, incoterm, expected_ready_date, notes } = req.body || {};

    if (status === 'Cancelled') {
      if (!cancel_reason?.trim()) {
        throw new AppError(422, 'REASON_REQUIRED', 'Alasan pembatalan PO wajib diisi.');
      }
      const activeShip = db
        .prepare("SELECT COUNT(*) as c FROM shipments WHERE po_id = ? AND status NOT IN ('Cancelled')")
        .get(po.id).c;
      if (activeShip > 0 && !req.body?.force) {
        throw new AppError(
          422,
          'ACTIVE_SHIPMENTS_EXIST',
          `PO ${po.po_number} masih memiliki ${activeShip} shipment aktif. Batalkan shipment terkait terlebih dahulu.`
        );
      }
    }

    const nextStatus = status || po.status;
    db.prepare(`
      UPDATE purchase_orders
      SET status = ?, cancel_reason = ?, incoterm = ?, expected_ready_date = ?, notes = ?,
          version = version + 1, updated_at = datetime('now')
      WHERE id = ?
    `).run(
      nextStatus,
      cancel_reason ?? po.cancel_reason,
      incoterm ?? po.incoterm,
      expected_ready_date ?? po.expected_ready_date,
      notes ?? po.notes,
      po.id
    );

    recordAudit(db, {
      orgId: req.user.organization_id,
      user: req.user,
      action: status === 'Cancelled' ? 'PO_CANCELLED' : 'PO_UPDATED',
      entityType: 'PURCHASE_ORDER',
      entityId: po.id,
      before: { status: po.status, incoterm: po.incoterm },
      after: { status: nextStatus, incoterm: incoterm ?? po.incoterm },
      reason: cancel_reason || req.body?.reason || 'Pembaruan data PO',
      requestId: req.requestId,
    });

    const updated = db.prepare('SELECT * FROM purchase_orders WHERE id = ?').get(po.id);
    res.json({ data: updated });
  } catch (err) {
    next(err);
  }
});

// POST /api/v1/purchase-orders/import (bulk CSV/JSON import)
procurementRouter.post('/import', authorize('PROCUREMENT', 'MANAGEMENT'), (req, res, next) => {
  try {
    const db = getDb();
    const { rows } = req.body || {};
    if (!Array.isArray(rows) || rows.length === 0) {
      throw new AppError(400, 'VALIDATION_ERROR', 'Data baris PO untuk impor tidak ditemukan.');
    }

    const imported = [];
    for (const r of rows) {
      const poNumber = String(r.po_number || `PO-IMP-${Math.floor(10000 + Math.random() * 90000)}`).trim();
      const exists = db.prepare('SELECT id FROM purchase_orders WHERE po_number = ?').get(poNumber);
      if (exists) continue;

      const id = `po-${crypto.randomUUID().slice(0, 8)}`;
      const qty = Number(r.qty_ordered || 100);
      const unitPrice = Number(r.unit_price || 50);
      const total = Number(r.total_amount || qty * unitPrice);

      db.prepare(`
        INSERT INTO purchase_orders (
          id, organization_id, po_number, po_type, supplier_name, origin_country,
          incoterm, currency, total_amount, po_date, status, created_by
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'PO Confirmed', ?)
      `).run(
        id,
        req.user.organization_id,
        poNumber,
        r.po_type === 'Ekspor' ? 'Ekspor' : 'Impor',
        r.supplier_name || 'Global Supplier',
        r.origin_country || 'Tiongkok',
        r.incoterm || 'FOB Shanghai',
        r.currency || 'USD',
        total,
        r.po_date || new Date().toISOString().slice(0, 10),
        req.user.id
      );

      db.prepare(`
        INSERT INTO purchase_order_items (
          id, po_id, sku, description, hs_code, qty_ordered, unit, unit_price
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)
      `).run(
        `poi-${crypto.randomUUID().slice(0, 8)}`,
        id,
        r.sku || 'SKU-IMP',
        r.description || 'Barang Impor Terjadwal',
        r.hs_code || '8471.30.00',
        qty,
        r.unit || 'Unit',
        unitPrice
      );

      imported.push(poNumber);
    }

    recordAudit(db, {
      orgId: req.user.organization_id,
      user: req.user,
      action: 'PO_BULK_IMPORTED',
      entityType: 'PURCHASE_ORDER',
      entityId: 'BULK',
      after: { count: imported.length, po_numbers: imported },
      requestId: req.requestId,
    });

    res.status(201).json({ data: { imported_count: imported.length, po_numbers: imported } });
  } catch (err) {
    next(err);
  }
});
