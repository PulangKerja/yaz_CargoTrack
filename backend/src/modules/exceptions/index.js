import express from 'express';
import crypto from 'node:crypto';
import { z } from 'zod';
import { getDb } from '../../db/database.js';
import { authenticate, authorize } from '../identity/index.js';
import { AppError, assertVersionMatch, createNotification, recordAudit, validateBody } from '../shared/utils.js';

export const exceptionsRouter = express.Router();
exceptionsRouter.use(authenticate);

const createExcSchema = z.object({
  severity: z.enum(['Kritis', 'Tinggi', 'Sedang', 'Rendah']).default('Tinggi'),
  exception_type: z.string().min(2, 'Jenis exception wajib diisi.'),
  entity_type: z.enum(['PO', 'SHIPMENT', 'CUSTOMS', 'DOCUMENT', 'RECEIPT', 'COST']).default('SHIPMENT'),
  entity_id: z.string().min(1, 'ID entitas wajib diisi.'),
  entity_ref: z.string().min(1, 'Referensi PO/Shipment wajib diisi.'),
  title: z.string().min(4, 'Ringkasan masalah minimal 4 karakter.'),
  description: z.string().optional(),
  impact: z.string().optional(),
  recommended_action: z.string().optional(),
  owner_name: z.string().optional(),
  owner_role: z.string().optional(),
  due_at: z.string().optional(),
});

// GET /api/v1/exceptions
exceptionsRouter.get('/', (req, res, next) => {
  try {
    const db = getDb();
    const { severity, status, search } = req.query;
    const clauses = ['organization_id = ?'];
    const params = [req.user.organization_id];

    if (severity && severity !== 'Semua' && severity !== 'all') {
      clauses.push('severity = ?');
      params.push(severity);
    }
    if (status && status !== 'Semua' && status !== 'all') {
      clauses.push('status = ?');
      params.push(status);
    }
    if (search) {
      clauses.push('(exception_code LIKE ? OR title LIKE ? OR entity_ref LIKE ? OR owner_name LIKE ? OR exception_type LIKE ?)');
      const q = `%${search}%`;
      params.push(q, q, q, q, q);
    }

    const rows = db
      .prepare(`
        SELECT * FROM exceptions
        WHERE ${clauses.join(' AND ')}
        ORDER BY
          CASE status WHEN 'Dieskalasi' THEN 1 WHEN 'Terbuka' THEN 2 WHEN 'Dalam Penanganan' THEN 3 ELSE 4 END,
          CASE severity WHEN 'Kritis' THEN 1 WHEN 'Tinggi' THEN 2 WHEN 'Sedang' THEN 3 ELSE 4 END,
          updated_at DESC
      `)
      .all(...params);

    const getComments = db.prepare('SELECT * FROM exception_comments WHERE exception_id = ? ORDER BY created_at ASC');
    const enriched = rows.map((r) => ({ ...r, comments: getComments.all(r.id) }));

    const allRows = db.prepare('SELECT severity, status FROM exceptions WHERE organization_id = ?').all(req.user.organization_id);
    const open = allRows.filter((e) => e.status !== 'Selesai');
    const summary = {
      total_open: open.length,
      critical: open.filter((e) => e.severity === 'Kritis').length,
      high: open.filter((e) => e.severity === 'Tinggi').length,
      escalated: open.filter((e) => e.status === 'Dieskalasi').length,
      resolved: allRows.filter((e) => e.status === 'Selesai').length,
    };

    res.json({ data: enriched, summary });
  } catch (err) {
    next(err);
  }
});

// POST /api/v1/exceptions
exceptionsRouter.post('/', validateBody(createExcSchema), (req, res, next) => {
  try {
    const db = getDb();
    const d = req.body;
    const id = `exc-${crypto.randomUUID().slice(0, 8)}`;
    const code = `EXC-${new Date().getFullYear()}-${String(Math.floor(100 + Math.random() * 899))}`;
    const dueAt = d.due_at || new Date(Date.now() + 48 * 3600 * 1000).toISOString();

    db.prepare(`
      INSERT INTO exceptions (
        id, organization_id, exception_code, severity, exception_type, entity_type, entity_id,
        entity_ref, title, description, impact, recommended_action, status, owner_name, owner_role, due_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'Terbuka', ?, ?, ?)
    `).run(
      id,
      req.user.organization_id,
      code,
      d.severity,
      d.exception_type,
      d.entity_type,
      d.entity_id,
      d.entity_ref,
      d.title,
      d.description || '',
      d.impact || '',
      d.recommended_action || '',
      d.owner_name || req.user.full_name,
      d.owner_role || req.user.role,
      dueAt
    );

    createNotification(db, {
      orgId: req.user.organization_id,
      title: `Exception Baru [${d.severity}]: ${code}`,
      message: `${d.entity_ref} — ${d.title}`,
      severity: d.severity === 'Kritis' ? 'CRITICAL' : 'HIGH',
      category: 'DELAY',
      entityType: d.entity_type,
      entityId: d.entity_id,
    });

    recordAudit(db, {
      orgId: req.user.organization_id,
      user: req.user,
      action: 'EXCEPTION_CREATED',
      entityType: 'EXCEPTION',
      entityId: id,
      after: { exception_code: code, severity: d.severity, title: d.title },
      requestId: req.requestId,
    });

    const created = db.prepare('SELECT * FROM exceptions WHERE id = ?').get(id);
    res.status(201).json({ data: { ...created, comments: [] } });
  } catch (err) {
    next(err);
  }
});

// PATCH /api/v1/exceptions/:id (Assign, Escalate, In Progress, Resolve, Reopen)
exceptionsRouter.patch('/:id', (req, res, next) => {
  try {
    const db = getDb();
    const exc = db
      .prepare('SELECT * FROM exceptions WHERE id = ? AND organization_id = ?')
      .get(req.params.id, req.user.organization_id);
    if (!exc) throw new AppError(404, 'EXCEPTION_NOT_FOUND', 'Exception tidak ditemukan.');

    assertVersionMatch(req.body?.version, exc.version, `Exception ${exc.exception_code}`);

    const nextStatus = req.body?.status ?? exc.status;
    const nextSeverity = req.body?.severity ?? exc.severity;
    const nextOwner = req.body?.owner_name ?? exc.owner_name;
    const resolutionNote = req.body?.resolution_note ?? exc.resolution_note;

    // PRD rule: Penyelesaian exception memerlukan catatan resolusi
    if (nextStatus === 'Selesai' && !String(resolutionNote || '').trim()) {
      throw new AppError(422, 'RESOLUTION_NOTE_REQUIRED', 'Catatan resolusi wajib diisi sebelum menyelesaikan exception.');
    }

    const resolvedBy = nextStatus === 'Selesai' ? req.user.full_name : nextStatus === 'Terbuka' ? null : exc.resolved_by;
    const resolvedAt = nextStatus === 'Selesai' ? new Date().toISOString() : nextStatus === 'Terbuka' ? null : exc.resolved_at;

    db.prepare(`
      UPDATE exceptions
      SET status = ?, severity = ?, owner_name = ?, resolution_note = ?, resolved_by = ?, resolved_at = ?,
          version = version + 1, updated_at = datetime('now')
      WHERE id = ?
    `).run(nextStatus, nextSeverity, nextOwner, resolutionNote, resolvedBy, resolvedAt, exc.id);

    if (nextStatus === 'Dieskalasi') {
      createNotification(db, {
        orgId: req.user.organization_id,
        title: `ESKALASI Exception: ${exc.exception_code}`,
        message: `${exc.entity_ref} dieskalasi oleh ${req.user.full_name}: ${exc.title}`,
        severity: 'CRITICAL',
        category: 'DELAY',
        entityType: exc.entity_type,
        entityId: exc.entity_id,
      });
    }

    recordAudit(db, {
      orgId: req.user.organization_id,
      user: req.user,
      action: nextStatus === 'Selesai' ? 'EXCEPTION_RESOLVED' : nextStatus === 'Dieskalasi' ? 'EXCEPTION_ESCALATED' : 'EXCEPTION_UPDATED',
      entityType: 'EXCEPTION',
      entityId: exc.id,
      before: { status: exc.status, severity: exc.severity, owner: exc.owner_name },
      after: { status: nextStatus, severity: nextSeverity, owner: nextOwner },
      reason: resolutionNote || req.body?.reason || 'Pembaruan penanganan exception',
      requestId: req.requestId,
    });

    const updated = db.prepare('SELECT * FROM exceptions WHERE id = ?').get(exc.id);
    const comments = db.prepare('SELECT * FROM exception_comments WHERE exception_id = ? ORDER BY created_at ASC').all(exc.id);
    res.json({ data: { ...updated, comments } });
  } catch (err) {
    next(err);
  }
});

// POST /api/v1/exceptions/:id/comments
exceptionsRouter.post('/:id/comments', (req, res, next) => {
  try {
    const db = getDb();
    const exc = db
      .prepare('SELECT id, exception_code FROM exceptions WHERE id = ? AND organization_id = ?')
      .get(req.params.id, req.user.organization_id);
    if (!exc) throw new AppError(404, 'EXCEPTION_NOT_FOUND', 'Exception tidak ditemukan.');

    const text = String(req.body?.comment || '').trim();
    if (!text) throw new AppError(400, 'VALIDATION_ERROR', 'Komentar tidak boleh kosong.');

    const cid = `excm-${crypto.randomUUID().slice(0, 8)}`;
    db.prepare(
      'INSERT INTO exception_comments (id, exception_id, author_name, author_role, comment) VALUES (?, ?, ?, ?, ?)'
    ).run(cid, exc.id, req.user.full_name, req.user.role, text);

    db.prepare("UPDATE exceptions SET updated_at = datetime('now') WHERE id = ?").run(exc.id);

    const created = db.prepare('SELECT * FROM exception_comments WHERE id = ?').get(cid);
    res.status(201).json({ data: created });
  } catch (err) {
    next(err);
  }
});
