import express from 'express';
import { getDb } from '../../db/database.js';
import { authenticate } from '../identity/index.js';

export const searchRouter = express.Router();
searchRouter.use(authenticate);

// GET /api/v1/search?q=... (KF-19 Pencarian & Pelacakan End-to-End lintas entitas)
searchRouter.get('/', (req, res) => {
  const db = getDb();
  const raw = String(req.query.q || '').trim();
  if (!raw) return res.json({ data: [] });

  const q = `%${raw}%`;
  const orgId = req.user.organization_id;
  const results = [];

  const pos = db
    .prepare(
      `SELECT id, po_number, supplier_name, status, po_type FROM purchase_orders
       WHERE organization_id = ? AND (po_number LIKE ? OR supplier_name LIKE ? OR incoterm LIKE ?) LIMIT 5`
    )
    .all(orgId, q, q, q);
  for (const p of pos) {
    results.push({
      type: 'PO',
      id: p.id,
      title: p.po_number,
      subtitle: `${p.supplier_name} • ${p.po_type} (${p.status})`,
      route: `/purchase-orders?q=${encodeURIComponent(p.po_number)}`,
      icon: 'receipt_long',
    });
  }

  const shipments = db
    .prepare(
      `SELECT id, shipment_number, po_number, bl_or_awb, container_number, supplier_name, status
       FROM shipments
       WHERE organization_id = ? AND (shipment_number LIKE ? OR po_number LIKE ? OR bl_or_awb LIKE ? OR container_number LIKE ? OR supplier_name LIKE ? OR vessel_or_flight LIKE ?) LIMIT 6`
    )
    .all(orgId, q, q, q, q, q, q);
  for (const s of shipments) {
    results.push({
      type: 'SHIPMENT',
      id: s.id,
      title: s.shipment_number,
      subtitle: `${s.bl_or_awb || ''} • ${s.container_number || ''} (${s.status})`,
      route: `/shipments/${s.id}`,
      icon: 'local_shipping',
    });
  }

  const decls = db
    .prepare(
      `SELECT id, declaration_number, shipment_number, channel, status FROM customs_declarations
       WHERE organization_id = ? AND (declaration_number LIKE ? OR shipment_number LIKE ? OR broker_name LIKE ?) LIMIT 4`
    )
    .all(orgId, q, q, q);
  for (const d of decls) {
    results.push({
      type: 'CUSTOMS',
      id: d.id,
      title: d.declaration_number,
      subtitle: `${d.shipment_number} • Jalur ${d.channel} (${d.status})`,
      route: `/customs?q=${encodeURIComponent(d.declaration_number)}`,
      icon: 'gavel',
    });
  }

  const grs = db
    .prepare(
      `SELECT id, gr_number, shipment_number, warehouse_name, discrepancy_status FROM goods_receipts
       WHERE organization_id = ? AND (gr_number LIKE ? OR shipment_number LIKE ? OR warehouse_name LIKE ?) LIMIT 4`
    )
    .all(orgId, q, q, q);
  for (const g of grs) {
    results.push({
      type: 'RECEIPT',
      id: g.id,
      title: g.gr_number,
      subtitle: `${g.shipment_number} • ${g.warehouse_name} (${g.discrepancy_status})`,
      route: `/warehouse`,
      icon: 'warehouse',
    });
  }

  const excs = db
    .prepare(
      `SELECT id, exception_code, title, severity, status FROM exceptions
       WHERE organization_id = ? AND (exception_code LIKE ? OR title LIKE ? OR entity_ref LIKE ?) LIMIT 4`
    )
    .all(orgId, q, q, q);
  for (const e of excs) {
    results.push({
      type: 'EXCEPTION',
      id: e.id,
      title: e.exception_code,
      subtitle: `[${e.severity}] ${e.title}`,
      route: `/exceptions`,
      icon: 'report_problem',
    });
  }

  res.json({ data: results });
});
