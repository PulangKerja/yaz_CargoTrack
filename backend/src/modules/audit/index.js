import express from 'express';
import { getDb } from '../../db/database.js';
import { authenticate, authorize } from '../identity/index.js';
import { toCsv, recordAudit } from '../shared/utils.js';

export const auditRouter = express.Router();
auditRouter.use(authenticate);

function queryAudits(db, orgId, query) {
  const { entity_type, entity_id, action, search, limit = 100 } = query;
  const clauses = ['organization_id = ?'];
  const params = [orgId];

  if (entity_type && entity_type !== 'all' && entity_type !== 'Semua') {
    clauses.push('entity_type = ?');
    params.push(entity_type);
  }
  if (entity_id) {
    clauses.push('entity_id = ?');
    params.push(entity_id);
  }
  if (action && action !== 'all') {
    clauses.push('action LIKE ?');
    params.push(`%${action}%`);
  }
  if (search) {
    clauses.push('(actor_name LIKE ? OR action LIKE ? OR entity_id LIKE ? OR reason LIKE ? OR request_id LIKE ?)');
    const q = `%${search}%`;
    params.push(q, q, q, q, q);
  }

  return db
    .prepare(`SELECT * FROM audit_events WHERE ${clauses.join(' AND ')} ORDER BY occurred_at DESC LIMIT ?`)
    .all(...params, Math.min(500, Number(limit) || 100));
}

// GET /api/v1/audit (Read-only append-only audit log)
auditRouter.get('/', authorize('ADMIN', 'MANAGEMENT', 'LOGISTICS', 'FINANCE'), (req, res) => {
  const db = getDb();
  const rows = queryAudits(db, req.user.organization_id, req.query);

  res.json({
    data: rows.map((r) => ({
      ...r,
      before: r.before_json ? JSON.parse(r.before_json) : null,
      after: r.after_json ? JSON.parse(r.after_json) : null,
    })),
  });
});

// GET /api/v1/audit/export/csv
auditRouter.get('/export/csv', authorize('ADMIN', 'MANAGEMENT'), (req, res) => {
  const db = getDb();
  const rows = queryAudits(db, req.user.organization_id, { ...req.query, limit: 500 });

  recordAudit(db, {
    orgId: req.user.organization_id,
    user: req.user,
    action: 'AUDIT_LOG_EXPORTED',
    entityType: 'AUDIT',
    entityId: 'ALL',
    requestId: req.requestId,
  });

  const csv = toCsv(rows, [
    { key: 'occurred_at', label: 'Waktu (UTC)' },
    { key: 'actor_name', label: 'Pengguna' },
    { key: 'actor_role', label: 'Peran' },
    { key: 'action', label: 'Tindakan' },
    { key: 'entity_type', label: 'Tipe Entitas' },
    { key: 'entity_id', label: 'ID Entitas' },
    { key: 'before_json', label: 'Nilai Sebelum' },
    { key: 'after_json', label: 'Nilai Sesudah' },
    { key: 'reason', label: 'Alasan / Catatan' },
    { key: 'request_id', label: 'Request ID' },
  ]);

  res.setHeader('Content-Type', 'text/csv; charset=utf-8');
  res.setHeader('Content-Disposition', 'attachment; filename="audit-trail-yaz-cargotrack.csv"');
  res.send(csv);
});
