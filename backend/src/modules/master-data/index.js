import express from 'express';
import crypto from 'node:crypto';
import fs from 'node:fs';
import { getDb, getDbPath } from '../../db/database.js';
import { authenticate, authorize } from '../identity/index.js';
import { AppError, recordAudit } from '../shared/utils.js';

export const masterDataRouter = express.Router();
masterDataRouter.use(authenticate);

// Partners CRUD
masterDataRouter.get('/partners', (req, res) => {
  const db = getDb();
  const { type, include_inactive } = req.query;
  const clauses = ['organization_id = ?'];
  const params = [req.user.organization_id];
  if (type) {
    clauses.push('partner_type = ?');
    params.push(type);
  }
  if (!include_inactive) {
    clauses.push('is_active = 1');
  }
  const rows = db
    .prepare(`SELECT * FROM partners WHERE ${clauses.join(' AND ')} ORDER BY partner_type, name`)
    .all(...params);
  res.json({ data: rows });
});

masterDataRouter.post('/partners', authorize('ADMIN', 'PROCUREMENT', 'LOGISTICS'), (req, res, next) => {
  try {
    const db = getDb();
    const { name, partner_type = 'SUPPLIER', country_code = 'ID', country_name = 'Indonesia', contact_email = '' } = req.body || {};
    if (!name?.trim()) throw new AppError(400, 'VALIDATION_ERROR', 'Nama mitra wajib diisi.');
    const id = `prt-${crypto.randomUUID().slice(0, 8)}`;
    db.prepare(
      'INSERT INTO partners (id, organization_id, name, partner_type, country_code, country_name, contact_email, is_active) VALUES (?, ?, ?, ?, ?, ?, ?, 1)'
    ).run(id, req.user.organization_id, name.trim(), partner_type, country_code.toUpperCase(), country_name.trim(), contact_email.trim());

    recordAudit(db, {
      orgId: req.user.organization_id,
      user: req.user,
      action: 'MASTER_PARTNER_CREATED',
      entityType: 'MASTER_DATA',
      entityId: id,
      after: { name: name.trim(), partner_type },
      requestId: req.requestId,
    });

    res.status(201).json({ data: db.prepare('SELECT * FROM partners WHERE id = ?').get(id) });
  } catch (err) {
    next(err);
  }
});

masterDataRouter.patch('/partners/:id', authorize('ADMIN'), (req, res, next) => {
  try {
    const db = getDb();
    const existing = db.prepare('SELECT * FROM partners WHERE id = ? AND organization_id = ?').get(req.params.id, req.user.organization_id);
    if (!existing) throw new AppError(404, 'PARTNER_NOT_FOUND', 'Mitra tidak ditemukan.');

    const nextActive = req.body?.is_active !== undefined ? (req.body.is_active ? 1 : 0) : existing.is_active;
    db.prepare('UPDATE partners SET name = ?, country_name = ?, contact_email = ?, is_active = ? WHERE id = ?').run(
      req.body?.name ?? existing.name,
      req.body?.country_name ?? existing.country_name,
      req.body?.contact_email ?? existing.contact_email,
      nextActive,
      existing.id
    );
    res.json({ data: db.prepare('SELECT * FROM partners WHERE id = ?').get(existing.id) });
  } catch (err) {
    next(err);
  }
});

// Ports CRUD
masterDataRouter.get('/ports', (req, res) => {
  const db = getDb();
  const rows = db.prepare('SELECT * FROM ports WHERE organization_id = ? ORDER BY code').all(req.user.organization_id);
  res.json({ data: rows });
});

masterDataRouter.post('/ports', authorize('ADMIN', 'LOGISTICS'), (req, res, next) => {
  try {
    const db = getDb();
    const { code, name, country, port_type = 'SEA' } = req.body || {};
    if (!code?.trim() || !name?.trim() || !country?.trim()) {
      throw new AppError(400, 'VALIDATION_ERROR', 'Kode UN/LOCODE, nama pelabuhan/bandara, dan negara wajib diisi.');
    }
    const id = `port-${crypto.randomUUID().slice(0, 6)}`;
    db.prepare('INSERT INTO ports (id, organization_id, code, name, country, port_type) VALUES (?, ?, ?, ?, ?, ?)').run(
      id,
      req.user.organization_id,
      code.trim().toUpperCase(),
      name.trim(),
      country.trim(),
      port_type
    );
    recordAudit(db, {
      orgId: req.user.organization_id,
      user: req.user,
      action: 'MASTER_PORT_CREATED',
      entityType: 'MASTER_DATA',
      entityId: id,
      after: { code: code.trim().toUpperCase(), name: name.trim() },
      requestId: req.requestId,
    });
    res.status(201).json({ data: db.prepare('SELECT * FROM ports WHERE id = ?').get(id) });
  } catch (err) {
    next(err);
  }
});

// Warehouses CRUD
masterDataRouter.get('/warehouses', (req, res) => {
  const db = getDb();
  const rows = db.prepare('SELECT * FROM warehouses WHERE organization_id = ? ORDER BY name').all(req.user.organization_id);
  res.json({ data: rows });
});

masterDataRouter.post('/warehouses', authorize('ADMIN', 'WAREHOUSE'), (req, res, next) => {
  try {
    const db = getDb();
    const { code, name, city, capacity_docks = 6 } = req.body || {};
    if (!code?.trim() || !name?.trim() || !city?.trim()) {
      throw new AppError(400, 'VALIDATION_ERROR', 'Kode, nama gudang, dan kota wajib diisi.');
    }
    const id = `wh-${crypto.randomUUID().slice(0, 6)}`;
    db.prepare('INSERT INTO warehouses (id, organization_id, code, name, city, capacity_docks) VALUES (?, ?, ?, ?, ?, ?)').run(
      id,
      req.user.organization_id,
      code.trim().toUpperCase(),
      name.trim(),
      city.trim(),
      Number(capacity_docks) || 6
    );
    recordAudit(db, {
      orgId: req.user.organization_id,
      user: req.user,
      action: 'MASTER_WAREHOUSE_CREATED',
      entityType: 'MASTER_DATA',
      entityId: id,
      after: { code: code.trim().toUpperCase(), name: name.trim() },
      requestId: req.requestId,
    });
    res.status(201).json({ data: db.prepare('SELECT * FROM warehouses WHERE id = ?').get(id) });
  } catch (err) {
    next(err);
  }
});

// Reference Bundle
masterDataRouter.get('/reference', (req, res) => {
  const db = getDb();
  const ports = db.prepare('SELECT * FROM ports WHERE organization_id = ? AND is_active = 1 ORDER BY code').all(req.user.organization_id);
  const warehouses = db.prepare('SELECT * FROM warehouses WHERE organization_id = ? AND is_active = 1 ORDER BY name').all(req.user.organization_id);
  res.json({
    data: {
      incoterms: ['EXW', 'FCA', 'FAS', 'FOB', 'CFR', 'CIF', 'CPT', 'CIP', 'DAP', 'DPU', 'DDP'],
      currencies: ['USD', 'IDR', 'EUR', 'JPY', 'SGD', 'CNY'],
      modes: ['Laut', 'Udara', 'Darat'],
      ports,
      warehouses,
      costCategories: [
        'Freight',
        'Insurance',
        'Bea Masuk',
        'Pajak',
        'Customs Broker',
        'Port Handling',
        'Storage',
        'Demurrage',
        'Detention',
        'Inland Transport',
        'Administrasi',
        'Biaya Lain',
      ],
    },
  });
});

// Admin-only SQLite Database Snapshot Backup Download (PRD Ketersediaan & Pemulihan)
masterDataRouter.get('/backup/database', authorize('ADMIN'), (req, res, next) => {
  try {
    const db = getDb();
    // Flush WAL into main DB file so backup is consistent
    db.exec('PRAGMA wal_checkpoint(TRUNCATE);');
    const dbFile = getDbPath();
    if (!fs.existsSync(dbFile)) {
      throw new AppError(404, 'DB_FILE_NOT_FOUND', 'Berkas database tidak ditemukan.');
    }

    recordAudit(db, {
      orgId: req.user.organization_id,
      user: req.user,
      action: 'DATABASE_BACKUP_DOWNLOADED',
      entityType: 'SYSTEM',
      entityId: 'SQLITE_DB',
      requestId: req.requestId,
    });

    const stamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19);
    res.download(dbFile, `yaz-cargotrack-backup-${stamp}.db`);
  } catch (err) {
    next(err);
  }
});
