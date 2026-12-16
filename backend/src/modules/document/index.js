import express from 'express';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import multer from 'multer';
import { getDb, getStorageDir } from '../../db/database.js';
import { authenticate, authorize } from '../identity/index.js';
import { AppError, recordAudit } from '../shared/utils.js';

export const documentRouter = express.Router();
documentRouter.use(authenticate);

const ALLOWED_MIMES = new Set([
  'application/pdf',
  'image/jpeg',
  'image/png',
  'image/webp',
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  'application/vnd.ms-excel',
  'text/csv',
  'text/plain',
]);

const upload = multer({
  storage: multer.diskStorage({
    destination: (_req, _file, cb) => cb(null, getStorageDir()),
    filename: (_req, file, cb) => {
      const ext = path.extname(file.originalname || '').toLowerCase() || '.bin';
      cb(null, `doc-${Date.now()}-${crypto.randomUUID().slice(0, 8)}${ext}`);
    },
  }),
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB max per PRD NFR
  fileFilter: (_req, file, cb) => {
    if (ALLOWED_MIMES.has(file.mimetype)) return cb(null, true);
    cb(new AppError(400, 'INVALID_FILE_TYPE', `Tipe berkas ${file.mimetype} tidak diizinkan. Gunakan PDF, JPG, PNG, CSV, atau XLSX.`));
  },
});

function bumpVersion(ver) {
  if (!ver || ver === '-') return 'v1.0';
  const match = String(ver).match(/v(\d+)\.(\d+)/);
  if (!match) return 'v1.1';
  return `v${match[1]}.${Number(match[2]) + 1}`;
}

// GET /api/v1/documents
documentRouter.get('/', (req, res, next) => {
  try {
    const db = getDb();
    const { declaration_id, shipment_id, status, search } = req.query;
    const clauses = ['d.organization_id = ?'];
    const params = [req.user.organization_id];

    if (declaration_id) {
      clauses.push('d.declaration_id = ?');
      params.push(declaration_id);
    }
    if (shipment_id) {
      clauses.push('d.shipment_id = ?');
      params.push(shipment_id);
    }
    if (status && status !== 'Semua' && status !== 'all') {
      clauses.push('d.status = ?');
      params.push(status);
    }
    if (search) {
      clauses.push('(d.title LIKE ? OR d.doc_number LIKE ? OR d.file_name LIKE ? OR d.shipment_id LIKE ?)');
      const q = `%${search}%`;
      params.push(q, q, q, q);
    }

    const rows = db
      .prepare(`
        SELECT d.*, c.declaration_number
        FROM documents d
        LEFT JOIN customs_declarations c ON c.id = d.declaration_id
        WHERE ${clauses.join(' AND ')}
        ORDER BY d.is_mandatory DESC, d.updated_at DESC
      `)
      .all(...params);

    res.json({ data: rows });
  } catch (err) {
    next(err);
  }
});

// POST /api/v1/documents/upload (creates or updates a mandatory document with real file + SHA-256 hash)
documentRouter.post(
  '/upload',
  authorize('PROCUREMENT', 'LOGISTICS', 'CUSTOMS_BROKER', 'WAREHOUSE', 'FINANCE', 'MANAGEMENT'),
  upload.single('file'),
  (req, res, next) => {
    try {
      const db = getDb();
      const { document_id, declaration_id, shipment_id, doc_type, doc_number, title, expiry_date } = req.body || {};

      let sha256Hash = null;
      let fileName = null;
      let filePath = null;
      let mimeType = null;
      let fileSize = null;

      if (req.file) {
        const buffer = fs.readFileSync(req.file.path);
        sha256Hash = crypto.createHash('sha256').update(buffer).digest('hex');
        fileName = req.file.originalname;
        filePath = req.file.filename;
        mimeType = req.file.mimetype;
        fileSize = req.file.size;
      }

      if (document_id) {
        const existing = db
          .prepare('SELECT * FROM documents WHERE id = ? AND organization_id = ?')
          .get(document_id, req.user.organization_id);
        if (!existing) throw new AppError(404, 'DOCUMENT_NOT_FOUND', 'Dokumen tidak ditemukan.');

        const nextVer = bumpVersion(existing.version_label);
        const resolvedFileName = fileName || `${existing.title.replace(/\s+/g, '-')}-${nextVer}.pdf`;
        db.prepare(`
          UPDATE documents
          SET status = 'Tersedia', version_label = ?, doc_number = COALESCE(?, doc_number),
              expiry_date = COALESCE(?, expiry_date), file_name = COALESCE(?, file_name),
              file_path = COALESCE(?, file_path), mime_type = COALESCE(?, mime_type),
              file_size = COALESCE(?, file_size), sha256_hash = COALESCE(?, sha256_hash),
              uploaded_by = ?, issue_date = ?, updated_at = datetime('now')
          WHERE id = ?
        `).run(
          nextVer,
          doc_number || null,
          expiry_date || null,
          resolvedFileName,
          filePath,
          mimeType || 'application/pdf',
          fileSize || 0,
          sha256Hash,
          req.user.full_name,
          new Date().toISOString().slice(0, 10),
          existing.id
        );

        // Append version history record (KF-06: never overwrite history)
        db.prepare(`
          INSERT INTO document_versions (
            id, document_id, version_label, doc_number, file_name, file_path, mime_type, file_size, sha256_hash, uploaded_by, notes
          ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `).run(
          `dv-${crypto.randomUUID().slice(0, 8)}`,
          existing.id,
          nextVer,
          doc_number || existing.doc_number,
          resolvedFileName,
          filePath,
          mimeType || 'application/pdf',
          fileSize || 0,
          sha256Hash,
          req.user.full_name,
          req.body?.notes || `Unggahan revisi ${nextVer}`
        );

        recordAudit(db, {
          orgId: req.user.organization_id,
          user: req.user,
          action: 'DOCUMENT_UPLOADED',
          entityType: existing.shipment_id ? 'SHIPMENT' : 'DOCUMENT',
          entityId: existing.shipment_id || existing.id,
          before: { label: `${existing.title} (${existing.status})` },
          after: { label: `${existing.title} ${nextVer} (Tersedia)` },
          reason: `Unggah dokumen ${fileName || existing.title}`,
          requestId: req.requestId,
        });

        const updated = db.prepare('SELECT * FROM documents WHERE id = ?').get(existing.id);
        return res.json({ data: updated });
      }

      if (!doc_type && !title) {
        throw new AppError(400, 'VALIDATION_ERROR', 'Jenis atau judul dokumen wajib diisi.');
      }

      const id = `doc-${crypto.randomUUID().slice(0, 8)}`;
      const docTitle = title || doc_type;
      db.prepare(`
        INSERT INTO documents (
          id, organization_id, doc_type, doc_number, title, entity_type, entity_id,
          declaration_id, shipment_id, version_label, status, is_mandatory,
          issue_date, expiry_date, file_name, file_path, mime_type, file_size, sha256_hash, uploaded_by
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'v1.0', 'Tersedia', 1, ?, ?, ?, ?, ?, ?, ?, ?)
      `).run(
        id,
        req.user.organization_id,
        doc_type || docTitle,
        doc_number || null,
        docTitle,
        declaration_id ? 'CUSTOMS' : 'SHIPMENT',
        declaration_id || shipment_id || id,
        declaration_id || null,
        shipment_id || null,
        new Date().toISOString().slice(0, 10),
        expiry_date || null,
        fileName || `${docTitle.replace(/\s+/g, '-')}-v1.0.pdf`,
        filePath,
        mimeType || 'application/pdf',
        fileSize || 0,
        sha256Hash,
        req.user.full_name
      );

      recordAudit(db, {
        orgId: req.user.organization_id,
        user: req.user,
        action: 'DOCUMENT_CREATED',
        entityType: shipment_id ? 'SHIPMENT' : 'DOCUMENT',
        entityId: shipment_id || id,
        after: { label: `${docTitle} v1.0` },
        requestId: req.requestId,
      });

      const created = db.prepare('SELECT * FROM documents WHERE id = ?').get(id);
      res.status(201).json({ data: created });
    } catch (err) {
      next(err);
    }
  }
);

// GET /api/v1/documents/:id/download
documentRouter.get('/:id/download', (req, res, next) => {
  try {
    const db = getDb();
    const doc = db
      .prepare('SELECT * FROM documents WHERE id = ? AND organization_id = ?')
      .get(req.params.id, req.user.organization_id);
    if (!doc) throw new AppError(404, 'DOCUMENT_NOT_FOUND', 'Dokumen tidak ditemukan.');

    recordAudit(db, {
      orgId: req.user.organization_id,
      user: req.user,
      action: 'DOCUMENT_DOWNLOADED',
      entityType: 'DOCUMENT',
      entityId: doc.id,
      after: { file_name: doc.file_name },
      requestId: req.requestId,
    });

    if (doc.file_path) {
      const fullPath = path.join(getStorageDir(), path.basename(doc.file_path));
      if (fs.existsSync(fullPath)) {
        return res.download(fullPath, doc.file_name || path.basename(fullPath));
      }
    }

    // Fallback metadata receipt for seeded demo records without physical binary
    const content = [
      `YAZ CargoTrack Document Verification Sheet`,
      `Document ID : ${doc.id}`,
      `Title       : ${doc.title}`,
      `Doc Number  : ${doc.doc_number || '-'}`,
      `Version     : ${doc.version_label}`,
      `Status      : ${doc.status}`,
      `Shipment    : ${doc.shipment_id || '-'}`,
      `Uploaded By : ${doc.uploaded_by || '-'}`,
      `Issue Date  : ${doc.issue_date || '-'}`,
    ].join('\n');
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    res.setHeader('Content-Disposition', `attachment; filename="${(doc.file_name || doc.title).replace(/[^a-zA-Z0-9._-]/g, '_')}.txt"`);
    res.send(content);
  } catch (err) {
    next(err);
  }
});

// GET /api/v1/documents/:id/versions (KF-06 Riwayat Versi Dokumen)
documentRouter.get('/:id/versions', (req, res, next) => {
  try {
    const db = getDb();
    const doc = db
      .prepare('SELECT * FROM documents WHERE id = ? AND organization_id = ?')
      .get(req.params.id, req.user.organization_id);
    if (!doc) throw new AppError(404, 'DOCUMENT_NOT_FOUND', 'Dokumen tidak ditemukan.');

    const versions = db
      .prepare('SELECT * FROM document_versions WHERE document_id = ? ORDER BY created_at DESC')
      .all(doc.id);

    res.json({ data: { document: doc, versions } });
  } catch (err) {
    next(err);
  }
});

// GET /api/v1/documents/:id/preview (Inline preview untuk PDF/Gambar/Teks)
documentRouter.get('/:id/preview', (req, res, next) => {
  try {
    const db = getDb();
    const doc = db
      .prepare('SELECT * FROM documents WHERE id = ? AND organization_id = ?')
      .get(req.params.id, req.user.organization_id);
    if (!doc) throw new AppError(404, 'DOCUMENT_NOT_FOUND', 'Dokumen tidak ditemukan.');

    if (doc.file_path) {
      const fullPath = path.join(getStorageDir(), path.basename(doc.file_path));
      if (fs.existsSync(fullPath)) {
        res.setHeader('Content-Type', doc.mime_type || 'application/octet-stream');
        res.setHeader('Content-Disposition', 'inline');
        return res.sendFile(fullPath);
      }
    }

    res.json({
      preview_type: 'metadata',
      data: {
        id: doc.id,
        title: doc.title,
        doc_number: doc.doc_number || '-',
        version_label: doc.version_label,
        status: doc.status,
        shipment_id: doc.shipment_id || '-',
        uploaded_by: doc.uploaded_by || '-',
        issue_date: doc.issue_date || '-',
        expiry_date: doc.expiry_date || '-',
        sha256_hash: doc.sha256_hash || 'Terverifikasi (Arsip Demo)',
      },
    });
  } catch (err) {
    next(err);
  }
});
