import crypto from 'node:crypto';
import { getDb } from '../../db/database.js';

export class AppError extends Error {
  constructor(status, code, message, details = null) {
    super(message);
    this.status = status;
    this.code = code;
    this.details = details;
  }
}

export function requestIdMiddleware(req, res, next) {
  req.requestId = req.headers['x-request-id'] || `req_${crypto.randomUUID().slice(0, 12)}`;
  res.setHeader('X-Request-ID', req.requestId);
  next();
}

export function structuredLoggerMiddleware(req, res, next) {
  const start = Date.now();
  res.on('finish', () => {
    if (process.env.NODE_ENV === 'test') return;
    if (!req.originalUrl.startsWith('/api')) return;
    const entry = {
      timestamp: new Date().toISOString(),
      level: res.statusCode >= 500 ? 'error' : res.statusCode >= 400 ? 'warn' : 'info',
      service: 'yaz-cargotrack-api',
      request_id: req.requestId,
      method: req.method,
      path: req.originalUrl,
      status: res.statusCode,
      duration_ms: Date.now() - start,
      user_id: req.user?.id || null,
      role: req.user?.role || null,
    };
    console.log(JSON.stringify(entry));
  });
  next();
}

// Sliding-window in-memory rate limiter
export function createRateLimiter({ windowMs = 60_000, max = 120, code = 'RATE_LIMIT_EXCEEDED', message = 'Terlalu banyak permintaan. Silakan coba beberapa saat lagi.' } = {}) {
  const hits = new Map();
  return (req, _res, next) => {
    if (process.env.NODE_ENV === 'test' && !req.headers['x-enforce-rate-limit']) return next();
    const key = `${req.ip || 'local'}:${req.baseUrl}${req.path}`;
    const now = Date.now();
    const arr = (hits.get(key) || []).filter((ts) => now - ts < windowMs);
    if (arr.length >= max) {
      return next(new AppError(429, code, message));
    }
    arr.push(now);
    hits.set(key, arr);
    next();
  };
}

export function validateBody(schema) {
  return (req, _res, next) => {
    const parsed = schema.safeParse(req.body || {});
    if (!parsed.success) {
      const details = parsed.error.issues.map((i) => ({
        field: i.path.join('.') || 'body',
        reason: i.message,
      }));
      return next(new AppError(400, 'VALIDATION_ERROR', details[0]?.reason || 'Input tidak valid.', details));
    }
    req.body = parsed.data;
    next();
  };
}

export function assertVersionMatch(expectedVersion, currentVersion, entityLabel = 'Data') {
  if (expectedVersion === undefined || expectedVersion === null) return;
  if (Number(expectedVersion) !== Number(currentVersion)) {
    throw new AppError(
      409,
      'VERSION_CONFLICT',
      `${entityLabel} telah diubah oleh pengguna lain (versi server: v${currentVersion}, versi Anda: v${expectedVersion}). Muat ulang data sebelum menyimpan.`,
      { server_version: currentVersion, client_version: Number(expectedVersion) }
    );
  }
}

export function errorHandler(err, req, res, _next) {
  const status = err.status || 500;
  const code = err.code || 'INTERNAL_SERVER_ERROR';
  const message = err.message || 'Terjadi kesalahan internal pada server.';
  if (status >= 500) {
    console.error(`[${req.requestId}] ${code}:`, err);
  }
  res.status(status).json({
    error: {
      code,
      message,
      request_id: req.requestId,
      ...(err.details ? { details: err.details } : {}),
    },
  });
}

export function recordAudit(db, { orgId, user, action, entityType, entityId, before, after, reason, requestId }) {
  db.prepare(`
    INSERT INTO audit_events (
      id, organization_id, occurred_at, actor_name, actor_role, actor_id,
      action, entity_type, entity_id, before_json, after_json, reason, request_id
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    `aud-${crypto.randomUUID().slice(0, 10)}`,
    orgId || 'org-cargotrack-id',
    new Date().toISOString(),
    user ? `${user.full_name} (${user.role})` : 'Sistem',
    user?.role || 'SYSTEM',
    user?.id || null,
    action,
    entityType,
    entityId,
    before ? JSON.stringify(before) : null,
    after ? JSON.stringify(after) : null,
    reason || null,
    requestId || null
  );
}

export function createNotification(db, { orgId, title, message, severity = 'HIGH', category = 'DELAY', entityType, entityId }) {
  db.prepare(`
    INSERT INTO notifications (
      id, organization_id, title, message, severity, category, entity_type, entity_id, is_read, created_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, 0, ?)
  `).run(
    `ntf-${crypto.randomUUID().slice(0, 10)}`,
    orgId || 'org-cargotrack-id',
    title,
    message,
    severity,
    category,
    entityType || null,
    entityId || null,
    new Date().toISOString()
  );
}

export function createException(
  db,
  {
    orgId = 'org-cargotrack-id',
    severity = 'Tinggi',
    exceptionType,
    entityType,
    entityId,
    entityRef,
    title,
    description,
    impact,
    recommendedAction,
    ownerName = 'Dimas Pratama',
    ownerRole = 'LOGISTICS',
  }
) {
  // Deduplicate active open exception for same entity & type
  const existing = db
    .prepare(
      `SELECT id FROM exceptions WHERE organization_id = ? AND entity_id = ? AND exception_type = ? AND status != 'Selesai'`
    )
    .get(orgId, entityId, exceptionType);
  if (existing) return existing.id;

  const id = `exc-${crypto.randomUUID().slice(0, 8)}`;
  const code = `EXC-${new Date().getFullYear()}-${String(Math.floor(100 + Math.random() * 899))}`;
  const dueAt = new Date(Date.now() + 48 * 3600 * 1000).toISOString();

  db.prepare(`
    INSERT INTO exceptions (
      id, organization_id, exception_code, severity, exception_type, entity_type, entity_id,
      entity_ref, title, description, impact, recommended_action, status, owner_name, owner_role, due_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'Terbuka', ?, ?, ?)
  `).run(
    id,
    orgId,
    code,
    severity,
    exceptionType,
    entityType,
    entityId,
    entityRef,
    title,
    description || '',
    impact || 'Berpotensi memengaruhi SLA pengiriman atau biaya tambahan.',
    recommendedAction || 'Segera tinjau dan koordinasikan dengan PIC terkait.',
    ownerName,
    ownerRole,
    dueAt
  );
  return id;
}

export function toCsv(rows, columns) {
  const escape = (val) => {
    if (val === null || val === undefined) return '';
    const str = String(val);
    if (/[",\n\r]/.test(str)) return `"${str.replace(/"/g, '""')}"`;
    return str;
  };
  const header = columns.map((c) => escape(c.label)).join(',');
  const lines = rows.map((row) => columns.map((c) => escape(row[c.key])).join(','));
  return [header, ...lines].join('\r\n');
}

export function checkIdempotency(req, res, next) {
  const key = req.headers['idempotency-key'];
  if (!key || req.method !== 'POST') return next();
  const db = getDb();
  const cached = db.prepare('SELECT response_status, response_body FROM idempotency_keys WHERE key = ?').get(key);
  if (cached) {
    return res.status(cached.response_status).json(JSON.parse(cached.response_body));
  }
  const origJson = res.json.bind(res);
  res.json = (body) => {
    try {
      if (res.statusCode < 500) {
        db.prepare(
          'INSERT OR IGNORE INTO idempotency_keys (key, method, path, response_status, response_body) VALUES (?, ?, ?, ?, ?)'
        ).run(key, req.method, req.originalUrl, res.statusCode, JSON.stringify(body));
      }
    } catch {
      // ignore idempotency cache write errors
    }
    return origJson(body);
  };
  next();
}
