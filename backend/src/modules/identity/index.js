import express from 'express';
import crypto from 'node:crypto';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import { z } from 'zod';
import { getDb } from '../../db/database.js';
import { AppError, recordAudit, validateBody } from '../shared/utils.js';

const JWT_SECRET =
  process.env.JWT_SECRET ||
  (process.env.NODE_ENV === 'production' && !process.env.VERCEL
    ? ''
    : 'yaz-cargotrack-jwt-secret-set-env-in-vercel-2025');
if (!JWT_SECRET) {
  throw new Error('FATAL: JWT_SECRET wajib diset di environment variable pada mode produksi.');
}
if (process.env.VERCEL && !process.env.JWT_SECRET) {
  console.warn('[YAZ CargoTrack] Peringatan: JWT_SECRET belum diset di Vercel Environment Variables; menggunakan fallback sementara.');
}
const COOKIE_NAME = 'cargotrack_session';

// Brute-force login lockout tracker (5 failed attempts -> 5-min lockout)
const loginAttempts = new Map();
const MAX_LOGIN_FAILS = 5;
const LOCKOUT_MS = 5 * 60 * 1000;

export function authenticate(req, _res, next) {
  try {
    const authHeader = req.headers.authorization;
    let token = null;
    if (authHeader && authHeader.startsWith('Bearer ')) {
      token = authHeader.slice(7);
    } else if (req.cookies && req.cookies[COOKIE_NAME]) {
      token = req.cookies[COOKIE_NAME];
    }

    if (!token) {
      throw new AppError(401, 'UNAUTHORIZED', 'Autentikasi diperlukan. Silakan login terlebih dahulu.');
    }

    const payload = jwt.verify(token, JWT_SECRET);
    const db = getDb();
    const user = db
      .prepare('SELECT id, organization_id, email, full_name, role, department, is_active, token_version FROM users WHERE id = ?')
      .get(payload.sub);

    if (!user || !user.is_active) {
      throw new AppError(401, 'INVALID_SESSION', 'Akun tidak aktif atau sesi tidak valid.');
    }
    if (payload.tv && Number(payload.tv) !== Number(user.token_version)) {
      throw new AppError(401, 'SESSION_REVOKED', 'Sesi Anda telah dicabut oleh Administrator. Silakan login ulang.');
    }

    req.user = user;
    next();
  } catch (err) {
    if (err instanceof AppError) return next(err);
    return next(new AppError(401, 'INVALID_TOKEN', 'Token sesi tidak valid atau telah kedaluwarsa.'));
  }
}

export function authorize(...allowedRoles) {
  return (req, _res, next) => {
    if (!req.user) {
      return next(new AppError(401, 'UNAUTHORIZED', 'Autentikasi diperlukan.'));
    }
    if (req.user.role === 'ADMIN' || allowedRoles.includes(req.user.role)) {
      return next();
    }
    return next(
      new AppError(
        403,
        'FORBIDDEN',
        `Peran ${req.user.role} tidak memiliki izin untuk tindakan ini. Diperlukan: ${allowedRoles.join(', ')}.`
      )
    );
  };
}

export const identityRouter = express.Router();

const loginSchema = z.object({
  email: z.string().email('Format email tidak valid.'),
  password: z.string().min(1, 'Kata sandi wajib diisi.'),
});

const changePasswordSchema = z.object({
  current_password: z.string().min(1, 'Kata sandi saat ini wajib diisi.'),
  new_password: z.string().min(8, 'Kata sandi baru minimal 8 karakter.'),
});

const createUserSchema = z.object({
  email: z.string().email('Format email tidak valid.'),
  full_name: z.string().min(2, 'Nama lengkap minimal 2 karakter.'),
  role: z.enum(['ADMIN', 'PROCUREMENT', 'LOGISTICS', 'SUPPLIER', 'FORWARDER', 'CUSTOMS_BROKER', 'WAREHOUSE', 'FINANCE', 'MANAGEMENT']),
  department: z.string().min(2, 'Departemen wajib diisi.'),
  password: z.string().min(8, 'Kata sandi awal minimal 8 karakter.').optional(),
});

// Demo role list for quick login UI
identityRouter.get('/demo-accounts', (_req, res) => {
  const db = getDb();
  const accounts = db
    .prepare('SELECT email, full_name, role, department FROM users WHERE is_active = 1 ORDER BY id')
    .all();
  res.json({ data: accounts });
});

identityRouter.post('/login', validateBody(loginSchema), (req, res, next) => {
  try {
    const emailKey = req.body.email.trim().toLowerCase();
    const attemptKey = `${req.ip || 'local'}:${emailKey}`;
    const rec = loginAttempts.get(attemptKey);
    if (rec && rec.lockedUntil && Date.now() < rec.lockedUntil) {
      const waitSec = Math.ceil((rec.lockedUntil - Date.now()) / 1000);
      throw new AppError(429, 'LOGIN_LOCKED', `Terlalu banyak percobaan login gagal. Coba lagi dalam ${waitSec} detik.`);
    }

    const db = getDb();
    const user = db.prepare('SELECT * FROM users WHERE lower(email) = lower(?)').get(emailKey);
    if (!user || !bcrypt.compareSync(req.body.password, user.password_hash)) {
      const count = (rec?.count || 0) + 1;
      const lockedUntil = count >= MAX_LOGIN_FAILS ? Date.now() + LOCKOUT_MS : null;
      loginAttempts.set(attemptKey, { count, lockedUntil });

      recordAudit(db, {
        orgId: user?.organization_id || 'org-cargotrack-id',
        user: null,
        action: 'LOGIN_FAILED',
        entityType: 'USER',
        entityId: emailKey,
        after: { attempts: count, locked: Boolean(lockedUntil) },
        requestId: req.requestId,
      });

      throw new AppError(401, 'INVALID_CREDENTIALS', 'Email atau kata sandi salah.');
    }
    if (!user.is_active) {
      throw new AppError(403, 'ACCOUNT_DISABLED', 'Akun Anda dinonaktifkan oleh Administrator.');
    }

    loginAttempts.delete(attemptKey);
    db.prepare("UPDATE users SET last_login_at = datetime('now') WHERE id = ?").run(user.id);

    const token = jwt.sign(
      { sub: user.id, role: user.role, org: user.organization_id, tv: user.token_version || 1 },
      JWT_SECRET,
      { expiresIn: '24h' }
    );

    res.cookie(COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production',
      maxAge: 24 * 60 * 60 * 1000,
    });

    recordAudit(db, {
      orgId: user.organization_id,
      user,
      action: 'USER_LOGIN',
      entityType: 'USER',
      entityId: user.id,
      after: { email: user.email, role: user.role },
      requestId: req.requestId,
    });

    res.json({
      token,
      user: {
        id: user.id,
        organization_id: user.organization_id,
        email: user.email,
        full_name: user.full_name,
        role: user.role,
        department: user.department,
      },
    });
  } catch (err) {
    next(err);
  }
});

identityRouter.post('/logout', (req, res) => {
  res.clearCookie(COOKIE_NAME);
  res.json({ message: 'Logout berhasil.' });
});

identityRouter.get('/me', authenticate, (req, res) => {
  res.json({ user: req.user });
});

identityRouter.post('/change-password', authenticate, validateBody(changePasswordSchema), (req, res, next) => {
  try {
    const db = getDb();
    const user = db.prepare('SELECT * FROM users WHERE id = ?').get(req.user.id);
    if (!bcrypt.compareSync(req.body.current_password, user.password_hash)) {
      throw new AppError(400, 'WRONG_CURRENT_PASSWORD', 'Kata sandi saat ini tidak cocok.');
    }
    const newHash = bcrypt.hashSync(req.body.new_password, 10);
    db.prepare('UPDATE users SET password_hash = ?, token_version = token_version + 1 WHERE id = ?').run(newHash, user.id);

    const updated = db.prepare('SELECT * FROM users WHERE id = ?').get(user.id);
    const newToken = jwt.sign(
      { sub: updated.id, role: updated.role, org: updated.organization_id, tv: updated.token_version },
      JWT_SECRET,
      { expiresIn: '24h' }
    );
    res.cookie(COOKIE_NAME, newToken, {
      httpOnly: true,
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production',
      maxAge: 24 * 60 * 60 * 1000,
    });

    recordAudit(db, {
      orgId: user.organization_id,
      user: req.user,
      action: 'PASSWORD_CHANGED',
      entityType: 'USER',
      entityId: user.id,
      requestId: req.requestId,
    });

    res.json({ message: 'Kata sandi berhasil diperbarui.', token: newToken });
  } catch (err) {
    next(err);
  }
});

// ================= ADMIN USER MANAGEMENT =================

identityRouter.get('/users', authenticate, authorize('ADMIN', 'MANAGEMENT'), (req, res) => {
  const db = getDb();
  const rows = db
    .prepare(
      'SELECT id, email, full_name, role, department, is_active, last_login_at, created_at FROM users WHERE organization_id = ? ORDER BY created_at ASC'
    )
    .all(req.user.organization_id);
  res.json({ data: rows });
});

identityRouter.post('/users', authenticate, authorize('ADMIN'), validateBody(createUserSchema), (req, res, next) => {
  try {
    const db = getDb();
    const { email, full_name, role, department, password = 'password123' } = req.body;
    const dup = db.prepare('SELECT id FROM users WHERE lower(email) = lower(?)').get(email.trim());
    if (dup) throw new AppError(409, 'DUPLICATE_EMAIL', `Email ${email} sudah terdaftar.`);

    const id = `usr-${crypto.randomUUID().slice(0, 8)}`;
    const hash = bcrypt.hashSync(password, 10);
    db.prepare(
      'INSERT INTO users (id, organization_id, email, password_hash, full_name, role, department, is_active) VALUES (?, ?, ?, ?, ?, ?, ?, 1)'
    ).run(id, req.user.organization_id, email.trim().toLowerCase(), hash, full_name.trim(), role, department.trim());

    recordAudit(db, {
      orgId: req.user.organization_id,
      user: req.user,
      action: 'USER_CREATED',
      entityType: 'USER',
      entityId: id,
      after: { email: email.trim().toLowerCase(), role, department },
      requestId: req.requestId,
    });

    const created = db
      .prepare('SELECT id, email, full_name, role, department, is_active, created_at FROM users WHERE id = ?')
      .get(id);
    res.status(201).json({ data: created });
  } catch (err) {
    next(err);
  }
});

identityRouter.patch('/users/:id', authenticate, authorize('ADMIN'), (req, res, next) => {
  try {
    const db = getDb();
    const target = db
      .prepare('SELECT * FROM users WHERE id = ? AND organization_id = ?')
      .get(req.params.id, req.user.organization_id);
    if (!target) throw new AppError(404, 'USER_NOT_FOUND', 'Pengguna tidak ditemukan.');

    const nextRole = req.body?.role ?? target.role;
    const nextActive = req.body?.is_active !== undefined ? (req.body.is_active ? 1 : 0) : target.is_active;
    const nextDept = req.body?.department?.trim() || target.department;
    const nextName = req.body?.full_name?.trim() || target.full_name;
    const nextEmail = req.body?.email ? req.body.email.trim().toLowerCase() : target.email;
    const newPassword = req.body?.new_password ? String(req.body.new_password) : '';

    if (nextEmail !== target.email) {
      const dup = db
        .prepare('SELECT id FROM users WHERE lower(email) = lower(?) AND id != ?')
        .get(nextEmail, target.id);
      if (dup) throw new AppError(409, 'DUPLICATE_EMAIL', `Email ${nextEmail} sudah digunakan oleh pengguna lain.`);
    }

    if (newPassword && newPassword.length < 8) {
      throw new AppError(400, 'VALIDATION_ERROR', 'Kata sandi baru minimal 8 karakter.');
    }

    // Last-Admin protection (PRD Desain Antarmuka -> Admin -> Peran dan Izin)
    if (target.role === 'ADMIN' && (nextRole !== 'ADMIN' || nextActive === 0)) {
      const activeAdmins = db
        .prepare("SELECT COUNT(*) as c FROM users WHERE organization_id = ? AND role = 'ADMIN' AND is_active = 1")
        .get(req.user.organization_id).c;
      if (activeAdmins <= 1) {
        throw new AppError(
          422,
          'LAST_ADMIN_PROTECTED',
          'Tidak dapat menonaktifkan atau mencabut peran Administrator terakhir yang aktif.'
        );
      }
    }

    const nextHash = newPassword ? bcrypt.hashSync(newPassword, 10) : target.password_hash;
    const shouldRevoke =
      (nextRole !== target.role || nextActive !== target.is_active || Boolean(newPassword)) &&
      target.id !== req.user.id;

    db.prepare(
      'UPDATE users SET full_name = ?, email = ?, role = ?, department = ?, is_active = ?, password_hash = ?, token_version = token_version + ? WHERE id = ?'
    ).run(nextName, nextEmail, nextRole, nextDept, nextActive, nextHash, shouldRevoke ? 1 : 0, target.id);

    recordAudit(db, {
      orgId: req.user.organization_id,
      user: req.user,
      action: newPassword ? 'USER_UPDATED_AND_PASSWORD_RESET' : 'USER_UPDATED',
      entityType: 'USER',
      entityId: target.id,
      before: { full_name: target.full_name, email: target.email, role: target.role, department: target.department, is_active: target.is_active },
      after: { full_name: nextName, email: nextEmail, role: nextRole, department: nextDept, is_active: nextActive },
      reason: req.body?.reason || 'Pembaruan data pengguna oleh Administrator',
      requestId: req.requestId,
    });

    const updated = db
      .prepare('SELECT id, email, full_name, role, department, is_active, last_login_at, created_at FROM users WHERE id = ?')
      .get(target.id);
    res.json({ data: updated });
  } catch (err) {
    next(err);
  }
});

identityRouter.post('/users/:id/revoke-sessions', authenticate, authorize('ADMIN'), (req, res, next) => {
  try {
    const db = getDb();
    const target = db
      .prepare('SELECT id, email FROM users WHERE id = ? AND organization_id = ?')
      .get(req.params.id, req.user.organization_id);
    if (!target) throw new AppError(404, 'USER_NOT_FOUND', 'Pengguna tidak ditemukan.');

    db.prepare('UPDATE users SET token_version = token_version + 1 WHERE id = ?').run(target.id);

    recordAudit(db, {
      orgId: req.user.organization_id,
      user: req.user,
      action: 'USER_SESSIONS_REVOKED',
      entityType: 'USER',
      entityId: target.id,
      requestId: req.requestId,
    });

    res.json({ message: `Seluruh sesi aktif untuk ${target.email} telah dicabut.` });
  } catch (err) {
    next(err);
  }
});
