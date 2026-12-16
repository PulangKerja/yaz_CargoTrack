import express from 'express';
import { getDb } from '../../db/database.js';
import { authenticate } from '../identity/index.js';

export const notificationRouter = express.Router();
notificationRouter.use(authenticate);

notificationRouter.get('/', (req, res) => {
  const db = getDb();
  const rows = db
    .prepare('SELECT * FROM notifications WHERE organization_id = ? ORDER BY is_read ASC, created_at DESC LIMIT 30')
    .all(req.user.organization_id);
  const unread = rows.filter((n) => !n.is_read).length;
  res.json({ data: rows, unread_count: unread });
});

notificationRouter.patch('/:id/read', (req, res) => {
  const db = getDb();
  db.prepare('UPDATE notifications SET is_read = 1 WHERE id = ? AND organization_id = ?').run(
    req.params.id,
    req.user.organization_id
  );
  res.json({ ok: true });
});

notificationRouter.post('/read-all', (req, res) => {
  const db = getDb();
  db.prepare('UPDATE notifications SET is_read = 1 WHERE organization_id = ?').run(req.user.organization_id);
  res.json({ ok: true });
});
