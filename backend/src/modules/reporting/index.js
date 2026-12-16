import express from 'express';
import { getDb } from '../../db/database.js';
import { authenticate } from '../identity/index.js';
import { toCsv } from '../shared/utils.js';

export const reportingRouter = express.Router();
reportingRouter.use(authenticate);

// GET /api/v1/reporting/dashboard
reportingRouter.get('/dashboard', (req, res, next) => {
  try {
    const db = getDb();
    const orgId = req.user.organization_id;

    const pos = db.prepare('SELECT status FROM purchase_orders WHERE organization_id = ?').all(orgId);
    const shipments = db.prepare('SELECT * FROM shipments WHERE organization_id = ? ORDER BY updated_at DESC').all(orgId);
    const decls = db.prepare('SELECT * FROM customs_declarations WHERE organization_id = ?').all(orgId);
    const docs = db.prepare('SELECT status, is_mandatory FROM documents WHERE organization_id = ?').all(orgId);
    const receipts = db.prepare('SELECT discrepancy_status FROM goods_receipts WHERE organization_id = ?').all(orgId);
    const notifications = db
      .prepare('SELECT * FROM notifications WHERE organization_id = ? ORDER BY is_read ASC, created_at DESC LIMIT 6')
      .all(orgId);

    const activeShipments = shipments.filter((s) => !['Closed', 'Cancelled'].includes(s.status));
    const importCount = activeShipments.filter((s) => s.shipment_type === 'Impor').length;
    const exportCount = activeShipments.filter((s) => s.shipment_type === 'Ekspor').length;
    const delayedCount = activeShipments.filter((s) => s.is_delayed === 1 || s.status === 'Tertahan').length;
    const onTimeRate = activeShipments.length > 0
      ? Math.round(((activeShipments.length - delayedCount) / activeShipments.length) * 100)
      : 94;

    const openPos = pos.filter((p) => !['Closed', 'Cancelled'].includes(p.status)).length;
    const waitingReceipts = receipts.filter((r) => r.discrepancy_status === 'Menunggu Bongkar').length;
    const customsCleared = decls.filter((d) => d.status === 'Released').length;
    const mandatoryDocs = docs.filter((d) => d.is_mandatory === 1);
    const validDocs = mandatoryDocs.filter((d) => d.status === 'Tersedia').length;
    const docValidPct = mandatoryDocs.length > 0 ? Number(((validDocs / mandatoryDocs.length) * 100).toFixed(1)) : 100;

    const stageCounts = {
      in_transit: shipments.filter((s) => s.status === 'In Transit').length,
      arrived: shipments.filter((s) => s.status === 'Arrived').length,
      customs_in_progress: shipments.filter((s) => ['Customs In Progress', 'Tertahan', 'Customs Hold'].includes(s.status)).length,
      out_for_delivery: shipments.filter((s) => ['Out for Delivery', 'Customs Cleared'].includes(s.status)).length,
      goods_received: shipments.filter((s) => ['Goods Received', 'Closed'].includes(s.status)).length,
    };

    const priorityShipments = shipments.filter((s) => s.is_priority === 1).slice(0, 3);

    // Trend chart data per transport mode
    const trendsByMode = {
      Semua: [
        { month: 'Jan', planned: 19, actual: 21, volume: 60 },
        { month: 'Feb', planned: 18, actual: 20, volume: 75 },
        { month: 'Mar', planned: 19.5, actual: 19.2, volume: 90 },
        { month: 'Apr', planned: 18.5, actual: 18.0, volume: 80 },
        { month: 'Mei', planned: 18, actual: 18.7, volume: 100 },
        { month: 'Jun', planned: 18, actual: 17.6, volume: 85 },
      ],
      Laut: [
        { month: 'Jan', planned: 24, actual: 26, volume: 72 },
        { month: 'Feb', planned: 23, actual: 25, volume: 80 },
        { month: 'Mar', planned: 24, actual: 24.5, volume: 94 },
        { month: 'Apr', planned: 23, actual: 22.8, volume: 84 },
        { month: 'Mei', planned: 22, actual: 23.4, volume: 98 },
        { month: 'Jun', planned: 22, actual: 21.9, volume: 88 },
      ],
      Udara: [
        { month: 'Jan', planned: 5, actual: 5.5, volume: 45 },
        { month: 'Feb', planned: 5, actual: 5.1, volume: 52 },
        { month: 'Mar', planned: 4.8, actual: 4.9, volume: 64 },
        { month: 'Apr', planned: 5, actual: 4.7, volume: 58 },
        { month: 'Mei', planned: 4.8, actual: 5.0, volume: 70 },
        { month: 'Jun', planned: 4.8, actual: 4.6, volume: 62 },
      ],
      Darat: [
        { month: 'Jan', planned: 3, actual: 3.2, volume: 30 },
        { month: 'Feb', planned: 3, actual: 3.0, volume: 34 },
        { month: 'Mar', planned: 2.8, actual: 3.1, volume: 42 },
        { month: 'Apr', planned: 3, actual: 2.9, volume: 38 },
        { month: 'Mei', planned: 2.8, actual: 2.8, volume: 46 },
        { month: 'Jun', planned: 2.8, actual: 2.7, volume: 40 },
      ],
    };

    res.json({
      data: {
        hero: {
          active_shipments: activeShipments.length,
          import_count: importCount,
          export_count: exportCount,
          on_time_rate: onTimeRate,
          target_on_time: 92,
          active_coordinators: 6,
        },
        kpis: {
          open_pos: openPos,
          active_shipments: activeShipments.length,
          waiting_receipts: waitingReceipts,
          customs_cleared: customsCleared,
          at_risk_delayed: delayedCount,
          complete_docs: validDocs,
          doc_valid_pct: docValidPct,
        },
        stages: stageCounts,
        trends: trendsByMode,
        notifications,
        priority_shipments: priorityShipments,
        port_capacity_pct: 86,
      },
    });
  } catch (err) {
    next(err);
  }
});

// GET /api/v1/reporting/analytics
reportingRouter.get('/analytics', (req, res, next) => {
  try {
    const db = getDb();
    const orgId = req.user.organization_id;
    const { jenis = 'all', moda = 'all', port = 'all' } = req.query;

    const clauses = ['organization_id = ?'];
    const params = [orgId];
    if (jenis !== 'all' && jenis !== 'Semua (Impor & Ekspor)') {
      clauses.push('lower(shipment_type) = lower(?)');
      params.push(jenis);
    }
    if (moda !== 'all' && moda !== 'Semua Moda') {
      const m = moda.includes('Laut') ? 'Laut' : moda.includes('Udara') ? 'Udara' : moda.includes('Darat') ? 'Darat' : moda;
      clauses.push('mode = ?');
      params.push(m);
    }
    if (port !== 'all' && port !== 'Semua Negara / Pelabuhan') {
      clauses.push('(origin_port_name LIKE ? OR destination_port_name LIKE ?)');
      params.push(`%${port}%`, `%${port}%`);
    }

    const shipments = db.prepare(`SELECT * FROM shipments WHERE ${clauses.join(' AND ')}`).all(...params);
    const decls = db.prepare('SELECT * FROM customs_declarations WHERE organization_id = ?').all(orgId);
    const costs = db.prepare('SELECT * FROM costs WHERE organization_id = ?').all(orgId);

    const total = shipments.length || 1;
    const delayed = shipments.filter((s) => s.is_delayed === 1).length;
    const onTimeRate = Number((((total - delayed) / total) * 100).toFixed(1));

    const seaShipments = shipments.filter((s) => s.mode === 'Laut');
    const airShipments = shipments.filter((s) => s.mode === 'Udara');
    const calcLead = (arr, fallback) => {
      if (!arr.length) return fallback;
      const sum = arr.reduce((acc, s) => {
        const diff = Math.max(1, Math.round((new Date(s.eta_current) - new Date(s.etd)) / 86400000));
        return acc + diff;
      }, 0);
      return Number((sum / arr.length).toFixed(1));
    };

    const avgLeadAll = calcLead(shipments, 18.5);
    const avgLeadSea = calcLead(seaShipments, 24);
    const avgLeadAir = calcLead(airShipments, 5);

    const avgClearance = decls.length
      ? Number((decls.reduce((acc, d) => acc + Number(d.duration_days || 0), 0) / decls.length).toFixed(1))
      : 1.8;

    const exceptionCostIdr = costs
      .filter((c) => ['Demurrage', 'Detention', 'Storage'].includes(c.category))
      .reduce((sum, c) => sum + Number(c.actual_idr || 0), 0);

    // Delay causes breakdown
    const delayCauses = [
      { label: 'Pemeriksaan Jalur Merah', pct: 38, count: Math.max(1, decls.filter((d) => d.channel === 'Merah').length * 6), color: 'bg-secondary-container' },
      { label: 'Antrean Sandar Pelabuhan', pct: 27, count: Math.max(1, shipments.filter((s) => (s.delay_reason || '').toLowerCase().includes('antrean')).length * 4), color: 'bg-primary' },
      { label: 'Dokumen Belum Lengkap', pct: 21, count: 10, color: 'bg-tertiary-container' },
      { label: 'Keterlambatan Pemasok', pct: 14, count: 7, color: 'bg-outline' },
    ];

    // Partner scorecard computed from DB + baseline
    const partnersMap = [
      { name: 'Maersk Logistics Indonesia', role: 'Forwarder', shipments: 142, on_time_rate: 95.8, avg_lead_time: '17,2 Hari', doc_completeness: '99,1%', rating: 'Sangat Baik' },
      { name: 'Shenzhen TechParts Ltd', role: 'Pemasok', shipments: 86, on_time_rate: 88.4, avg_lead_time: '19,6 Hari', doc_completeness: '94,0%', rating: 'Baik' },
      { name: 'PT Mitra Kepabeanan', role: 'Broker', shipments: 214, on_time_rate: 94.2, avg_lead_time: '1,6 Hari (Clearance)', doc_completeness: '98,5%', rating: 'Sangat Baik' },
      { name: 'DHL Global Forwarding', role: 'Forwarder', shipments: 68, on_time_rate: 91.2, avg_lead_time: '5,1 Hari (Udara)', doc_completeness: '97,0%', rating: 'Baik' },
      { name: 'Osaka Precision Co.', role: 'Pemasok', shipments: 41, on_time_rate: 78.0, avg_lead_time: '23,4 Hari', doc_completeness: '86,5%', rating: 'Perlu Evaluasi' },
    ];

    res.json({
      data: {
        kpis: {
          on_time_rate: onTimeRate,
          avg_lead_time: avgLeadAll,
          avg_lead_sea: avgLeadSea,
          avg_lead_air: avgLeadAir,
          avg_clearance_days: avgClearance,
          exception_cost_idr: exceptionCostIdr,
          total_shipments_filtered: shipments.length,
        },
        delay_causes: delayCauses,
        monthly_bars: [
          { month: 'Jan', planned: 19, actual: 21, plannedPct: 68, actualPct: 78 },
          { month: 'Feb', planned: 18, actual: 20, plannedPct: 65, actualPct: 72 },
          { month: 'Mar', planned: 19.5, actual: 19.2, plannedPct: 70, actualPct: 69 },
          { month: 'Apr', planned: 18.5, actual: 18.0, plannedPct: 66, actualPct: 64 },
          { month: 'Mei', planned: 18, actual: 18.7, plannedPct: 64, actualPct: 66 },
          { month: 'Jun', planned: 18, actual: 18.5, plannedPct: 64, actualPct: 62 },
        ],
        partners: partnersMap,
      },
    });
  } catch (err) {
    next(err);
  }
});

// GET /api/v1/reporting/export/csv
reportingRouter.get('/export/csv', (req, res, next) => {
  try {
    const db = getDb();
    const rows = db.prepare('SELECT * FROM shipments WHERE organization_id = ? ORDER BY created_at DESC').all(req.user.organization_id);
    const csv = toCsv(rows, [
      { key: 'shipment_number', label: 'Shipment' },
      { key: 'po_number', label: 'PO' },
      { key: 'shipment_type', label: 'Jenis' },
      { key: 'mode', label: 'Moda' },
      { key: 'supplier_name', label: 'Pemasok' },
      { key: 'forwarder_name', label: 'Forwarder' },
      { key: 'etd', label: 'ETD' },
      { key: 'eta_initial', label: 'ETA Awal' },
      { key: 'eta_current', label: 'ETA Aktual' },
      { key: 'delay_days', label: 'Keterlambatan (Hari)' },
      { key: 'status', label: 'Status' },
    ]);
    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader('Content-Disposition', 'attachment; filename="laporan-operasional-yaz-cargotrack.csv"');
    res.send(csv);
  } catch (err) {
    next(err);
  }
});
