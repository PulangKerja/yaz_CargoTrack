import crypto from 'node:crypto';
import bcrypt from 'bcryptjs';
import { getDb } from './database.js';

export function seedDatabase(forceReset = false) {
  const db = getDb();

  const existingOrg = db.prepare('SELECT id FROM organizations LIMIT 1').get();
  if (existingOrg && !forceReset) {
    return { seeded: false, message: 'Database already contains data.' };
  }

  if (forceReset) {
    db.exec(`
      DELETE FROM exception_comments;
      DELETE FROM exceptions;
      DELETE FROM document_versions;
      DELETE FROM audit_events;
      DELETE FROM notifications;
      DELETE FROM costs;
      DELETE FROM goods_receipts;
      DELETE FROM documents;
      DELETE FROM customs_declarations;
      DELETE FROM milestones;
      DELETE FROM shipment_items;
      DELETE FROM shipments;
      DELETE FROM purchase_order_items;
      DELETE FROM purchase_orders;
      DELETE FROM warehouses;
      DELETE FROM ports;
      DELETE FROM partners;
      DELETE FROM users;
      DELETE FROM organizations;
    `);
  }

  const orgId = 'org-cargotrack-id';
  db.prepare(`INSERT INTO organizations (id, code, name, country_code) VALUES (?, ?, ?, ?)`).run(
    orgId,
    'CT-ID-01',
    'PT CargoTrack Nusantara Logistik',
    'ID'
  );

  // Users across RBAC roles (password: password123)
  const hash = bcrypt.hashSync('password123', 10);
  const users = [
    ['usr-admin', 'admin@cargotrack.id', 'Budi Santoso', 'ADMIN', 'Operations & IT Admin'],
    ['usr-log', 'logistics@cargotrack.id', 'Dimas Pratama', 'LOGISTICS', 'Logistics & Export-Import'],
    ['usr-proc', 'procurement@cargotrack.id', 'Siti Rahmawati', 'PROCUREMENT', 'Global Procurement'],
    ['usr-cust', 'customs@cargotrack.id', 'Rina Kusuma', 'CUSTOMS_BROKER', 'PT Bea Cukai Nusantara (PPJK)'],
    ['usr-wh', 'warehouse@cargotrack.id', 'Agus Wijaya', 'WAREHOUSE', 'Gudang Utama Cikarang'],
    ['usr-fin', 'finance@cargotrack.id', 'Dewi Anggraini', 'FINANCE', 'Finance & Trade Compliance'],
    ['usr-mgmt', 'manager@cargotrack.id', 'Hendra Gunawan', 'MANAGEMENT', 'Supply Chain Director'],
  ];

  const insertUser = db.prepare(
    `INSERT INTO users (id, organization_id, email, password_hash, full_name, role, department) VALUES (?, ?, ?, ?, ?, ?, ?)`
  );
  for (const [id, email, fullName, role, dept] of users) {
    insertUser.run(id, orgId, email, hash, fullName, role, dept);
  }

  // Partners (Suppliers, Forwarders, Brokers)
  const partners = [
    ['prt-sz', 'Shenzhen TechParts Ltd', 'SUPPLIER', 'CN', 'Tiongkok', 'export@sztechparts.cn'],
    ['prt-osaka', 'Osaka Precision Co.', 'SUPPLIER', 'JP', 'Jepang', 'sales@osakaprecision.jp'],
    ['prt-hamburg', 'Hamburg Industrial GmbH', 'SUPPLIER', 'DE', 'Jerman', 'orders@hamburg-ind.de'],
    ['prt-agro', 'PT Nusantara Agro', 'SUPPLIER', 'ID', 'Indonesia', 'export@nusantaraagro.co.id'],
    ['prt-seoul', 'Seoul BioMed Corp', 'SUPPLIER', 'KR', 'Korea Selatan', 'trade@seoulbiomed.kr'],
    ['prt-tekstil', 'PT Nusantara Tekstil', 'SUPPLIER', 'ID', 'Indonesia', 'ops@nusantaratekstil.co.id'],
    ['prt-maersk', 'Maersk Logistics Indonesia', 'FORWARDER', 'ID', 'Indonesia', 'id.ops@maersk.com'],
    ['prt-dhl', 'DHL Global Forwarding', 'FORWARDER', 'ID', 'Indonesia', 'air.id@dhl.com'],
    ['prt-samudera', 'PT Samudera Logistik Nusantara', 'FORWARDER', 'ID', 'Indonesia', 'cs@samudera.id'],
    ['prt-mitra-ppjk', 'PT Mitra Kepabeanan', 'BROKER', 'ID', 'Indonesia', 'clearance@mitrakepabeanan.id'],
    ['prt-bcn', 'PT Bea Cukai Nusantara', 'BROKER', 'ID', 'Indonesia', 'ppjk@bcnusantara.id'],
    ['prt-nuslog', 'PT Nusantara Logistik', 'BROKER', 'ID', 'Indonesia', 'customs@nusantaralogistik.id'],
  ];
  const insertPartner = db.prepare(
    `INSERT INTO partners (id, organization_id, name, partner_type, country_code, country_name, contact_email) VALUES (?, ?, ?, ?, ?, ?, ?)`
  );
  for (const p of partners) {
    insertPartner.run(p[0], orgId, p[1], p[2], p[3], p[4], p[5]);
  }

  // Ports (UN/LOCODE)
  const ports = [
    ['port-idtpp', 'IDTPP', 'Tanjung Priok (IDTPP)', 'Indonesia', 'SEA'],
    ['port-idsub', 'IDSUB', 'Tanjung Perak, Surabaya (IDSUB)', 'Indonesia', 'SEA'],
    ['port-idcgk', 'IDCGK', 'Soekarno-Hatta (IDCGK)', 'Indonesia', 'AIR'],
    ['port-cnsha', 'CNSHA', 'Shanghai (CNSHA)', 'Tiongkok', 'SEA'],
    ['port-cnytn', 'CNYTN', 'Port of Yantian (CNYTN)', 'Tiongkok', 'SEA'],
    ['port-cnszx', 'CNSZX', 'Shenzhen (CNSZX)', 'Tiongkok', 'SEA'],
    ['port-sgsin', 'SGSIN', 'Singapore (SGSIN)', 'Singapura', 'SEA'],
    ['port-jpyok', 'JPYOK', 'Yokohama (JPYOK)', 'Jepang', 'SEA'],
    ['port-kricn', 'KRICN', 'Incheon (KRICN)', 'Korea Selatan', 'AIR'],
    ['port-defra', 'DEFRA', 'Frankfurt (DEFRA)', 'Jerman', 'AIR'],
    ['port-nlrtm', 'NLRTM', 'Rotterdam (NLRTM)', 'Belanda', 'SEA'],
  ];
  const insertPort = db.prepare(
    `INSERT OR IGNORE INTO ports (id, organization_id, code, name, country, port_type) VALUES (?, ?, ?, ?, ?, ?)`
  );
  for (const pt of ports) {
    insertPort.run(pt[0], orgId, pt[1], pt[2], pt[3], pt[4]);
  }

  // Warehouses
  const warehouses = [
    ['wh-ckr', 'WH-CKR-01', 'Gudang Utama Cikarang', 'Bekasi / Cikarang', 8],
    ['wh-sby', 'WH-SBY-01', 'Gudang Tanjung Perak, SBY', 'Surabaya', 6],
    ['wh-mrd', 'WH-MRD-01', 'Gudang Marunda, JKT', 'Jakarta Utara', 6],
    ['wh-kbn', 'WH-KBN-01', 'Gudang KBN Cakung', 'Jakarta Timur', 4],
  ];
  const insertWh = db.prepare(
    `INSERT OR IGNORE INTO warehouses (id, organization_id, code, name, city, capacity_docks) VALUES (?, ?, ?, ?, ?, ?)`
  );
  for (const wh of warehouses) {
    insertWh.run(wh[0], orgId, wh[1], wh[2], wh[3], wh[4]);
  }

  // Purchase Orders
  const pos = [
    {
      id: 'po-2025-0319',
      po_number: 'PO-2025-0319',
      po_type: 'Impor',
      supplier_id: 'prt-sz',
      supplier_name: 'Shenzhen TechParts Ltd',
      origin_country: 'Tiongkok',
      destination_country: 'Indonesia',
      incoterm: 'FOB Shenzhen',
      currency: 'USD',
      total_amount: 145000,
      po_date: '2025-02-20',
      expected_ready_date: '2025-02-28',
      status: 'Partial Shipped',
      created_by: 'usr-proc',
      approved_by: 'usr-mgmt',
      items: [
        ['poi-1', 'EL-PCB-400', 'Komponen Elektronik Presisi & PCB Industri', '8542.31.00', 1000, 800, 0, 'Unit', 145, 4200, 28.5],
      ],
    },
    {
      id: 'po-imp-44210',
      po_number: 'PO-IMP-44210',
      po_type: 'Impor',
      supplier_id: 'prt-sz',
      supplier_name: 'Shenzhen TechParts Ltd',
      origin_country: 'Tiongkok',
      destination_country: 'Indonesia',
      incoterm: 'CIF Tanjung Priok',
      currency: 'USD',
      total_amount: 218500,
      po_date: '2025-05-02',
      expected_ready_date: '2025-05-10',
      status: 'Fully Shipped',
      created_by: 'usr-proc',
      approved_by: 'usr-mgmt',
      items: [
        ['poi-2', 'MOD-SENS-90', 'Sensor Otomasi Industri Grade-A', '9031.80.90', 1500, 1500, 0, 'Unit', 145.67, 5600, 34.0],
      ],
    },
    {
      id: 'po-imp-44198',
      po_number: 'PO-IMP-44198',
      po_type: 'Impor',
      supplier_id: 'prt-osaka',
      supplier_name: 'Osaka Precision Co.',
      origin_country: 'Jepang',
      destination_country: 'Indonesia',
      incoterm: 'FOB Yokohama',
      currency: 'JPY',
      total_amount: 18500000,
      po_date: '2025-04-22',
      expected_ready_date: '2025-05-01',
      status: 'Fully Shipped',
      created_by: 'usr-proc',
      approved_by: 'usr-mgmt',
      items: [
        ['poi-3', 'CNC-SPDL-22', 'Spindle CNC Presisi Tinggi', '8466.93.90', 500, 500, 485, 'Palet', 37000, 8900, 24.0],
      ],
    },
    {
      id: 'po-exp-11092',
      po_number: 'PO-EXP-11092',
      po_type: 'Ekspor',
      supplier_id: 'prt-tekstil',
      supplier_name: 'PT Nusantara Tekstil',
      origin_country: 'Indonesia',
      destination_country: 'Jerman',
      incoterm: 'CIP Frankfurt',
      currency: 'EUR',
      total_amount: 92400,
      po_date: '2025-05-04',
      expected_ready_date: '2025-05-12',
      status: 'Closed',
      created_by: 'usr-proc',
      approved_by: 'usr-mgmt',
      items: [
        ['poi-4', 'TXT-ORG-88', 'Kain Tenun Organik Premium Ekspor', '5208.32.00', 1200, 1200, 1200, 'Koli', 77, 3200, 18.2],
      ],
    },
    {
      id: 'po-imp-44165',
      po_number: 'PO-IMP-44165',
      po_type: 'Impor',
      supplier_id: 'prt-seoul',
      supplier_name: 'Seoul BioMed Corp',
      origin_country: 'Korea Selatan',
      destination_country: 'Indonesia',
      incoterm: 'DDP Soekarno-Hatta',
      currency: 'USD',
      total_amount: 164000,
      po_date: '2025-05-06',
      expected_ready_date: '2025-05-14',
      status: 'Fully Shipped',
      created_by: 'usr-proc',
      approved_by: 'usr-mgmt',
      items: [
        ['poi-5', 'BIO-API-12', 'Bahan Baku Farmasi Cold-Chain (2-8C)', '3004.90.99', 320, 320, 318, 'Drum', 512.5, 2100, 11.5],
      ],
    },
    {
      id: 'po-exp-11074',
      po_number: 'PO-EXP-11074',
      po_type: 'Ekspor',
      supplier_id: 'prt-agro',
      supplier_name: 'PT Nusantara Agro',
      origin_country: 'Indonesia',
      destination_country: 'Belanda',
      incoterm: 'FOB Surabaya',
      currency: 'USD',
      total_amount: 78500,
      po_date: '2025-04-20',
      expected_ready_date: '2025-04-28',
      status: 'PO Confirmed',
      created_by: 'usr-proc',
      approved_by: 'usr-mgmt',
      items: [
        ['poi-6', 'AGR-CCF-01', 'Biji Kopi Arabika & Kakao Olahan', '0901.11.10', 850, 400, 0, 'Karton', 92.35, 14500, 42.0],
      ],
    },
    {
      id: 'po-2025-0891',
      po_number: 'PO-2025-0891',
      po_type: 'Impor',
      supplier_id: 'prt-hamburg',
      supplier_name: 'Hamburg Industrial GmbH',
      origin_country: 'Jerman',
      destination_country: 'Indonesia',
      incoterm: 'EXW Hamburg',
      currency: 'EUR',
      total_amount: 128000,
      po_date: '2025-05-14',
      expected_ready_date: '2025-05-26',
      status: 'Menunggu Persetujuan',
      created_by: 'usr-proc',
      approved_by: null,
      items: [
        ['poi-7', 'HYD-PMP-77', 'Pompa Hidrolik Tekanan Tinggi', '8413.50.30', 250, 0, 0, 'Unit', 512, 6200, 22.0],
      ],
    },
    {
      id: 'po-2025-0905',
      po_number: 'PO-2025-0905',
      po_type: 'Impor',
      supplier_id: 'prt-osaka',
      supplier_name: 'Osaka Precision Co.',
      origin_country: 'Jepang',
      destination_country: 'Indonesia',
      incoterm: 'FOB Osaka',
      currency: 'USD',
      total_amount: 64200,
      po_date: '2025-05-16',
      expected_ready_date: '2025-06-02',
      status: 'Draft',
      created_by: 'usr-proc',
      approved_by: null,
      items: [
        ['poi-8', 'BRG-TI-55', 'Bearing Titanium Industri Otomotif', '8482.10.00', 600, 0, 0, 'Unit', 107, 1800, 6.5],
      ],
    },
  ];

  const insertPo = db.prepare(`
    INSERT INTO purchase_orders (
      id, organization_id, po_number, po_type, supplier_id, supplier_name, origin_country,
      destination_country, incoterm, currency, total_amount, po_date, expected_ready_date,
      status, created_by, approved_by
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  const insertPoItem = db.prepare(`
    INSERT INTO purchase_order_items (
      id, po_id, sku, description, hs_code, qty_ordered, qty_shipped, qty_received, unit, unit_price, weight_kg, volume_cbm
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  for (const po of pos) {
    insertPo.run(
      po.id,
      orgId,
      po.po_number,
      po.po_type,
      po.supplier_id,
      po.supplier_name,
      po.origin_country,
      po.destination_country,
      po.incoterm,
      po.currency,
      po.total_amount,
      po.po_date,
      po.expected_ready_date,
      po.status,
      po.created_by,
      po.approved_by
    );
    for (const it of po.items) {
      insertPoItem.run(it[0], po.id, it[1], it[2], it[3], it[4], it[5], it[6], it[7], it[8], it[9], it[10]);
    }
  }

  // Shipments matching all Stitch screens
  const shipments = [
    {
      id: 'SHP-2025-0842',
      shipment_number: 'SHP-2025-0842',
      shipment_type: 'Impor',
      mode: 'Laut',
      status: 'Customs In Progress',
      current_stage: 6,
      po_id: 'po-2025-0319',
      po_number: 'PO-2025-0319',
      supplier_name: 'Shenzhen TechParts Ltd',
      origin_country: 'Tiongkok',
      forwarder_name: 'Maersk Logistics Indonesia',
      broker_name: 'PT Bea Cukai Nusantara',
      carrier_name: 'Maersk Line',
      vessel_or_flight: 'MV Maersk Sentosa / V.402E',
      bl_or_awb: 'BL: MAEU84920144',
      container_number: 'MSKU-849201-4 (40ft HC)',
      seal_number: 'SL-992014',
      origin_port_code: 'CNYTN',
      origin_port_name: 'Port of Yantian (CNYTN)',
      destination_port_code: 'IDTPP',
      destination_port_name: 'Tanjung Priok (IDTPP)',
      etd: '2025-03-05',
      eta_initial: '2025-03-18',
      eta_current: '2025-03-21',
      ata: '2025-03-17',
      estimated_port_exit: '2025-03-22',
      delay_days: 3,
      delay_reason: 'Antrean sandar & pemeriksaan jalur merah',
      is_delayed: 1,
      is_priority: 1,
      priority_tag: 'SPPB Proses',
      cargo_summary: 'Elektronik Presisi & PCB Industri',
    },
    {
      id: 'SHP-2025-0891',
      shipment_number: 'SHP-2025-0891',
      shipment_type: 'Impor',
      mode: 'Laut',
      status: 'In Transit',
      current_stage: 4,
      po_id: 'po-imp-44210',
      po_number: 'PO-IMP-44210',
      supplier_name: 'Shenzhen TechParts Ltd',
      origin_country: 'Tiongkok',
      forwarder_name: 'Maersk Logistics Indonesia',
      broker_name: 'PT Mitra Kepabeanan',
      carrier_name: 'COSCO Shipping',
      vessel_or_flight: 'MV COSCO Harmony / V.118S',
      bl_or_awb: 'BL: COSU63491820',
      container_number: 'MSCU4829104 (40\' HC)',
      seal_number: 'SL-482910',
      origin_port_code: 'CNSZX',
      origin_port_name: 'Shenzhen (CN)',
      destination_port_code: 'IDTPP',
      destination_port_name: 'Tanjung Priok (ID)',
      etd: '2025-05-12',
      eta_initial: '2025-05-24',
      eta_current: '2025-05-24',
      ata: null,
      estimated_port_exit: '2025-05-26',
      delay_days: 0,
      delay_reason: null,
      is_delayed: 0,
      is_priority: 0,
      priority_tag: null,
      cargo_summary: 'Sensor Otomasi Industri Grade-A',
    },
    {
      id: 'SHP-2025-0884',
      shipment_number: 'SHP-2025-0884',
      shipment_type: 'Impor',
      mode: 'Laut',
      status: 'Tertahan',
      current_stage: 6,
      po_id: 'po-imp-44198',
      po_number: 'PO-IMP-44198',
      supplier_name: 'Osaka Precision Co.',
      origin_country: 'Jepang',
      forwarder_name: 'PT Samudera Logistik Nusantara',
      broker_name: 'PT Nusantara Logistik',
      carrier_name: 'ONE Line',
      vessel_or_flight: 'MV ONE Apus / V.092W',
      bl_or_awb: 'BL: ONEYTYO99214',
      container_number: 'NYKU3910482 (20\' GP)',
      seal_number: 'SL-391048',
      origin_port_code: 'JPYOK',
      origin_port_name: 'Yokohama (JP)',
      destination_port_code: 'IDTPP',
      destination_port_name: 'Tanjung Priok (ID)',
      etd: '2025-05-05',
      eta_initial: '2025-05-18',
      eta_current: '2025-05-21',
      ata: '2025-05-19',
      estimated_port_exit: '2025-05-24',
      delay_days: 3,
      delay_reason: 'Pemeriksaan Jalur Merah (SPJM Bea Cukai)',
      is_delayed: 1,
      is_priority: 0,
      priority_tag: 'Jalur Merah',
      cargo_summary: 'Spindle CNC Presisi Tinggi',
    },
    {
      id: 'SHP-2025-0879',
      shipment_number: 'SHP-2025-0879',
      shipment_type: 'Ekspor',
      mode: 'Udara',
      status: 'Goods Received',
      current_stage: 8,
      po_id: 'po-exp-11092',
      po_number: 'PO-EXP-11092',
      supplier_name: 'PT Nusantara Tekstil',
      origin_country: 'Indonesia',
      forwarder_name: 'DHL Global Forwarding',
      broker_name: 'PT Mitra Kepabeanan',
      carrier_name: 'Garuda Indonesia Cargo',
      vessel_or_flight: 'GA-890 / Air Freight',
      bl_or_awb: 'AWB: 126-88492011',
      container_number: 'ULD: AKE49102GA',
      seal_number: 'SL-884920',
      origin_port_code: 'IDCGK',
      origin_port_name: 'CGK (ID)',
      destination_port_code: 'DEFRA',
      destination_port_name: 'Frankfurt (DE)',
      etd: '2025-05-15',
      eta_initial: '2025-05-17',
      eta_current: '2025-05-17',
      ata: '2025-05-17',
      estimated_port_exit: '2025-05-18',
      delay_days: 0,
      delay_reason: null,
      is_delayed: 0,
      is_priority: 0,
      priority_tag: null,
      cargo_summary: 'Kain Tenun Organik Ekspor',
    },
    {
      id: 'SHP-2025-0872',
      shipment_number: 'SHP-2025-0872',
      shipment_type: 'Impor',
      mode: 'Udara',
      status: 'Customs Cleared',
      current_stage: 7,
      po_id: 'po-imp-44165',
      po_number: 'PO-IMP-44165',
      supplier_name: 'Seoul BioMed Corp',
      origin_country: 'Korea Selatan',
      forwarder_name: 'DHL Global Forwarding',
      broker_name: 'PT Mitra Kepabeanan',
      carrier_name: 'Korean Air Cargo',
      vessel_or_flight: 'KE-627 / Reefer Air',
      bl_or_awb: 'AWB: 180-49201844',
      container_number: 'Reefer Air Container',
      seal_number: 'SL-492018',
      origin_port_code: 'KRICN',
      origin_port_name: 'Incheon (KR)',
      destination_port_code: 'IDCGK',
      destination_port_name: 'CGK (ID)',
      etd: '2025-05-16',
      eta_initial: '2025-05-18',
      eta_current: '2025-05-18',
      ata: '2025-05-18',
      estimated_port_exit: '2025-05-19',
      delay_days: 0,
      delay_reason: null,
      is_delayed: 0,
      is_priority: 1,
      priority_tag: 'Cold Chain',
      cargo_summary: 'Bahan Baku Farmasi (2-8°C)',
    },
    {
      id: 'SHP-2025-0868',
      shipment_number: 'SHP-2025-0868',
      shipment_type: 'Ekspor',
      mode: 'Laut',
      status: 'In Transit',
      current_stage: 4,
      po_id: 'po-exp-11074',
      po_number: 'PO-EXP-11074',
      supplier_name: 'PT Nusantara Agro',
      origin_country: 'Indonesia',
      forwarder_name: 'Maersk Logistics Indonesia',
      broker_name: 'PT Mitra Kepabeanan',
      carrier_name: 'Maersk Line',
      vessel_or_flight: 'MV Maersk Eindhoven / V.501W',
      bl_or_awb: 'BL: MAEU92018472',
      container_number: 'MRKU4019283 (40\' RF)',
      seal_number: 'SL-920184',
      origin_port_code: 'IDSUB',
      origin_port_name: 'Surabaya (ID)',
      destination_port_code: 'NLRTM',
      destination_port_name: 'Rotterdam (NL)',
      etd: '2025-05-01',
      eta_initial: '2025-05-31',
      eta_current: '2025-06-02',
      ata: null,
      estimated_port_exit: '2025-06-04',
      delay_days: 2,
      delay_reason: 'Antrean transshipment di Singapura',
      is_delayed: 1,
      is_priority: 0,
      priority_tag: null,
      cargo_summary: 'Kopi Arabika & Kakao Olahan',
    },
    {
      id: 'SHP-2025-1042',
      shipment_number: 'SHP-2025-1042',
      shipment_type: 'Impor',
      mode: 'Laut',
      status: 'Out for Delivery',
      current_stage: 7,
      po_id: 'po-2025-0319',
      po_number: 'PO-2025-0319',
      supplier_name: 'Shenzhen TechParts Ltd',
      origin_country: 'Tiongkok',
      forwarder_name: 'Maersk Logistics Indonesia',
      broker_name: 'PT Mitra Kepabeanan',
      carrier_name: 'MSC',
      vessel_or_flight: 'MV MSC Aurora / V.312E',
      bl_or_awb: 'BL: MEDU77312091',
      container_number: '2x 40ft HC',
      seal_number: 'SL-773120',
      origin_port_code: 'CNSHA',
      origin_port_name: 'Shanghai (CNSHA)',
      destination_port_code: 'IDJKT',
      destination_port_name: 'Jakarta (IDJKT)',
      etd: '2025-05-04',
      eta_initial: '2025-05-18',
      eta_current: '2025-05-18',
      ata: '2025-05-18',
      estimated_port_exit: '2025-05-19',
      delay_days: 0,
      delay_reason: null,
      is_delayed: 0,
      is_priority: 1,
      priority_tag: 'SPPB Siap',
      cargo_summary: 'Elektronik Presisi',
    },
    {
      id: 'SHP-2025-1049',
      shipment_number: 'SHP-2025-1049',
      shipment_type: 'Impor',
      mode: 'Udara',
      status: 'Arrived',
      current_stage: 5,
      po_id: 'po-imp-44165',
      po_number: 'PO-IMP-44165',
      supplier_name: 'Seoul BioMed Corp',
      origin_country: 'Korea Selatan',
      forwarder_name: 'DHL Global Forwarding',
      broker_name: 'PT Mitra Kepabeanan',
      carrier_name: 'Singapore Airlines Cargo',
      vessel_or_flight: 'SQ-952 / Air Cargo',
      bl_or_awb: 'AWB: 618-99201411',
      container_number: 'AWB: 618-99201411',
      seal_number: 'SL-618992',
      origin_port_code: 'SGSIN',
      origin_port_name: 'Singapura (SIN)',
      destination_port_code: 'IDCGK',
      destination_port_name: 'Soekarno-Hatta (CGK)',
      etd: '2025-05-17',
      eta_initial: '2025-05-19',
      eta_current: '2025-05-19',
      ata: '2025-05-19',
      estimated_port_exit: '2025-05-20',
      delay_days: 0,
      delay_reason: null,
      is_delayed: 0,
      is_priority: 1,
      priority_tag: 'Cold Chain',
      cargo_summary: 'Bahan Baku Farmasi',
    },
  ];

  const insertShipment = db.prepare(`
    INSERT INTO shipments (
      id, organization_id, shipment_number, shipment_type, mode, status, current_stage,
      po_id, po_number, supplier_name, origin_country, forwarder_name, broker_name,
      carrier_name, vessel_or_flight, bl_or_awb, container_number, seal_number,
      origin_port_code, origin_port_name, destination_port_code, destination_port_name,
      etd, eta_initial, eta_current, ata, estimated_port_exit, delay_days, delay_reason,
      is_delayed, is_priority, priority_tag, cargo_summary, created_by
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  const stageTemplates = [
    [1, 'PO_CREATED', 'PO Dibuat'],
    [2, 'GOODS_READY', 'Barang Siap'],
    [3, 'BOOKING_CONFIRMED', 'Booking Dikonfirmasi'],
    [4, 'DEPARTED_ORIGIN', 'Berangkat dari Asal'],
    [5, 'ARRIVED_DESTINATION', 'Tiba di Tujuan'],
    [6, 'CUSTOMS_CLEARANCE', 'Customs Clearance'],
    [7, 'PORT_RELEASED', 'Keluar Pelabuhan'],
    [8, 'WAREHOUSE_ARRIVED', 'Tiba di Gudang'],
    [9, 'CLOSED', 'Ditutup'],
  ];

  const insertMilestone = db.prepare(`
    INSERT INTO milestones (
      id, shipment_id, stage_number, code, title, status, planned_date, estimated_date, actual_date, location, notes, updated_by
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  for (const s of shipments) {
    insertShipment.run(
      s.id, orgId, s.shipment_number, s.shipment_type, s.mode, s.status, s.current_stage,
      s.po_id, s.po_number, s.supplier_name, s.origin_country, s.forwarder_name, s.broker_name,
      s.carrier_name, s.vessel_or_flight, s.bl_or_awb, s.container_number, s.seal_number,
      s.origin_port_code, s.origin_port_name, s.destination_port_code, s.destination_port_name,
      s.etd, s.eta_initial, s.eta_current, s.ata, s.estimated_port_exit, s.delay_days, s.delay_reason,
      s.is_delayed, s.is_priority, s.priority_tag, s.cargo_summary, 'usr-log'
    );

    // Seed 9 milestones per shipment
    for (const [num, code, title] of stageTemplates) {
      let mStatus = 'PENDING';
      let actual = null;
      let notes = null;
      const baseDay = s.id === 'SHP-2025-0842' ? new Date('2025-02-20') : new Date(s.etd);
      const planned = new Date(baseDay.getTime() + (num - 1) * 4 * 86400000).toISOString().slice(0, 10);

      if (num < s.current_stage) {
        mStatus = 'COMPLETED';
        actual = planned;
      } else if (num === s.current_stage) {
        mStatus = 'IN_PROGRESS';
        if (s.id === 'SHP-2025-0842' && num === 6) {
          notes = 'Dokumen PIB telah diajukan. Menunggu hasil pemeriksaan fisik jalur merah.';
        } else if (s.delay_reason) {
          notes = s.delay_reason;
        }
      }

      if (s.id === 'SHP-2025-0842') {
        const customDates = {
          1: ['2025-02-20', '2025-02-20'],
          2: ['2025-02-28', '2025-02-27'],
          3: ['2025-03-02', '2025-03-02'],
          4: ['2025-03-05', '2025-03-06'],
          5: ['2025-03-15', '2025-03-17'],
          6: ['2025-03-17', null],
          7: ['2025-03-22', null],
          8: ['2025-03-23', null],
          9: ['2025-03-25', null],
        };
        insertMilestone.run(
          `${s.id}-m-${num}`,
          s.id,
          num,
          code,
          title,
          mStatus,
          customDates[num][0],
          num === 6 ? '2025-03-20' : customDates[num][0],
          customDates[num][1],
          num <= 4 ? s.origin_port_name : s.destination_port_name,
          notes,
          num <= 5 ? 'Sistem Otomatis (AIS)' : 'Rina Kusuma (PPJK)'
        );
      } else {
        insertMilestone.run(
          `${s.id}-m-${num}`,
          s.id,
          num,
          code,
          title,
          mStatus,
          planned,
          planned,
          actual,
          num <= 4 ? s.origin_port_name : s.destination_port_name,
          notes,
          'Dimas Pratama (Ops)'
        );
      }
    }
  }

  // Customs Declarations (PIB & PEB)
  const declarations = [
    ['decl-1', 'PIB-2025-084912', 'PIB', 'SHP-2025-0842', 'SHP-2025-0842', 'MSKU-849201-4', 'KPU Bea Cukai Tanjung Priok', 'PT Mitra Kepabeanan', 'Kuning', 1420000000, 142000000, 'Dalam Pemeriksaan', null, 1.5, '2025-05-17T08:00:00Z', null],
    ['decl-2', 'PIB-2025-084890', 'PIB', 'SHP-2025-0884', 'SHP-2025-0884', 'NYKU3910482', 'KPU Bea Cukai Tanjung Priok', 'PT Nusantara Logistik', 'Merah', 2850000000, 310500000, 'Tertahan', 'SPJM pemeriksaan fisik & kelengkapan COO/Izin Impor', 3.2, '2025-05-15T10:30:00Z', null],
    ['decl-3', 'PEB-2025-041205', 'PEB', 'SHP-2025-0879', 'SHP-2025-0879', 'AKE49102GA', 'KPPBC Soekarno-Hatta', 'PT Samudra Ekspor', 'Hijau', 980000000, 0, 'Released', null, 0.8, '2025-05-14T09:00:00Z', '2025-05-15T04:12:00Z'],
    ['decl-4', 'PIB-2025-084955', 'PIB', 'SHP-2025-0891', 'SHP-2025-0891', 'MSCU4829104', 'KPU Bea Cukai Tanjung Priok', 'PT Mitra Kepabeanan', 'Hijau', 640000000, 64000000, 'Diajukan', null, 0.4, '2025-05-18T11:00:00Z', null],
    ['decl-5', 'PIB-2025-084712', 'PIB', 'SHP-2025-0872', 'SHP-2025-0872', 'Reefer Air Container', 'KPPBC Soekarno-Hatta', 'PT Mitra Kepabeanan', 'Hijau', 1150000000, 115000000, 'Released', null, 1.1, '2025-05-16T07:00:00Z', '2025-05-17T09:30:00Z'],
  ];

  const insertDecl = db.prepare(`
    INSERT INTO customs_declarations (
      id, organization_id, declaration_number, declaration_type, shipment_id, shipment_number,
      container_number, customs_office, broker_name, channel, customs_value_idr, duty_tax_idr,
      status, hold_reason, duration_days, submitted_at, released_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  for (const d of declarations) {
    insertDecl.run(d[0], orgId, d[1], d[2], d[3], d[4], d[5], d[6], d[7], d[8], d[9], d[10], d[11], d[12], d[13], d[14], d[15]);
  }

  // Mandatory Document Matrix for declarations
  const docs = [
    // For decl-2 (PIB-2025-084890 - default active in Stitch!)
    ['doc-1', 'Commercial Invoice', 'INV-JP-2025-884', 'Commercial Invoice', 'CUSTOMS', 'decl-2', 'decl-2', 'SHP-2025-0884', 'v2.1', 'Tersedia', 1, '2025-05-01', null, 'INV-JP-2025-884.pdf', 'Siti Rahmawati'],
    ['doc-2', 'Packing List', 'PL-JP-2025-884', 'Packing List', 'CUSTOMS', 'decl-2', 'decl-2', 'SHP-2025-0884', 'v1.4', 'Tersedia', 1, '2025-05-01', null, 'PL-JP-2025-884.pdf', 'Siti Rahmawati'],
    ['doc-3', 'Bill of Lading', 'ONEYTYO99214', 'Bill of Lading', 'CUSTOMS', 'decl-2', 'decl-2', 'SHP-2025-0884', 'v1.0', 'Perlu Revisi', 1, '2025-05-05', null, 'BL-ONEYTYO99214-v1.pdf', 'Dimas Pratama'],
    ['doc-4', 'Certificate of Origin', null, 'Certificate of Origin', 'CUSTOMS', 'decl-2', 'decl-2', 'SHP-2025-0884', '-', 'Belum Tersedia', 1, null, null, null, null],
    ['doc-5', 'Izin Impor', 'PI-2024-0991', 'Izin Impor', 'CUSTOMS', 'decl-2', 'decl-2', 'SHP-2025-0884', 'v1.2', 'Kedaluwarsa', 1, '2024-05-01', '2025-05-01', 'PI-2024-0991.pdf', 'Rina Kusuma'],
    ['doc-6', 'Bukti Bayar', 'NTPN-8829104', 'Bukti Bayar', 'CUSTOMS', 'decl-2', 'decl-2', 'SHP-2025-0884', 'v1.0', 'Tersedia', 1, '2025-05-16', null, 'NTPN-8829104.pdf', 'Dewi Anggraini'],
    // For decl-1 (PIB-2025-084912 / SHP-2025-0842)
    ['doc-7', 'Commercial Invoice', 'INV-SZ-2025-319', 'Commercial Invoice', 'CUSTOMS', 'decl-1', 'decl-1', 'SHP-2025-0842', 'v1.0', 'Tersedia', 1, '2025-03-01', null, 'INV-SZ-2025-319.pdf', 'Siti Rahmawati'],
    ['doc-8', 'Packing List', 'PL-SZ-2025-319', 'Packing List', 'CUSTOMS', 'decl-1', 'decl-1', 'SHP-2025-0842', 'v1.0', 'Tersedia', 1, '2025-03-01', null, 'PL-SZ-2025-319.pdf', 'Siti Rahmawati'],
    ['doc-9', 'Bill of Lading', 'MAEU84920144', 'Bill of Lading', 'CUSTOMS', 'decl-1', 'decl-1', 'SHP-2025-0842', 'v2.0', 'Tersedia', 1, '2025-03-06', null, 'BL-MAEU84920144.pdf', 'Dimas Pratama'],
    ['doc-10', 'Certificate of Origin', 'COO-FORM-E-319', 'Certificate of Origin', 'CUSTOMS', 'decl-1', 'decl-1', 'SHP-2025-0842', 'v1.0', 'Tersedia', 1, '2025-03-04', '2026-03-04', 'COO-Form-E.pdf', 'Rina Kusuma'],
    ['doc-11', 'Izin Impor', 'LS-2025-0412', 'Izin Impor', 'CUSTOMS', 'decl-1', 'decl-1', 'SHP-2025-0842', 'v1.0', 'Tersedia', 1, '2025-02-10', '2025-12-31', 'LS-2025-0412.pdf', 'Rina Kusuma'],
    ['doc-12', 'Bukti Bayar', 'EBILL-2025-842', 'Bukti Bayar', 'CUSTOMS', 'decl-1', 'decl-1', 'SHP-2025-0842', 'v1.0', 'Perlu Revisi', 1, '2025-03-18', null, 'EBILL-842.pdf', 'Dewi Anggraini'],
    // For decl-3 (PEB-2025-041205)
    ['doc-13', 'Commercial Invoice', 'INV-EXP-11092', 'Commercial Invoice', 'CUSTOMS', 'decl-3', 'decl-3', 'SHP-2025-0879', 'v1.0', 'Tersedia', 1, '2025-05-12', null, 'INV-EXP-11092.pdf', 'Siti Rahmawati'],
    ['doc-14', 'Packing List', 'PL-EXP-11092', 'Packing List', 'CUSTOMS', 'decl-3', 'decl-3', 'SHP-2025-0879', 'v1.0', 'Tersedia', 1, '2025-05-12', null, 'PL-EXP-11092.pdf', 'Siti Rahmawati'],
    ['doc-15', 'Air Waybill', '126-88492011', 'Bill of Lading', 'CUSTOMS', 'decl-3', 'decl-3', 'SHP-2025-0879', 'v1.0', 'Tersedia', 1, '2025-05-15', null, 'AWB-126-88492011.pdf', 'Dimas Pratama'],
  ];

  const insertDoc = db.prepare(`
    INSERT INTO documents (
      id, organization_id, doc_type, doc_number, title, entity_type, entity_id,
      declaration_id, shipment_id, version_label, status, is_mandatory, issue_date,
      expiry_date, file_name, uploaded_by
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  for (const doc of docs) {
    insertDoc.run(doc[0], orgId, doc[1], doc[2], doc[3], doc[4], doc[5], doc[6], doc[7], doc[8], doc[9], doc[10], doc[11], doc[12], doc[13], doc[14]);
  }

  // Goods Receipts
  const grs = [
    ['gr-1', 'GR-2025-0412', 'SHP-2025-0879', 'SHP-2025-0879', 'PO-EXP-11092', 'Gudang Utama Cikarang', 'Koli', 1200, 1200, 0, 'Sesuai (Lengkap)', 'Penerimaan lengkap sesuai packing list', 'Agus Wijaya', '2025-05-18T09:15:00Z'],
    ['gr-2', 'GR-2025-0413', 'SHP-2025-0884', 'SHP-2025-0884', 'PO-IMP-44198', 'Gudang Tanjung Perak, SBY', 'Palet', 500, 485, 0, 'Selisih (-15 Palet)', '15 palet tertinggal di konsolidator Yokohama, berita acara dibuat', 'Agus Wijaya', '2025-05-18T10:30:00Z'],
    ['gr-3', 'GR-2025-0414', 'SHP-2025-1042', 'SHP-2025-1042', 'PO-2025-0319', 'Gudang Marunda, JKT', 'Karton', 850, 0, 0, 'Menunggu Bongkar', 'Slot dock B-04 dijadwalkan pukul 14:00 WIB', null, null],
    ['gr-4', 'GR-2025-0415', 'SHP-2025-0872', 'SHP-2025-0872', 'PO-IMP-44165', 'Gudang Utama Cikarang', 'Drum', 320, 318, 2, 'Rusak (2 Kemasan)', '2 drum penyok saat handling bandara, foto bukti terlampir', 'Agus Wijaya', '2025-05-18T11:20:00Z'],
  ];
  const insertGr = db.prepare(`
    INSERT INTO goods_receipts (
      id, organization_id, gr_number, shipment_id, shipment_number, po_number, warehouse_name,
      unit_label, qty_expected, qty_received, qty_damaged, discrepancy_status, discrepancy_note,
      received_by, received_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  for (const g of grs) {
    insertGr.run(g[0], orgId, g[1], g[2], g[3], g[4], g[5], g[6], g[7], g[8], g[9], g[10], g[11], g[12], g[13]);
  }

  // Costs / Landed Cost (9 categories matching Stitch)
  const costs = [
    ['cost-1', 'SHP-2025-0842', 'SHP-2025-0842', 'Freight', 'PT Samudera Logistik Nusantara', 'USD', 15800, 42000, 42500, 663600000, 671500000, 'Lengkap (BL & Invoice)', 'Lunas', 'INV-SLN-0842'],
    ['cost-2', 'SHP-2025-0842', 'SHP-2025-0842', 'Insurance', 'Asuransi Jasa Tania Tbk', 'USD', 15800, 3200, 3200, 50560000, 50560000, 'Lengkap (Polis)', 'Lunas', 'POL-AJT-8841'],
    ['cost-3', 'SHP-2025-0842', 'SHP-2025-0842', 'Bea Masuk', 'Direktorat Jenderal Bea & Cukai', 'IDR', 1, 385000000, 385000000, 385000000, 385000000, 'Lengkap (PIB & Billing)', 'Lunas', 'BILL-DJBC-84912'],
    ['cost-4', 'SHP-2025-0842', 'SHP-2025-0842', 'Pajak', 'Kementerian Keuangan (PPN & PPh)', 'IDR', 1, 214500000, 214500000, 214500000, 214500000, 'Lengkap (NTPN)', 'Lunas', 'NTPN-2025-991'],
    ['cost-5', 'SHP-2025-0842', 'SHP-2025-0842', 'Customs Broker', 'PT Mitra Kepabeanan Indonesia', 'IDR', 1, 45000000, 45000000, 45000000, 45000000, 'Lengkap (Faktur Pajak)', 'Menunggu Persetujuan', 'INV-MKI-2025-44'],
    ['cost-6', 'SHP-2025-0884', 'SHP-2025-0884', 'Port Handling', 'PT Pelabuhan Indonesia (Pelindo)', 'IDR', 1, 68200000, 68200000, 68200000, 68200000, 'Lengkap (Nota Jasa)', 'Lunas', 'NOTA-PLND-772'],
    ['cost-7', 'SHP-2025-0884', 'SHP-2025-0884', 'Storage', 'PT Pelabuhan Indonesia (Pelindo)', 'IDR', 1, 15000000, 32800000, 15000000, 32800000, 'Menunggu Verifikasi', 'Belum Dibayar', 'INV-STR-9902'],
    ['cost-8', 'SHP-2025-0884', 'SHP-2025-0884', 'Demurrage', 'Maersk Line Indonesia', 'USD', 15800, 0, 1850, 0, 29230000, 'Kurang Lampiran', 'Belum Dibayar', 'DN-MAEU-4412'],
    ['cost-9', 'SHP-2025-0868', 'SHP-2025-0868', 'Detention', 'CMA CGM Indonesia', 'USD', 15800, 0, 650, 0, 10270000, 'Lengkap (Debit Note)', 'Dijadwalkan', 'DN-CMA-1102'],
  ];

  const insertCost = db.prepare(`
    INSERT INTO costs (
      id, organization_id, shipment_id, shipment_number, category, vendor_name, currency,
      exchange_rate, estimated_amount, actual_amount, estimated_idr, actual_idr,
      doc_status, payment_status, invoice_number, created_by
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  for (const c of costs) {
    insertCost.run(c[0], orgId, c[1], c[2], c[3], c[4], c[5], c[6], c[7], c[8], c[9], c[10], c[11], c[12], c[13], 'usr-fin');
  }

  // Notifications
  const notifications = [
    ['ntf-1', 'Dokumen COO Kedaluwarsa', 'PO-2025-0891 • Perlu unggah ulang dokumen Certificate of Origin', 'CRITICAL', 'DOCUMENT', 'CUSTOMS', 'decl-2', 0, '2025-05-18T14:10:00Z'],
    ['ntf-2', 'Clearance Tertahan (Jalur Merah)', 'PIB-2025-084890 / SHP-2025-0884 • Pemeriksaan fisik Tanjung Priok', 'HIGH', 'CUSTOMS', 'SHIPMENT', 'SHP-2025-0884', 0, '2025-05-18T13:45:00Z'],
    ['ntf-3', 'Potensi Demurrage', 'MSKU-849201-4 • Batas free time pelabuhan tersisa 1 hari lagi', 'HIGH', 'DEMURRAGE', 'SHIPMENT', 'SHP-2025-0842', 0, '2025-05-18T12:20:00Z'],
    ['ntf-4', 'Selisih Penerimaan Gudang', 'GR-2025-0413 • Selisih -15 Palet di Gudang Tanjung Perak', 'MEDIUM', 'RECEIPT', 'RECEIPT', 'gr-2', 1, '2025-05-18T10:35:00Z'],
  ];
  const insertNotif = db.prepare(`
    INSERT INTO notifications (id, organization_id, title, message, severity, category, entity_type, entity_id, is_read, created_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  for (const n of notifications) {
    insertNotif.run(n[0], orgId, n[1], n[2], n[3], n[4], n[5], n[6], n[7], n[8]);
  }

  // Audit Events (matching Detail Shipment & Milestone Stitch screen!)
  const audits = [
    [
      'aud-1',
      '2025-03-18T14:20:00Z',
      'Rina Kusuma (PPJK)',
      'CUSTOMS_BROKER',
      'usr-cust',
      'CUSTOMS_STATUS_UPDATED',
      'SHIPMENT',
      'SHP-2025-0842',
      JSON.stringify({ label: 'Menunggu Dokumen' }),
      JSON.stringify({ label: 'Jalur Merah' }),
      'Terbit SPJM dari Bea Cukai, jadwal periksa fisik besok pagi.',
    ],
    [
      'aud-2',
      '2025-03-17T16:45:00Z',
      'Budi Santoso (Ops)',
      'ADMIN',
      'usr-admin',
      'ETA_UPDATED',
      'SHIPMENT',
      'SHP-2025-0842',
      JSON.stringify({ label: '18 Mar 2025' }),
      JSON.stringify({ label: '21 Mar 2025' }),
      'Penyesuaian karena antrean sandar di Tanjung Priok.',
    ],
    [
      'aud-3',
      '2025-03-17T08:10:00Z',
      'Sistem Otomatis (AIS)',
      'LOGISTICS',
      'usr-log',
      'MILESTONE_COMPLETED',
      'SHIPMENT',
      'SHP-2025-0842',
      JSON.stringify({ label: 'Dalam Perjalanan' }),
      JSON.stringify({ label: 'Tiba di IDTPP' }),
      'Vessel MV Maersk Sentosa bersandar di dermaga JICT Tanjung Priok.',
    ],
  ];
  const insertAudit = db.prepare(`
    INSERT INTO audit_events (
      id, organization_id, occurred_at, actor_name, actor_role, actor_id, action,
      entity_type, entity_id, before_json, after_json, reason, request_id
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  for (const a of audits) {
    insertAudit.run(a[0], orgId, a[1], a[2], a[3], a[4], a[5], a[6], a[7], a[8], a[9], a[10], `req_${crypto.randomUUID().slice(0, 8)}`);
  }

  // Seed Document Versions for traceable history
  const insertDocVer = db.prepare(`
    INSERT OR IGNORE INTO document_versions (id, document_id, version_label, doc_number, file_name, uploaded_by, notes)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `);
  insertDocVer.run('dv-1', 'doc-1', 'v1.0', 'INV-JP-2025-884', 'INV-JP-2025-884-v1.pdf', 'Siti Rahmawati', 'Unggahan awal dari supplier');
  insertDocVer.run('dv-2', 'doc-1', 'v2.1', 'INV-JP-2025-884', 'INV-JP-2025-884.pdf', 'Siti Rahmawati', 'Revisi penyesuaian HS Code & Incoterm FOB');
  insertDocVer.run('dv-3', 'doc-3', 'v1.0', 'ONEYTYO99214', 'BL-ONEYTYO99214-v1.pdf', 'Dimas Pratama', 'Draft BL menunggu koreksi consignee');
  insertDocVer.run('dv-4', 'doc-9', 'v1.0', 'MAEU84920144', 'BL-MAEU84920144-draft.pdf', 'Dimas Pratama', 'Draft Bill of Lading');
  insertDocVer.run('dv-5', 'doc-9', 'v2.0', 'MAEU84920144', 'BL-MAEU84920144.pdf', 'Dimas Pratama', 'Final Original BL terverifikasi');

  // Seed Exception Queue (PRD Exception Queue & KF-09/13/14)
  const exceptions = [
    [
      'exc-1',
      'EXC-2025-001',
      'Kritis',
      'Customs Hold (Jalur Merah)',
      'CUSTOMS',
      'decl-2',
      'PIB-2025-084890 / SHP-2025-0884',
      'Clearance Tertahan — SPJM Pemeriksaan Fisik & Dokumen Kurang',
      'PIB-2025-084890 ditetapkan Jalur Merah. Dokumen Certificate of Origin belum tersedia dan Izin Impor kedaluwarsa.',
      'Potensi biaya demurrage & storage Rp 18 Jt/hari dan keterlambatan lini produksi CNC.',
      'Unggah COO resmi & perpanjang Izin Impor, lalu jadwalkan pemeriksaan fisik bersama PPJK.',
      'Dalam Penanganan',
      'Rina Kusuma',
      'CUSTOMS_BROKER',
      '2025-05-20T17:00:00Z',
    ],
    [
      'exc-2',
      'EXC-2025-002',
      'Tinggi',
      'Keterlambatan ETA (+3 Hari)',
      'SHIPMENT',
      'SHP-2025-0842',
      'SHP-2025-0842',
      'Antrean Sandar Pelabuhan & Potensi Demurrage Kontainer MSKU-849201-4',
      'ETA bergeser +3 hari dari jadwal awal 18 Mar menjadi 21 Mar 2025 di Tanjung Priok.',
      'Batas free time kontainer tersisa 1 hari; risiko biaya demurrage USD 185/hari.',
      'Koordinasi percepatan SPPB dengan PPJK dan siapkan armada truk prioritas.',
      'Terbuka',
      'Dimas Pratama',
      'LOGISTICS',
      '2025-05-19T16:00:00Z',
    ],
    [
      'exc-3',
      'EXC-2025-003',
      'Tinggi',
      'Selisih Kuantitas (Shortage)',
      'RECEIPT',
      'gr-2',
      'GR-2025-0413 / SHP-2025-0884',
      'Kekurangan 15 Palet saat Bongkar di Gudang Tanjung Perak',
      'Diharapkan 500 Palet, diterima fisik 485 Palet. 15 Palet tertinggal di konsolidator Yokohama.',
      'PO-IMP-44198 belum dapat ditutup; nilai barang tertahan ±JPY 555.000.',
      'Terbitkan Berita Acara Selisih dan minta pengiriman susulan (backorder) dari Osaka Precision Co.',
      'Dieskalasi',
      'Agus Wijaya',
      'WAREHOUSE',
      '2025-05-21T12:00:00Z',
    ],
    [
      'exc-4',
      'EXC-2025-004',
      'Sedang',
      'Barang Rusak (Damaged)',
      'RECEIPT',
      'gr-4',
      'GR-2025-0415 / SHP-2025-0872',
      '2 Drum Bahan Baku Farmasi Penyok saat Handling Bandara',
      'Ditemukan 2 dari 320 drum penyok di area kargo Soekarno-Hatta, dipindahkan ke zona karantina QC.',
      'Stok 2 drum ditahan di karantina sampai keputusan Quality Control & klaim asuransi.',
      'Lakukan uji integritas segel QC dan ajukan klaim ke Asuransi Jasa Tania.',
      'Terbuka',
      'Agus Wijaya',
      'WAREHOUSE',
      '2025-05-22T17:00:00Z',
    ],
  ];
  const insertExc = db.prepare(`
    INSERT OR IGNORE INTO exceptions (
      id, organization_id, exception_code, severity, exception_type, entity_type, entity_id,
      entity_ref, title, description, impact, recommended_action, status, owner_name, owner_role, due_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  for (const ex of exceptions) {
    insertExc.run(ex[0], orgId, ex[1], ex[2], ex[3], ex[4], ex[5], ex[6], ex[7], ex[8], ex[9], ex[10], ex[11], ex[12], ex[13], ex[14]);
  }

  db.prepare(`
    INSERT OR IGNORE INTO exception_comments (id, exception_id, author_name, author_role, comment)
    VALUES (?, ?, ?, ?, ?)
  `).run('excm-1', 'exc-1', 'Rina Kusuma', 'CUSTOMS_BROKER', 'Sudah berkoordinasi dengan supplier Jepang untuk penerbitan ulang COO Form IJEPA hari ini.');

  // Update containers_json & transit port for rich detail view
  db.prepare(`UPDATE shipments SET containers_json = ?, transit_port_name = ? WHERE id = 'SHP-2025-0842'`).run(
    JSON.stringify([
      { number: 'MSKU-849201-4', size: "40' HC", seal: 'SL-992014', weight_kg: 18400 },
      { number: 'MSKU-849205-8', size: "40' HC", seal: 'SL-992019', weight_kg: 17950 },
    ]),
    'Singapore (SGSIN)'
  );
  db.prepare(`UPDATE goods_receipts SET dock_slot = 'Dock A-02', putaway_location = 'RAK-A04-02', stock_status = 'Available' WHERE id = 'gr-1'`).run();
  db.prepare(`UPDATE goods_receipts SET dock_slot = 'Dock B-01', putaway_location = 'ZONA-RECOUNT-SBY', stock_status = 'Quarantine' WHERE id = 'gr-2'`).run();
  db.prepare(`UPDATE goods_receipts SET dock_slot = 'Dock B-04', appointment_at = '2025-05-19T14:00:00Z', stock_status = 'Pending' WHERE id = 'gr-3'`).run();
  db.prepare(`UPDATE goods_receipts SET dock_slot = 'Dock C-01 (Cold)', putaway_location = 'KARANTINA-QC-02', stock_status = 'Quarantine' WHERE id = 'gr-4'`).run();

  return { seeded: true, message: 'Database seeded successfully with CargoTrack dataset.' };
}

// Allow direct CLI run: node src/db/seed.js
if (process.argv[1] && process.argv[1].endsWith('seed.js')) {
  const force = process.argv.includes('--reset');
  const res = seedDatabase(force);
  console.log(res.message);
}
