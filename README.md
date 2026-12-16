# YAZ CargoTrack — Sistem Tracking Barang Impor & Ekspor (Fullstack)

Aplikasi web fullstack **YAZ CargoTrack** yang dibangun berdasarkan spesifikasi arsitektur & PRD pada [sistem-tracking-barang-impor-dan-ekspor.md](sistem-tracking-barang-impor-dan-ekspor.md) serta sistem desain dan 7 layar UI/UX dari folder `stitch_prd_based_ui_ux_design`.

## Arsitektur Fullstack

- **Backend (Monolit Modular REST API `/api/v1`)**: Node.js + Express + SQLite Relasional (`node:sqlite`, Foreign Keys, Check Constraints, WAL mode) + JWT & `HttpOnly` Cookie Auth + RBAC + Segregasi Tugas (SoD) + Append-Only Audit Trail + Local Private Document Storage (`multer` + SHA-256 hash).
- **Frontend (SPA Modern)**: React 19 + Vite + Tailwind CSS v3 dengan token warna, tipografi (`Plus Jakarta Sans` & `Inter`), ikon (`Material Symbols Outlined`), dan tata letak Bento Grid persis mengikuti `DESIGN.md` dan 7 layar Stitch.

### Modul Backend (`backend/src/modules/`)
1. `identity` — Login, logout, sesi JWT/cookie, RBAC 9 peran, akun demo.
2. `master-data` — Pemasok, forwarder, broker, pelabuhan (UN/LOCODE), gudang, incoterm, mata uang.
3. `procurement` — CRUD Purchase Order, multi-item, persetujuan dengan segregasi tugas (pembuat tidak bisa menyetujui PO sendiri), impor massal CSV, ekspor CSV.
4. `shipment` — CRUD Shipment, alokasi kuantitas PO (guard anti-over-allocation), pelacakan 9 milestone end-to-end, perubahan ETA wajib alasan & hitung deviasi otomatis, ekspor CSV.
5. `customs` — Deklarasi PIB & PEB, jalur Hijau/Kuning/Merah, sinkronisasi status shipment & notifikasi otomatis, ekspor CSV.
6. `document` — Matriks dokumen wajib per deklarasi/shipment, unggah berkas asli (PDF/JPG/PNG/XLSX/CSV maks 10MB) dengan versioning & hash SHA-256, unduh aman ber-audit.
7. `receiving` — Penerimaan Gudang (Goods Receipt), pencatatan kuantitas diharapkan vs diterima/rusak, unggah foto bukti, deteksi selisih otomatis.
8. `cost` — Pengelolaan Biaya & Landed Cost (12 kategori: Freight, Insurance, Bea Masuk, Pajak, Customs Broker, Port Handling, Storage, Demurrage, Detention, dll.), perbandingan estimasi vs aktual & varians, pelunasan Finance.
9. `notification` — Pusat notifikasi in-app otomatis saat keterlambatan, hold kepabeanan, atau selisih barang.
10. `reporting` — KPI Dasbor Operasional, tren lead time per moda, penyebab keterlambatan, evaluasi mitra, ekspor CSV.
11. `audit` — Jejak audit append-only untuk semua aksi kritis.

## Cara Menjalankan

```bash
# 1. Install dependencies (root, backend, frontend)
npm install
npm --prefix backend install
npm --prefix frontend install

# 2. Seed database relasional SQLite (opsional, otomatis saat server jalan)
npm run seed

# 3. Mode Produksi (API + Frontend di http://localhost:4000)
npm run build
npm start

# Atau Mode Pengembangan (API :4000 + Vite HMR :5173)
npm run dev

# 4. Jalankan Pengujian Integrasi API
npm run test:api
```

## Akun Demo RBAC (Password: `password123`)

| Peran | Email |
|---|---|
| Admin | `admin@cargotrack.id` |
| Logistics | `logistics@cargotrack.id` |
| Procurement | `procurement@cargotrack.id` |
| Customs Broker (PPJK) | `customs@cargotrack.id` |
| Warehouse | `warehouse@cargotrack.id` |
| Finance | `finance@cargotrack.id` |
| Manajemen | `manager@cargotrack.id` |
