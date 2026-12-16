import { DatabaseSync } from 'node:sqlite';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const IS_VERCEL = Boolean(process.env.VERCEL);
const DATA_DIR = IS_VERCEL ? '/tmp/yaz-cargotrack-data' : path.resolve(__dirname, '../../data');
const STORAGE_DIR = IS_VERCEL ? '/tmp/yaz-cargotrack-storage' : path.resolve(__dirname, '../../storage');

if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
if (!fs.existsSync(STORAGE_DIR)) fs.mkdirSync(STORAGE_DIR, { recursive: true });

const DB_PATH = process.env.DB_PATH || path.join(DATA_DIR, 'cargotrack.db');

let dbInstance = null;

export function getDbPath() {
  return DB_PATH;
}

export function getDb() {
  if (!dbInstance) {
    dbInstance = new DatabaseSync(DB_PATH);
    dbInstance.exec('PRAGMA foreign_keys = ON;');
    dbInstance.exec('PRAGMA journal_mode = WAL;');
    initSchema(dbInstance);
  }
  return dbInstance;
}

export function getStorageDir() {
  return STORAGE_DIR;
}

function addColumnIfMissing(db, table, colDef) {
  const colName = colDef.split(/\s+/)[0];
  const cols = db.prepare(`PRAGMA table_info(${table})`).all();
  if (!cols.some((c) => c.name === colName)) {
    db.exec(`ALTER TABLE ${table} ADD COLUMN ${colDef};`);
  }
}

export function initSchema(db) {
  db.exec(`
    CREATE TABLE IF NOT EXISTS organizations (
      id TEXT PRIMARY KEY,
      code TEXT NOT NULL UNIQUE,
      name TEXT NOT NULL,
      country_code TEXT NOT NULL DEFAULT 'ID',
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      organization_id TEXT NOT NULL REFERENCES organizations(id),
      email TEXT NOT NULL UNIQUE,
      password_hash TEXT NOT NULL,
      full_name TEXT NOT NULL,
      role TEXT NOT NULL CHECK(role IN ('ADMIN','PROCUREMENT','LOGISTICS','SUPPLIER','FORWARDER','CUSTOMS_BROKER','WAREHOUSE','FINANCE','MANAGEMENT')),
      department TEXT NOT NULL,
      is_active INTEGER NOT NULL DEFAULT 1,
      token_version INTEGER NOT NULL DEFAULT 1,
      last_login_at TEXT,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS partners (
      id TEXT PRIMARY KEY,
      organization_id TEXT NOT NULL REFERENCES organizations(id),
      name TEXT NOT NULL,
      partner_type TEXT NOT NULL CHECK(partner_type IN ('SUPPLIER','FORWARDER','BROKER','BUYER','CARRIER')),
      country_code TEXT NOT NULL,
      country_name TEXT NOT NULL,
      contact_email TEXT,
      is_active INTEGER NOT NULL DEFAULT 1,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS ports (
      id TEXT PRIMARY KEY,
      organization_id TEXT NOT NULL REFERENCES organizations(id),
      code TEXT NOT NULL UNIQUE,
      name TEXT NOT NULL,
      country TEXT NOT NULL,
      port_type TEXT NOT NULL DEFAULT 'SEA' CHECK(port_type IN ('SEA','AIR','LAND')),
      is_active INTEGER NOT NULL DEFAULT 1,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS warehouses (
      id TEXT PRIMARY KEY,
      organization_id TEXT NOT NULL REFERENCES organizations(id),
      code TEXT NOT NULL UNIQUE,
      name TEXT NOT NULL,
      city TEXT NOT NULL,
      capacity_docks INTEGER NOT NULL DEFAULT 6,
      is_active INTEGER NOT NULL DEFAULT 1,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS purchase_orders (
      id TEXT PRIMARY KEY,
      organization_id TEXT NOT NULL REFERENCES organizations(id),
      po_number TEXT NOT NULL UNIQUE,
      po_type TEXT NOT NULL CHECK(po_type IN ('Impor','Ekspor')),
      parent_po_id TEXT REFERENCES purchase_orders(id),
      supplier_id TEXT REFERENCES partners(id),
      supplier_name TEXT NOT NULL,
      origin_country TEXT NOT NULL,
      destination_country TEXT NOT NULL DEFAULT 'Indonesia',
      incoterm TEXT NOT NULL,
      currency TEXT NOT NULL DEFAULT 'USD',
      total_amount REAL NOT NULL DEFAULT 0,
      po_date TEXT NOT NULL,
      expected_ready_date TEXT,
      status TEXT NOT NULL DEFAULT 'Draft' CHECK(status IN ('Draft','Menunggu Persetujuan','PO Confirmed','Partial Shipped','Fully Shipped','Closed','Cancelled')),
      notes TEXT,
      cancel_reason TEXT,
      created_by TEXT REFERENCES users(id),
      approved_by TEXT REFERENCES users(id),
      version INTEGER NOT NULL DEFAULT 1,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS purchase_order_items (
      id TEXT PRIMARY KEY,
      po_id TEXT NOT NULL REFERENCES purchase_orders(id) ON DELETE CASCADE,
      sku TEXT NOT NULL,
      description TEXT NOT NULL,
      hs_code TEXT,
      qty_ordered REAL NOT NULL CHECK(qty_ordered > 0),
      qty_shipped REAL NOT NULL DEFAULT 0 CHECK(qty_shipped >= 0),
      qty_received REAL NOT NULL DEFAULT 0 CHECK(qty_received >= 0),
      unit TEXT NOT NULL DEFAULT 'Unit',
      unit_price REAL NOT NULL DEFAULT 0,
      weight_kg REAL DEFAULT 0,
      volume_cbm REAL DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS shipments (
      id TEXT PRIMARY KEY,
      organization_id TEXT NOT NULL REFERENCES organizations(id),
      shipment_number TEXT NOT NULL UNIQUE,
      shipment_type TEXT NOT NULL CHECK(shipment_type IN ('Impor','Ekspor')),
      mode TEXT NOT NULL CHECK(mode IN ('Laut','Udara','Darat')),
      status TEXT NOT NULL DEFAULT 'In Transit',
      current_stage INTEGER NOT NULL DEFAULT 1,
      po_id TEXT REFERENCES purchase_orders(id),
      po_number TEXT,
      supplier_name TEXT NOT NULL,
      origin_country TEXT NOT NULL,
      forwarder_name TEXT NOT NULL,
      broker_name TEXT NOT NULL,
      carrier_name TEXT,
      vessel_or_flight TEXT,
      bl_or_awb TEXT,
      container_number TEXT,
      containers_json TEXT,
      seal_number TEXT,
      origin_port_code TEXT NOT NULL,
      origin_port_name TEXT NOT NULL,
      transit_port_name TEXT,
      destination_port_code TEXT NOT NULL,
      destination_port_name TEXT NOT NULL,
      etd TEXT NOT NULL,
      eta_initial TEXT NOT NULL,
      eta_current TEXT NOT NULL,
      ata TEXT,
      estimated_port_exit TEXT,
      delay_days INTEGER NOT NULL DEFAULT 0,
      delay_reason TEXT,
      is_delayed INTEGER NOT NULL DEFAULT 0,
      is_priority INTEGER NOT NULL DEFAULT 0,
      priority_tag TEXT,
      cargo_summary TEXT,
      cancel_reason TEXT,
      close_reason TEXT,
      version INTEGER NOT NULL DEFAULT 1,
      created_by TEXT REFERENCES users(id),
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS shipment_items (
      id TEXT PRIMARY KEY,
      shipment_id TEXT NOT NULL REFERENCES shipments(id) ON DELETE CASCADE,
      po_id TEXT NOT NULL REFERENCES purchase_orders(id),
      po_item_id TEXT NOT NULL REFERENCES purchase_order_items(id),
      qty_allocated REAL NOT NULL CHECK(qty_allocated > 0)
    );

    CREATE TABLE IF NOT EXISTS milestones (
      id TEXT PRIMARY KEY,
      shipment_id TEXT NOT NULL REFERENCES shipments(id) ON DELETE CASCADE,
      stage_number INTEGER NOT NULL,
      code TEXT NOT NULL,
      title TEXT NOT NULL,
      status TEXT NOT NULL CHECK(status IN ('COMPLETED','IN_PROGRESS','PENDING','DELAYED')),
      planned_date TEXT,
      estimated_date TEXT,
      actual_date TEXT,
      location TEXT,
      notes TEXT,
      updated_by TEXT,
      updated_at TEXT NOT NULL DEFAULT (datetime('now')),
      UNIQUE(shipment_id, stage_number)
    );

    CREATE TABLE IF NOT EXISTS customs_declarations (
      id TEXT PRIMARY KEY,
      organization_id TEXT NOT NULL REFERENCES organizations(id),
      declaration_number TEXT NOT NULL UNIQUE,
      declaration_type TEXT NOT NULL CHECK(declaration_type IN ('PIB','PEB')),
      shipment_id TEXT REFERENCES shipments(id),
      shipment_number TEXT NOT NULL,
      container_number TEXT,
      customs_office TEXT NOT NULL DEFAULT 'KPU Bea Cukai Tanjung Priok',
      broker_name TEXT NOT NULL,
      channel TEXT NOT NULL CHECK(channel IN ('Hijau','Kuning','Merah')),
      customs_value_idr REAL NOT NULL DEFAULT 0,
      duty_tax_idr REAL NOT NULL DEFAULT 0,
      status TEXT NOT NULL CHECK(status IN ('Belum Diajukan','Diajukan','Dalam Pemeriksaan','Menunggu Pembayaran','Tertahan','Released')),
      hold_reason TEXT,
      duration_days REAL NOT NULL DEFAULT 0,
      submitted_at TEXT,
      released_at TEXT,
      version INTEGER NOT NULL DEFAULT 1,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS documents (
      id TEXT PRIMARY KEY,
      organization_id TEXT NOT NULL REFERENCES organizations(id),
      doc_type TEXT NOT NULL,
      doc_number TEXT,
      title TEXT NOT NULL,
      entity_type TEXT NOT NULL CHECK(entity_type IN ('PO','SHIPMENT','CUSTOMS','RECEIPT')),
      entity_id TEXT,
      declaration_id TEXT REFERENCES customs_declarations(id) ON DELETE SET NULL,
      shipment_id TEXT REFERENCES shipments(id) ON DELETE SET NULL,
      version_label TEXT NOT NULL DEFAULT 'v1.0',
      status TEXT NOT NULL CHECK(status IN ('Tersedia','Perlu Revisi','Belum Tersedia','Kedaluwarsa')),
      is_mandatory INTEGER NOT NULL DEFAULT 1,
      issue_date TEXT,
      expiry_date TEXT,
      file_name TEXT,
      file_path TEXT,
      mime_type TEXT,
      file_size INTEGER,
      sha256_hash TEXT,
      uploaded_by TEXT,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS document_versions (
      id TEXT PRIMARY KEY,
      document_id TEXT NOT NULL REFERENCES documents(id) ON DELETE CASCADE,
      version_label TEXT NOT NULL,
      doc_number TEXT,
      file_name TEXT,
      file_path TEXT,
      mime_type TEXT,
      file_size INTEGER,
      sha256_hash TEXT,
      uploaded_by TEXT,
      notes TEXT,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS goods_receipts (
      id TEXT PRIMARY KEY,
      organization_id TEXT NOT NULL REFERENCES organizations(id),
      gr_number TEXT NOT NULL UNIQUE,
      shipment_id TEXT REFERENCES shipments(id),
      shipment_number TEXT NOT NULL,
      po_number TEXT NOT NULL,
      warehouse_name TEXT NOT NULL,
      dock_slot TEXT,
      appointment_at TEXT,
      unit_label TEXT NOT NULL DEFAULT 'Koli',
      qty_expected REAL NOT NULL CHECK(qty_expected >= 0),
      qty_received REAL NOT NULL DEFAULT 0 CHECK(qty_received >= 0),
      qty_damaged REAL NOT NULL DEFAULT 0 CHECK(qty_damaged >= 0),
      discrepancy_status TEXT NOT NULL DEFAULT 'Menunggu Bongkar',
      discrepancy_note TEXT,
      putaway_location TEXT,
      stock_status TEXT NOT NULL DEFAULT 'Pending',
      photo_name TEXT,
      photo_path TEXT,
      received_by TEXT,
      received_at TEXT,
      version INTEGER NOT NULL DEFAULT 1,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS costs (
      id TEXT PRIMARY KEY,
      organization_id TEXT NOT NULL REFERENCES organizations(id),
      shipment_id TEXT REFERENCES shipments(id),
      shipment_number TEXT,
      category TEXT NOT NULL,
      vendor_name TEXT NOT NULL,
      currency TEXT NOT NULL DEFAULT 'IDR',
      exchange_rate REAL NOT NULL DEFAULT 1,
      estimated_amount REAL NOT NULL DEFAULT 0,
      actual_amount REAL NOT NULL DEFAULT 0,
      estimated_idr REAL NOT NULL DEFAULT 0,
      actual_idr REAL NOT NULL DEFAULT 0,
      doc_status TEXT NOT NULL DEFAULT 'Lengkap',
      payment_status TEXT NOT NULL DEFAULT 'Belum Dibayar',
      invoice_number TEXT,
      notes TEXT,
      created_by TEXT,
      approved_by TEXT,
      version INTEGER NOT NULL DEFAULT 1,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS exceptions (
      id TEXT PRIMARY KEY,
      organization_id TEXT NOT NULL REFERENCES organizations(id),
      exception_code TEXT NOT NULL UNIQUE,
      severity TEXT NOT NULL CHECK(severity IN ('Kritis','Tinggi','Sedang','Rendah')),
      exception_type TEXT NOT NULL,
      entity_type TEXT NOT NULL CHECK(entity_type IN ('PO','SHIPMENT','CUSTOMS','DOCUMENT','RECEIPT','COST')),
      entity_id TEXT NOT NULL,
      entity_ref TEXT NOT NULL,
      title TEXT NOT NULL,
      description TEXT,
      impact TEXT,
      recommended_action TEXT,
      status TEXT NOT NULL DEFAULT 'Terbuka' CHECK(status IN ('Terbuka','Dalam Penanganan','Dieskalasi','Selesai')),
      owner_name TEXT,
      owner_role TEXT,
      due_at TEXT,
      resolution_note TEXT,
      resolved_by TEXT,
      resolved_at TEXT,
      version INTEGER NOT NULL DEFAULT 1,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS exception_comments (
      id TEXT PRIMARY KEY,
      exception_id TEXT NOT NULL REFERENCES exceptions(id) ON DELETE CASCADE,
      author_name TEXT NOT NULL,
      author_role TEXT NOT NULL,
      comment TEXT NOT NULL,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS notifications (
      id TEXT PRIMARY KEY,
      organization_id TEXT NOT NULL REFERENCES organizations(id),
      title TEXT NOT NULL,
      message TEXT NOT NULL,
      severity TEXT NOT NULL DEFAULT 'HIGH' CHECK(severity IN ('CRITICAL','HIGH','MEDIUM','INFO')),
      category TEXT NOT NULL DEFAULT 'DELAY',
      entity_type TEXT,
      entity_id TEXT,
      is_read INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS audit_events (
      id TEXT PRIMARY KEY,
      organization_id TEXT NOT NULL REFERENCES organizations(id),
      occurred_at TEXT NOT NULL DEFAULT (datetime('now')),
      actor_name TEXT NOT NULL,
      actor_role TEXT NOT NULL,
      actor_id TEXT,
      action TEXT NOT NULL,
      entity_type TEXT NOT NULL,
      entity_id TEXT NOT NULL,
      before_json TEXT,
      after_json TEXT,
      reason TEXT,
      request_id TEXT
    );

    CREATE TABLE IF NOT EXISTS idempotency_keys (
      key TEXT PRIMARY KEY,
      method TEXT NOT NULL,
      path TEXT NOT NULL,
      response_status INTEGER NOT NULL,
      response_body TEXT NOT NULL,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE INDEX IF NOT EXISTS idx_po_org_status ON purchase_orders(organization_id, status);
    CREATE INDEX IF NOT EXISTS idx_shipments_org_status ON shipments(organization_id, status);
    CREATE INDEX IF NOT EXISTS idx_shipments_po ON shipments(po_id);
    CREATE INDEX IF NOT EXISTS idx_milestones_shipment ON milestones(shipment_id);
    CREATE INDEX IF NOT EXISTS idx_customs_status ON customs_declarations(status);
    CREATE INDEX IF NOT EXISTS idx_documents_decl ON documents(declaration_id);
    CREATE INDEX IF NOT EXISTS idx_documents_shipment ON documents(shipment_id);
    CREATE INDEX IF NOT EXISTS idx_exceptions_status ON exceptions(organization_id, status, severity);
    CREATE INDEX IF NOT EXISTS idx_audit_entity ON audit_events(entity_type, entity_id);
  `);

  // Safe additive migrations for existing DB files
  addColumnIfMissing(db, 'users', 'token_version INTEGER NOT NULL DEFAULT 1');
  addColumnIfMissing(db, 'users', 'last_login_at TEXT');
  addColumnIfMissing(db, 'purchase_orders', 'parent_po_id TEXT REFERENCES purchase_orders(id)');
  addColumnIfMissing(db, 'shipments', 'containers_json TEXT');
  addColumnIfMissing(db, 'shipments', 'transit_port_name TEXT');
  addColumnIfMissing(db, 'shipments', 'cancel_reason TEXT');
  addColumnIfMissing(db, 'shipments', 'close_reason TEXT');
  addColumnIfMissing(db, 'goods_receipts', 'dock_slot TEXT');
  addColumnIfMissing(db, 'goods_receipts', 'appointment_at TEXT');
  addColumnIfMissing(db, 'goods_receipts', 'putaway_location TEXT');
  addColumnIfMissing(db, 'goods_receipts', 'stock_status TEXT NOT NULL DEFAULT \'Pending\'');
  addColumnIfMissing(db, 'goods_receipts', 'version INTEGER NOT NULL DEFAULT 1');
  addColumnIfMissing(db, 'costs', 'version INTEGER NOT NULL DEFAULT 1');
}
