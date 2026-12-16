import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import cookieParser from 'cookie-parser';
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';

import { getDb, getStorageDir } from './db/database.js';
import { seedDatabase } from './db/seed.js';
import {
  requestIdMiddleware,
  structuredLoggerMiddleware,
  createRateLimiter,
  errorHandler,
  checkIdempotency,
} from './modules/shared/utils.js';
import { identityRouter } from './modules/identity/index.js';
import { masterDataRouter } from './modules/master-data/index.js';
import { procurementRouter } from './modules/procurement/index.js';
import { shipmentRouter } from './modules/shipment/index.js';
import { customsRouter } from './modules/customs/index.js';
import { documentRouter } from './modules/document/index.js';
import { receivingRouter } from './modules/receiving/index.js';
import { costRouter } from './modules/cost/index.js';
import { notificationRouter } from './modules/notification/index.js';
import { reportingRouter } from './modules/reporting/index.js';
import { auditRouter } from './modules/audit/index.js';
import { exceptionsRouter } from './modules/exceptions/index.js';
import { searchRouter } from './modules/search/index.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export function createApp() {
  getDb();
  seedDatabase(false);

  const app = express();

  app.use(
    helmet({
      contentSecurityPolicy: false,
      crossOriginResourcePolicy: { policy: 'cross-origin' },
    })
  );
  app.use(
    cors({
      origin: true,
      credentials: true,
    })
  );
  app.use(express.json({ limit: '5mb' }));
  app.use(cookieParser());
  app.use(requestIdMiddleware);
  app.use(structuredLoggerMiddleware);
  app.use(checkIdempotency);

  // Health & readiness probe
  app.get('/api/health', (_req, res) => {
    const db = getDb();
    const orgCount = db.prepare('SELECT COUNT(*) as c FROM organizations').get().c;
    const openExceptions = db.prepare("SELECT COUNT(*) as c FROM exceptions WHERE status != 'Selesai'").get().c;
    res.json({
      status: 'ok',
      service: 'yaz-cargotrack-modular-monolith',
      timestamp: new Date().toISOString(),
      database: orgCount > 0 ? 'connected' : 'empty',
      open_exceptions: openExceptions,
    });
  });

  // Uploaded files (GR evidence photos & uploaded docs)
  app.use('/uploads', express.static(getStorageDir()));

  // Versioned REST API (/api/v1)
  const v1 = express.Router();
  const loginLimiter = createRateLimiter({
    windowMs: 60_000,
    max: 15,
    code: 'AUTH_RATE_LIMITED',
    message: 'Terlalu banyak permintaan autentikasi. Tunggu 1 menit.',
  });
  v1.use('/auth/login', loginLimiter);
  v1.use('/auth', identityRouter);
  v1.use('/master', masterDataRouter);
  v1.use('/purchase-orders', procurementRouter);
  v1.use('/shipments', shipmentRouter);
  v1.use('/customs', customsRouter);
  v1.use('/documents', documentRouter);
  v1.use('/receipts', receivingRouter);
  v1.use('/costs', costRouter);
  v1.use('/notifications', notificationRouter);
  v1.use('/reporting', reportingRouter);
  v1.use('/audit', auditRouter);
  v1.use('/exceptions', exceptionsRouter);
  v1.use('/search', searchRouter);

  app.use('/api/v1', v1);

  // Serve built frontend if dist/ exists
  const frontendDist = path.resolve(__dirname, '../../frontend/dist');
  if (fs.existsSync(frontendDist)) {
    app.use(express.static(frontendDist));
    app.get('*', (req, res, next) => {
      if (req.path.startsWith('/api')) return next();
      res.sendFile(path.join(frontendDist, 'index.html'));
    });
  }

  app.use(errorHandler);
  return app;
}

const app = createApp();

const PORT = Number(process.env.PORT || 4000);
const isDirectRun = process.argv[1] && process.argv[1].endsWith('server.js');
if (isDirectRun && !process.env.VERCEL) {
  app.listen(PORT, () => {
    console.log(`YAZ CargoTrack Modular Monolith API listening on http://localhost:${PORT}`);
  });
}

export default app;
