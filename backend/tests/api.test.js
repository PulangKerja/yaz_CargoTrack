import test from 'node:test';
import assert from 'node:assert/strict';
import { createApp } from '../src/server.js';
import { seedDatabase } from '../src/db/seed.js';

process.env.NODE_ENV = 'test';

let server;
let baseUrl;
let adminToken;
let procToken;

test.before(async () => {
  const app = createApp();
  seedDatabase(true);
  await new Promise((resolve) => {
    server = app.listen(0, () => {
      const addr = server.address();
      baseUrl = `http://127.0.0.1:${addr.port}`;
      resolve();
    });
  });

  const adminRes = await fetch(`${baseUrl}/api/v1/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: 'admin@cargotrack.id', password: 'password123' }),
  });
  adminToken = (await adminRes.json()).token;

  const procRes = await fetch(`${baseUrl}/api/v1/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: 'procurement@cargotrack.id', password: 'password123' }),
  });
  procToken = (await procRes.json()).token;
});

test.after(async () => {
  seedDatabase(true);
  if (server) await new Promise((r) => server.close(r));
});

test('GET /api/health returns connected status and open_exceptions count', async () => {
  const res = await fetch(`${baseUrl}/api/health`);
  assert.equal(res.status, 200);
  const body = await res.json();
  assert.equal(body.status, 'ok');
  assert.equal(body.service, 'yaz-cargotrack-modular-monolith');
  assert.ok(body.open_exceptions >= 4);
});

test('Unauthenticated access returns 401', async () => {
  const res = await fetch(`${baseUrl}/api/v1/shipments`);
  assert.equal(res.status, 401);
});

test('PO creation, SoD enforcement, Split PO qty conservation, and Optimistic Locking (409)', async () => {
  const poNum = `PO-TEST-${Date.now()}`;
  const createRes = await fetch(`${baseUrl}/api/v1/purchase-orders`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${procToken}` },
    body: JSON.stringify({
      po_number: poNum,
      po_type: 'Impor',
      supplier_name: 'Shenzhen TechParts Ltd',
      origin_country: 'Tiongkok',
      incoterm: 'FOB Shenzhen',
      currency: 'USD',
      items: [{ sku: 'TST-1', description: 'Test Part', qty_ordered: 100, unit: 'Unit', unit_price: 20 }],
    }),
  });
  assert.equal(createRes.status, 201);
  const created = (await createRes.json()).data;

  // SoD check: creator cannot approve own PO
  const sodRes = await fetch(`${baseUrl}/api/v1/purchase-orders/${created.id}/approve`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${procToken}` },
    body: JSON.stringify({ reason: 'Self approve' }),
  });
  assert.equal(sodRes.status, 403);

  // Admin approves
  const appRes = await fetch(`${baseUrl}/api/v1/purchase-orders/${created.id}/approve`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${adminToken}` },
    body: JSON.stringify({ reason: 'Approved by Admin' }),
  });
  assert.equal(appRes.status, 200);
  const approved = (await appRes.json()).data;

  // Optimistic Locking check: stale version=1 must return 409 VERSION_CONFLICT
  const conflictRes = await fetch(`${baseUrl}/api/v1/purchase-orders/${created.id}/revise`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${adminToken}` },
    body: JSON.stringify({ version: 1, incoterm: 'CIF Jakarta', reason: 'Stale test' }),
  });
  assert.equal(conflictRes.status, 409);
  assert.equal((await conflictRes.json()).error.code, 'VERSION_CONFLICT');

  // Split PO: 40 out of 100 -> parent becomes 60, child becomes 40
  const splitRes = await fetch(`${baseUrl}/api/v1/purchase-orders/${created.id}/split`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${adminToken}` },
    body: JSON.stringify({ split_qty: 40, reason: 'Kirim bertahap 2 jadwal' }),
  });
  assert.equal(splitRes.status, 201);
  const splitData = (await splitRes.json()).data;
  assert.equal(splitData.parent_po.total_amount, 60 * 20);
  assert.equal(splitData.child_po.total_amount, 40 * 20);
  assert.equal(splitData.child_po.parent_po_id, approved.id);
});

test('Exception Queue resolution requires resolution_note (422) and succeeds when provided', async () => {
  const listRes = await fetch(`${baseUrl}/api/v1/exceptions`, {
    headers: { Authorization: `Bearer ${adminToken}` },
  });
  assert.equal(listRes.status, 200);
  const list = (await listRes.json()).data;
  assert.ok(list.length >= 4);

  const target = list[0];
  const badResolve = await fetch(`${baseUrl}/api/v1/exceptions/${target.id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${adminToken}` },
    body: JSON.stringify({ status: 'Selesai', version: target.version }),
  });
  assert.equal(badResolve.status, 422);

  const okResolve = await fetch(`${baseUrl}/api/v1/exceptions/${target.id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${adminToken}` },
    body: JSON.stringify({ status: 'Selesai', resolution_note: 'Dokumen lengkap dan SPPB terbit', version: target.version }),
  });
  assert.equal(okResolve.status, 200);
});

test('Admin Last-Admin protection blocks deactivating last active ADMIN', async () => {
  const res = await fetch(`${baseUrl}/api/v1/auth/users/usr-admin`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${adminToken}` },
    body: JSON.stringify({ is_active: false }),
  });
  assert.equal(res.status, 422);
  assert.equal((await res.json()).error.code, 'LAST_ADMIN_PROTECTED');
});

test('Warehouse Putaway enforces QC release note for damaged goods (KF-13 & KF-16)', async () => {
  const badPutaway = await fetch(`${baseUrl}/api/v1/receipts/gr-4/putaway`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${adminToken}` },
    body: JSON.stringify({ putaway_location: 'RAK-A01', stock_status: 'Available' }),
  });
  assert.equal(badPutaway.status, 422);
  assert.equal((await badPutaway.json()).error.code, 'QC_RELEASE_REQUIRED');

  const okPutaway = await fetch(`${baseUrl}/api/v1/receipts/gr-4/putaway`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${adminToken}` },
    body: JSON.stringify({ putaway_location: 'KARANTINA-QC-05', stock_status: 'Quarantine' }),
  });
  assert.equal(okPutaway.status, 200);
});

test('Global Search, Document Versions/Preview, Audit Export, and Admin DB Backup work', async () => {
  const searchRes = await fetch(`${baseUrl}/api/v1/search?q=SHP-2025`, {
    headers: { Authorization: `Bearer ${adminToken}` },
  });
  assert.equal(searchRes.status, 200);
  assert.ok((await searchRes.json()).data.length >= 1);

  const verRes = await fetch(`${baseUrl}/api/v1/documents/doc-1/versions`, {
    headers: { Authorization: `Bearer ${adminToken}` },
  });
  assert.equal(verRes.status, 200);
  assert.ok((await verRes.json()).data.versions.length >= 2);

  const prevRes = await fetch(`${baseUrl}/api/v1/documents/doc-1/preview`, {
    headers: { Authorization: `Bearer ${adminToken}` },
  });
  assert.equal(prevRes.status, 200);

  const auditCsv = await fetch(`${baseUrl}/api/v1/audit/export/csv`, {
    headers: { Authorization: `Bearer ${adminToken}` },
  });
  assert.equal(auditCsv.status, 200);

  const backupRes = await fetch(`${baseUrl}/api/v1/master/backup/database`, {
    headers: { Authorization: `Bearer ${adminToken}` },
  });
  assert.equal(backupRes.status, 200);
});
