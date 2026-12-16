import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { apiFetch, downloadFile, formatCurrency, formatDateID } from '../lib/api';
import { useToast } from '../context/ToastContext';

const STATUS_BADGE = {
  Draft: { bg: 'bg-surface-container-high text-on-surface-variant', dot: 'status-dot status-dot-sm dot-slate' },
  'Menunggu Persetujuan': { bg: 'bg-amber-100 text-amber-800 dark:bg-amber-500/20 dark:text-amber-300', dot: 'status-dot status-dot-sm dot-amber' },
  'PO Confirmed': { bg: 'bg-primary-fixed text-on-primary-fixed-variant', dot: 'status-dot status-dot-sm dot-primary' },
  'Partial Shipped': { bg: 'bg-primary-fixed text-on-primary-fixed-variant', dot: 'status-dot status-dot-sm dot-primary' },
  'Fully Shipped': { bg: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-300', dot: 'status-dot status-dot-sm dot-emerald' },
  Closed: { bg: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-300', dot: 'status-dot status-dot-sm dot-emerald' },
  Cancelled: { bg: 'bg-red-100 text-red-700 dark:bg-red-500/20 dark:text-red-300', dot: 'status-dot status-dot-sm dot-red' },
};

export default function PurchaseOrdersPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { showToast } = useToast();

  const [pos, setPos] = useState([]);
  const [summary, setSummary] = useState({ total_active: 0, waiting_confirmation: 0, ready_to_ship: 0, closed: 0 });
  const [loading, setLoading] = useState(true);

  const [filters, setFilters] = useState({
    jenis: 'semua',
    status: 'semua',
    supplier: 'semua',
    month: '',
    search: searchParams.get('q') || '',
  });

  const [createOpen, setCreateOpen] = useState(false);
  const [importOpen, setImportOpen] = useState(false);
  const [detailPo, setDetailPo] = useState(null);
  const [lifecycleMode, setLifecycleMode] = useState(null); // 'revise' | 'split' | 'cancel' | 'close'
  const [lcForm, setLcForm] = useState({ incoterm: '', qty_ordered: '', split_qty: '', reason: '' });
  const [poItems, setPoItems] = useState([
    { sku: 'SKU-2025-01', description: 'Komponen Industri Presisi', hs_code: '8542.31.00', qty_ordered: 500, unit: 'Unit', unit_price: 120 },
  ]);
  const [importText, setImportText] = useState(
    'PO-2025-0991,Impor,Shenzhen TechParts Ltd,Tiongkok,FOB Shenzhen,USD,500,120,Komponen IC\nPO-2025-0992,Ekspor,PT Nusantara Agro,Indonesia,FOB Surabaya,USD,300,85,Biji Kakao Grade A'
  );

  const [form, setForm] = useState({
    po_number: '',
    po_type: 'Impor',
    supplier_name: 'Shenzhen TechParts Ltd',
    origin_country: 'Tiongkok',
    incoterm: 'FOB Shenzhen',
    currency: 'USD',
    po_date: new Date().toISOString().slice(0, 10),
    expected_ready_date: new Date(Date.now() + 10 * 86400000).toISOString().slice(0, 10),
    sku: 'SKU-2025-01',
    description: 'Komponen Industri Presisi',
    hs_code: '8542.31.00',
    qty_ordered: 500,
    unit: 'Unit',
    unit_price: 120,
  });

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (filters.jenis !== 'semua') params.set('jenis', filters.jenis);
      if (filters.status !== 'semua') params.set('status', filters.status);
      if (filters.supplier !== 'semua') params.set('supplier', filters.supplier);
      if (filters.month) params.set('month', filters.month);
      if (filters.search) params.set('search', filters.search);
      const res = await apiFetch(`/purchase-orders?${params.toString()}`);
      setPos(res.data || []);
      setSummary(res.summary || summary);
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setLoading(false);
    }
  }, [filters, showToast]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      const res = await apiFetch('/purchase-orders', {
        method: 'POST',
        body: {
          po_number: form.po_number,
          po_type: form.po_type,
          supplier_name: form.supplier_name,
          origin_country: form.origin_country,
          incoterm: form.incoterm,
          currency: form.currency,
          po_date: form.po_date,
          expected_ready_date: form.expected_ready_date,
          items: poItems.map((it) => ({
            ...it,
            qty_ordered: Number(it.qty_ordered),
            unit_price: Number(it.unit_price),
          })),
        },
      });
      setCreateOpen(false);
      showToast(`PO ${res.data.po_number} berhasil dibuat!`);
      loadData();
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  const handleApprove = async (po) => {
    try {
      await apiFetch(`/purchase-orders/${po.id}/approve`, {
        method: 'POST',
        body: { reason: 'Disetujui oleh penanggung jawab' },
      });
      showToast(`PO ${po.po_number} berhasil disetujui & dikonfirmasi!`);
      loadData();
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  const handleLifecycleSubmit = async (e) => {
    e.preventDefault();
    if (!detailPo || !lifecycleMode) return;
    try {
      if (lifecycleMode === 'revise') {
        await apiFetch(`/purchase-orders/${detailPo.id}/revise`, {
          method: 'POST',
          body: {
            version: detailPo.version,
            incoterm: lcForm.incoterm || detailPo.incoterm,
            qty_ordered: lcForm.qty_ordered ? Number(lcForm.qty_ordered) : undefined,
            reason: lcForm.reason,
          },
        });
        showToast(`PO ${detailPo.po_number} berhasil direvisi (v${(detailPo.version || 1) + 1}).`);
      } else if (lifecycleMode === 'split') {
        const res = await apiFetch(`/purchase-orders/${detailPo.id}/split`, {
          method: 'POST',
          body: { split_qty: Number(lcForm.split_qty), reason: lcForm.reason },
        });
        showToast(`Split PO berhasil! PO turunan: ${res.data.child_po.po_number}`);
      } else if (lifecycleMode === 'cancel') {
        await apiFetch(`/purchase-orders/${detailPo.id}`, {
          method: 'PATCH',
          body: { status: 'Cancelled', cancel_reason: lcForm.reason, version: detailPo.version },
        });
        showToast(`PO ${detailPo.po_number} telah dibatalkan.`);
      } else if (lifecycleMode === 'close') {
        await apiFetch(`/purchase-orders/${detailPo.id}/close`, {
          method: 'POST',
          body: { reason: lcForm.reason || 'Rekonsiliasi selesai' },
        });
        showToast(`PO ${detailPo.po_number} berhasil direkonsiliasi & ditutup!`);
      }
      setLifecycleMode(null);
      setDetailPo(null);
      loadData();
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  const handleImportCsv = async (e) => {
    e.preventDefault();
    try {
      const lines = importText
        .split('\n')
        .map((l) => l.trim())
        .filter(Boolean);
      const rows = lines.map((line) => {
        const [po_number, po_type, supplier_name, origin_country, incoterm, currency, qty_ordered, unit_price, description] =
          line.split(',').map((s) => s?.trim());
        return { po_number, po_type, supplier_name, origin_country, incoterm, currency, qty_ordered, unit_price, description };
      });
      const res = await apiFetch('/purchase-orders/import', { method: 'POST', body: { rows } });
      setImportOpen(false);
      showToast(`Berhasil mengimpor ${res.data.imported_count} Purchase Order!`);
      loadData();
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  const uniqueSuppliers = [...new Set(pos.map((p) => p.supplier_name))];

  return (
    <div className="flex flex-col gap-space-lg">
      {/* 1. Page Header */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex flex-col gap-1">
          <h1 className="font-headline-md text-headline-md text-on-surface">Daftar Purchase Order</h1>
          <p className="font-body-md text-body-md text-on-surface-variant">
            Kelola PO impor &amp; ekspor, pantau kuantitas terkirim, dan hubungkan ke shipment.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={() => downloadFile('/purchase-orders/export/csv', 'purchase-orders.csv')}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-surface-container-lowest text-on-surface font-label-lg text-label-lg ambient-card hover:bg-surface-container-low active:scale-95 transition-all"
            type="button"
          >
            <span className="material-symbols-outlined text-[18px]">download</span>
            <span>Ekspor CSV</span>
          </button>
          <button
            onClick={() => setImportOpen(true)}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-surface-container-lowest text-on-surface font-label-lg text-label-lg ambient-card hover:bg-surface-container-low active:scale-95 transition-all"
            type="button"
          >
            <span className="material-symbols-outlined text-[18px]">upload_file</span>
            <span>Impor PO</span>
          </button>
          <button
            onClick={() => setCreateOpen(true)}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-inverse-surface text-inverse-on-surface font-label-lg text-label-lg hover:opacity-90 dark:bg-primary dark:text-on-primary dark:hover:bg-primary-container active:scale-95 transition-all shadow-sm"
            type="button"
          >
            <span className="material-symbols-outlined text-[18px]">add</span>
            <span>Buat PO Baru</span>
          </button>
        </div>
      </div>

      {/* 2. 4 KPI Cards Row */}
      <section aria-label="Ringkasan Purchase Order" className="grid grid-cols-12 gap-gutter">
        <div className="col-span-12 sm:col-span-6 lg:col-span-3 bg-surface-container-lowest rounded-xl p-5 ambient-card flex flex-col justify-between gap-4">
          <div className="flex items-center justify-between">
            <span className="font-label-md text-label-md text-on-surface-variant">Total PO Aktif</span>
            <div className="w-9 h-9 rounded-lg bg-surface-container-low text-primary flex items-center justify-center">
              <span className="material-symbols-outlined text-[20px]">receipt_long</span>
            </div>
          </div>
          <div className="flex items-baseline justify-between gap-2">
            <span className="font-headline-lg text-headline-lg text-on-surface tabular-nums">
              {summary.total_active}
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-tertiary-fixed text-on-tertiary-fixed-variant font-label-sm text-label-sm">
              <span className="material-symbols-outlined text-[14px]">trending_up</span>
              Aktif
            </span>
          </div>
        </div>

        <div className="col-span-12 sm:col-span-6 lg:col-span-3 bg-secondary-container rounded-xl p-5 flex flex-col justify-between gap-4 text-on-secondary">
          <div className="flex items-center justify-between">
            <span className="font-label-md text-label-md text-on-secondary/90">Menunggu Konfirmasi</span>
            <div className="w-9 h-9 rounded-lg bg-on-secondary/15 text-on-secondary flex items-center justify-center">
              <span className="material-symbols-outlined text-[20px]">hourglass_top</span>
            </div>
          </div>
          <div className="flex flex-col gap-1">
            <span className="font-headline-lg text-headline-lg text-on-secondary tabular-nums">
              {summary.waiting_confirmation}
            </span>
            <span className="font-body-sm text-body-sm text-on-secondary/90">
              Perlu persetujuan &amp; tindak lanjut
            </span>
          </div>
        </div>

        <div className="col-span-12 sm:col-span-6 lg:col-span-3 bg-primary-container rounded-xl p-5 flex flex-col justify-between gap-4 text-on-primary-container">
          <div className="flex items-center justify-between">
            <span className="font-label-md text-label-md text-on-primary-container/90">
              Siap Dikirim (Partial/Full)
            </span>
            <div className="w-9 h-9 rounded-lg bg-on-primary-container/15 text-on-primary-container flex items-center justify-center">
              <span className="material-symbols-outlined text-[20px]">local_shipping</span>
            </div>
          </div>
          <div className="flex flex-col gap-1">
            <span className="font-headline-lg text-headline-lg text-on-primary-container tabular-nums">
              {summary.ready_to_ship}
            </span>
            <span className="font-body-sm text-body-sm text-on-primary-container/90">
              Siap dibuatkan shipment
            </span>
          </div>
        </div>

        <div className="col-span-12 sm:col-span-6 lg:col-span-3 bg-tertiary-container rounded-xl p-5 flex flex-col justify-between gap-4 text-on-tertiary-container">
          <div className="flex items-center justify-between">
            <span className="font-label-md text-label-md text-on-tertiary-container/90">
              Selesai / Ditutup
            </span>
            <div className="w-9 h-9 rounded-lg bg-on-tertiary-container/15 text-on-tertiary-container flex items-center justify-center">
              <span className="material-symbols-outlined text-[20px]">task_alt</span>
            </div>
          </div>
          <div className="flex flex-col gap-1">
            <span className="font-headline-lg text-headline-lg text-on-tertiary-container tabular-nums">
              {summary.closed}
            </span>
            <span className="font-body-sm text-body-sm text-on-tertiary-container/90">
              Kuantitas terpenuhi
            </span>
          </div>
        </div>
      </section>

      {/* 3. Filter Panel */}
      <section className="bg-surface-container-lowest rounded-xl p-4 ambient-card">
        <div className="grid grid-cols-12 gap-3 items-end">
          <div className="col-span-12 md:col-span-2 flex flex-col gap-1.5">
            <label className="font-label-md text-label-md text-on-surface-variant">Jenis</label>
            <select
              value={filters.jenis}
              onChange={(e) => setFilters({ ...filters, jenis: e.target.value })}
              className="w-full rounded-lg bg-surface-container-low border-none font-body-md text-on-surface focus:ring-2 focus:ring-primary py-2 px-3"
            >
              <option value="semua">Semua</option>
              <option value="Impor">Impor</option>
              <option value="Ekspor">Ekspor</option>
            </select>
          </div>
          <div className="col-span-12 md:col-span-3 flex flex-col gap-1.5">
            <label className="font-label-md text-label-md text-on-surface-variant">Status PO</label>
            <select
              value={filters.status}
              onChange={(e) => setFilters({ ...filters, status: e.target.value })}
              className="w-full rounded-lg bg-surface-container-low border-none font-body-md text-on-surface focus:ring-2 focus:ring-primary py-2 px-3"
            >
              <option value="semua">Semua Status</option>
              <option value="Draft">Draft</option>
              <option value="Menunggu Persetujuan">Menunggu Persetujuan</option>
              <option value="PO Confirmed">PO Confirmed</option>
              <option value="Partial Shipped">Partial Shipped</option>
              <option value="Fully Shipped">Fully Shipped</option>
              <option value="Closed">Closed</option>
            </select>
          </div>
          <div className="col-span-12 md:col-span-3 flex flex-col gap-1.5">
            <label className="font-label-md text-label-md text-on-surface-variant">Pemasok</label>
            <select
              value={filters.supplier}
              onChange={(e) => setFilters({ ...filters, supplier: e.target.value })}
              className="w-full rounded-lg bg-surface-container-low border-none font-body-md text-on-surface focus:ring-2 focus:ring-primary py-2 px-3"
            >
              <option value="semua">Semua Pemasok</option>
              {uniqueSuppliers.map((sup) => (
                <option key={sup} value={sup}>
                  {sup}
                </option>
              ))}
            </select>
          </div>
          <div className="col-span-12 md:col-span-2 flex flex-col gap-1.5">
            <label className="font-label-md text-label-md text-on-surface-variant">Pencarian Cepat</label>
            <input
              type="text"
              placeholder="Nomor PO / Pemasok"
              value={filters.search}
              onChange={(e) => setFilters({ ...filters, search: e.target.value })}
              className="w-full rounded-lg bg-surface-container-low border-none font-body-md text-on-surface focus:ring-2 focus:ring-primary py-2 px-3"
            />
          </div>
          <div className="col-span-12 md:col-span-2 flex justify-end">
            <button
              onClick={() => setFilters({ jenis: 'semua', status: 'semua', supplier: 'semua', month: '', search: '' })}
              className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-surface-container-low text-on-surface-variant font-label-lg text-label-lg hover:bg-surface-container hover:text-on-surface active:scale-95 transition-all"
              type="button"
            >
              <span className="material-symbols-outlined text-[18px]">restart_alt</span>
              <span>Reset Filter</span>
            </button>
          </div>
        </div>
      </section>

      {/* 4. Table Daftar Purchase Order */}
      <section className="bg-surface-container-lowest rounded-xl ambient-card overflow-hidden flex flex-col">
        <div className="px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <h2 className="font-headline-sm text-headline-sm text-on-surface">Daftar Purchase Order</h2>
            <span className="px-2.5 py-0.5 rounded-full bg-surface-container-low text-primary font-label-sm text-label-sm">
              {pos.length} PO ditampilkan
            </span>
          </div>
          <div className="flex items-center gap-2 text-on-surface-variant font-body-sm">
            <span className="material-symbols-outlined text-[16px]">sync</span>
            <span>Diperbarui otomatis</span>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-surface-container-low/70 text-on-surface-variant font-label-md text-label-md">
                <th className="py-3.5 px-6 font-medium">Nomor PO &amp; Tanggal</th>
                <th className="py-3.5 px-4 font-medium">Pemasok &amp; Negara Asal</th>
                <th className="py-3.5 px-4 font-medium">Incoterm &amp; Mata Uang</th>
                <th className="py-3.5 px-4 font-medium">Progres Kuantitas</th>
                <th className="py-3.5 px-4 font-medium">Shipment Terkait</th>
                <th className="py-3.5 px-4 font-medium">Status PO</th>
                <th className="py-3.5 px-6 font-medium text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant/30 font-body-md text-body-md">
              {loading ? (
                <tr>
                  <td colSpan={7} className="py-10 text-center text-on-surface-variant">
                    Memuat data Purchase Order...
                  </td>
                </tr>
              ) : pos.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-10 text-center text-on-surface-variant">
                    Tidak ada Purchase Order yang sesuai filter.
                  </td>
                </tr>
              ) : (
                pos.map((po) => (
                  <tr key={po.id} className="hover:bg-surface-container-low/40 transition-colors">
                    <td className="py-4 px-6">
                      <div className="flex flex-col">
                        <button
                          type="button"
                          onClick={() => setDetailPo(po)}
                          className="text-left font-title-md text-title-md text-primary hover:underline"
                        >
                          {po.po_number}
                        </button>
                        <span className="font-body-sm text-body-sm text-on-surface-variant">
                          {formatDateID(po.po_date)} • {po.po_type}
                        </span>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex flex-col">
                        <span className="text-on-surface font-medium">{po.supplier_name}</span>
                        <span className="font-body-sm text-body-sm text-on-surface-variant">
                          {po.origin_country}
                        </span>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex flex-col">
                        <span className="text-on-surface font-medium">{po.incoterm}</span>
                        <span className="font-body-sm text-body-sm text-on-surface-variant tabular-nums">
                          {formatCurrency(po.total_amount, po.currency)}
                        </span>
                      </div>
                    </td>
                    <td className="py-4 px-4 min-w-[210px]">
                      <div className="flex flex-col gap-1.5">
                        <div className="w-full h-2 rounded-full bg-surface-container-high overflow-hidden">
                          <div
                            className={`h-full rounded-full ${po.progress_pct >= 100 ? 'bg-tertiary' : 'bg-primary'}`}
                            style={{ width: `${po.progress_pct}%` }}
                          />
                        </div>
                        <span className="font-body-sm text-body-sm text-on-surface-variant tabular-nums">
                          {po.qty_shipped.toLocaleString('id-ID')} / {po.qty_ordered.toLocaleString('id-ID')} {po.unit} •{' '}
                          {po.qty_open.toLocaleString('id-ID')} Terbuka
                        </span>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex flex-wrap gap-1.5">
                        {po.shipments && po.shipments.length > 0 ? (
                          po.shipments.map((sh) => (
                            <button
                              key={sh.id}
                              type="button"
                              onClick={() => navigate(`/shipments/${sh.id}`)}
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-surface-container-low text-primary font-label-sm text-label-sm hover:bg-primary-fixed transition-colors"
                            >
                              <span className="material-symbols-outlined text-[14px]">local_shipping</span>
                              {sh.shipment_number}
                            </button>
                          ))
                        ) : (
                          <span className="text-body-sm text-on-surface-variant">Belum ada</span>
                        )}
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      {(() => {
                        const badge = STATUS_BADGE[po.status] || { bg: 'bg-surface-container-high text-on-surface', dot: 'status-dot status-dot-sm dot-slate' };
                        return (
                          <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-label-sm text-label-sm font-medium ${badge.bg}`}>
                            <span className={badge.dot} />
                            {po.status}
                          </span>
                        );
                      })()}
                    </td>
                    <td className="py-4 px-6 text-right">
                      <div className="inline-flex items-center gap-2">
                        {['Draft', 'Menunggu Persetujuan'].includes(po.status) && (
                          <button
                            type="button"
                            onClick={() => handleApprove(po)}
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-primary text-on-primary font-label-md text-label-md hover:bg-primary-container transition-colors"
                          >
                            <span className="material-symbols-outlined text-[15px]">check</span>
                            <span>Setujui</span>
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => setDetailPo(po)}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-surface-container-low text-on-surface font-label-md text-label-md hover:bg-surface-container transition-colors"
                        >
                          Detail
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* Create PO Modal */}
      {createOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-on-surface/40 backdrop-blur-sm p-4">
          <div className="bg-surface-container-lowest rounded-xl floating-shadow w-full max-w-2xl p-6 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-headline-sm text-headline-sm text-on-surface">Buat Purchase Order Baru</h3>
              <button
                onClick={() => setCreateOpen(false)}
                className="p-1.5 rounded-full text-on-surface-variant hover:bg-surface-container-low"
                type="button"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <form onSubmit={handleCreate} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-label-md text-on-surface-variant mb-1">Nomor PO (Opsional)</label>
                <input
                  placeholder="Otomatis jika dikosongkan"
                  value={form.po_number}
                  onChange={(e) => setForm({ ...form, po_number: e.target.value })}
                  className="w-full rounded-lg bg-surface-container-low border-none text-body-md focus:ring-2 focus:ring-primary"
                />
              </div>
              <div>
                <label className="block text-label-md text-on-surface-variant mb-1">Jenis Perdagangan</label>
                <select
                  value={form.po_type}
                  onChange={(e) => setForm({ ...form, po_type: e.target.value })}
                  className="w-full rounded-lg bg-surface-container-low border-none text-body-md focus:ring-2 focus:ring-primary"
                >
                  <option value="Impor">Impor</option>
                  <option value="Ekspor">Ekspor</option>
                </select>
              </div>
              <div>
                <label className="block text-label-md text-on-surface-variant mb-1">Nama Pemasok</label>
                <input
                  required
                  value={form.supplier_name}
                  onChange={(e) => setForm({ ...form, supplier_name: e.target.value })}
                  className="w-full rounded-lg bg-surface-container-low border-none text-body-md focus:ring-2 focus:ring-primary"
                />
              </div>
              <div>
                <label className="block text-label-md text-on-surface-variant mb-1">Negara Asal</label>
                <input
                  required
                  value={form.origin_country}
                  onChange={(e) => setForm({ ...form, origin_country: e.target.value })}
                  className="w-full rounded-lg bg-surface-container-low border-none text-body-md focus:ring-2 focus:ring-primary"
                />
              </div>
              <div>
                <label className="block text-label-md text-on-surface-variant mb-1">Incoterm</label>
                <input
                  required
                  value={form.incoterm}
                  onChange={(e) => setForm({ ...form, incoterm: e.target.value })}
                  className="w-full rounded-lg bg-surface-container-low border-none text-body-md focus:ring-2 focus:ring-primary"
                />
              </div>
              <div>
                <label className="block text-label-md text-on-surface-variant mb-1">Mata Uang</label>
                <select
                  value={form.currency}
                  onChange={(e) => setForm({ ...form, currency: e.target.value })}
                  className="w-full rounded-lg bg-surface-container-low border-none text-body-md focus:ring-2 focus:ring-primary"
                >
                  {['USD', 'EUR', 'JPY', 'IDR', 'SGD', 'CNY'].map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
              <div className="sm:col-span-2 pt-2 border-t border-outline-variant/30 flex items-center justify-between">
                <p className="font-label-lg text-on-surface font-semibold">Daftar Item Barang ({poItems.length})</p>
                <button
                  type="button"
                  onClick={() =>
                    setPoItems([...poItems, { sku: `SKU-0${poItems.length + 1}`, description: '', hs_code: '', qty_ordered: 100, unit: 'Unit', unit_price: 50 }])
                  }
                  className="text-label-md text-primary hover:underline font-medium"
                >
                  + Tambah Baris Item
                </button>
              </div>
              <div className="sm:col-span-2 space-y-2.5 max-h-52 overflow-y-auto pr-1">
                {poItems.map((it, idx) => (
                  <div key={idx} className="grid grid-cols-12 gap-2 p-2.5 rounded-lg bg-surface-container-low/70 items-center">
                    <input
                      required
                      placeholder="Deskripsi Barang"
                      value={it.description}
                      onChange={(e) => setPoItems(poItems.map((row, i) => (i === idx ? { ...row, description: e.target.value } : row)))}
                      className="col-span-12 sm:col-span-5 rounded-lg bg-surface-container-lowest border-none text-body-sm"
                    />
                    <input
                      placeholder="HS Code"
                      value={it.hs_code}
                      onChange={(e) => setPoItems(poItems.map((row, i) => (i === idx ? { ...row, hs_code: e.target.value } : row)))}
                      className="col-span-4 sm:col-span-2 rounded-lg bg-surface-container-lowest border-none text-body-sm"
                    />
                    <input
                      type="number"
                      min="1"
                      required
                      placeholder="Qty"
                      value={it.qty_ordered}
                      onChange={(e) => setPoItems(poItems.map((row, i) => (i === idx ? { ...row, qty_ordered: e.target.value } : row)))}
                      className="col-span-4 sm:col-span-2 rounded-lg bg-surface-container-lowest border-none text-body-sm"
                    />
                    <input
                      type="number"
                      min="0"
                      required
                      placeholder="Harga"
                      value={it.unit_price}
                      onChange={(e) => setPoItems(poItems.map((row, i) => (i === idx ? { ...row, unit_price: e.target.value } : row)))}
                      className="col-span-3 sm:col-span-2 rounded-lg bg-surface-container-lowest border-none text-body-sm"
                    />
                    <div className="col-span-1 text-right">
                      {poItems.length > 1 && (
                        <button
                          type="button"
                          onClick={() => setPoItems(poItems.filter((_, i) => i !== idx))}
                          className="text-error hover:opacity-75"
                        >
                          <span className="material-symbols-outlined text-[18px]">delete</span>
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
              <div className="sm:col-span-2 flex justify-end gap-2 mt-2">
                <button
                  type="button"
                  onClick={() => setCreateOpen(false)}
                  className="px-4 py-2 rounded-full text-label-lg text-on-surface-variant hover:bg-surface-container-low"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 rounded-full bg-inverse-surface text-inverse-on-surface text-label-lg hover:bg-on-surface active:scale-95 transition-all"
                >
                  Simpan PO
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Bulk Import PO Modal */}
      {importOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-on-surface/40 backdrop-blur-sm p-4">
          <div className="bg-surface-container-lowest rounded-xl floating-shadow w-full max-w-xl p-6">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-headline-sm text-headline-sm text-on-surface">Impor PO Terstruktur (CSV)</h3>
              <button
                onClick={() => setImportOpen(false)}
                className="p-1.5 rounded-full text-on-surface-variant hover:bg-surface-container-low"
                type="button"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <p className="text-body-sm text-on-surface-variant mb-3">
              Format tiap baris: <code>NoPO,Jenis,Pemasok,NegaraAsal,Incoterm,MataUang,Qty,HargaSatuan,Deskripsi</code>
            </p>
            <form onSubmit={handleImportCsv} className="space-y-4">
              <textarea
                rows={5}
                value={importText}
                onChange={(e) => setImportText(e.target.value)}
                className="w-full rounded-lg bg-surface-container-low border-none font-mono text-body-sm focus:ring-2 focus:ring-primary"
              />
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setImportOpen(false)}
                  className="px-4 py-2 rounded-full text-label-lg text-on-surface-variant hover:bg-surface-container-low"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-full bg-primary text-on-primary text-label-lg hover:bg-primary-container"
                >
                  Proses Impor PO
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* PO Detail Modal */}
      {detailPo && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-on-surface/40 backdrop-blur-sm p-4">
          <div className="bg-surface-container-lowest rounded-xl floating-shadow w-full max-w-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="font-headline-sm text-headline-sm text-on-surface">{detailPo.po_number}</h3>
                <p className="text-body-sm text-on-surface-variant">
                  {detailPo.supplier_name} • {detailPo.incoterm}
                </p>
              </div>
              <button
                onClick={() => setDetailPo(null)}
                className="p-1.5 rounded-full text-on-surface-variant hover:bg-surface-container-low"
                type="button"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-3 p-3.5 rounded-xl bg-surface-container-low">
                <div>
                  <span className="text-label-sm text-on-surface-variant">Total Nilai PO</span>
                  <p className="font-title-md text-on-surface tabular-nums">
                    {formatCurrency(detailPo.total_amount, detailPo.currency)}
                  </p>
                </div>
                <div>
                  <span className="text-label-sm text-on-surface-variant">Status</span>
                  <p className="font-title-md text-primary">{detailPo.status}</p>
                </div>
              </div>
              <p className="font-label-lg text-on-surface font-semibold">Item Barang &amp; Kode HS</p>
              <div className="divide-y divide-outline-variant/25 rounded-xl border border-outline-variant/20">
                {(detailPo.items || []).map((it) => (
                  <div key={it.id} className="p-3 flex items-center justify-between text-body-sm">
                    <div>
                      <p className="font-medium text-on-surface">{it.description}</p>
                      <p className="text-on-surface-variant">
                        SKU: {it.sku} • HS Code: {it.hs_code || '-'}
                      </p>
                    </div>
                    <div className="text-right tabular-nums">
                      <p className="font-semibold text-on-surface">
                        {it.qty_shipped}/{it.qty_ordered} {it.unit}
                      </p>
                      <p className="text-on-surface-variant">
                        {formatCurrency(it.unit_price, detailPo.currency)} / {it.unit}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              {/* Lifecycle Actions: Revisi, Split PO, Rekonsiliasi Tutup, Batal */}
              {!['Closed', 'Cancelled'].includes(detailPo.status) && (
                <div className="pt-4 border-t border-outline-variant/20 space-y-3">
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setLifecycleMode('revise');
                        setLcForm({ incoterm: detailPo.incoterm, qty_ordered: detailPo.qty_ordered, split_qty: '', reason: '' });
                      }}
                      className="px-3.5 py-1.5 rounded-full bg-surface-container-low text-on-surface text-label-md hover:bg-surface-container"
                    >
                      Revisi PO (v{detailPo.version || 1})
                    </button>
                    {detailPo.qty_open > 1 && (
                      <button
                        type="button"
                        onClick={() => {
                          setLifecycleMode('split');
                          setLcForm({ incoterm: '', qty_ordered: '', split_qty: Math.floor(detailPo.qty_open / 2), reason: '' });
                        }}
                        className="px-3.5 py-1.5 rounded-full bg-primary-fixed text-on-primary-fixed-variant text-label-md hover:opacity-90"
                      >
                        Split PO
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        setLifecycleMode('close');
                        setLcForm({ incoterm: '', qty_ordered: '', split_qty: '', reason: 'Seluruh kuantitas & dokumen telah direkonsiliasi' });
                      }}
                      className="px-3.5 py-1.5 rounded-full bg-tertiary-fixed text-on-tertiary-fixed-variant text-label-md hover:opacity-90"
                    >
                      Tutup PO (Rekonsiliasi)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setLifecycleMode('cancel');
                        setLcForm({ incoterm: '', qty_ordered: '', split_qty: '', reason: '' });
                      }}
                      className="px-3.5 py-1.5 rounded-full bg-error-container text-on-error-container text-label-md hover:opacity-90"
                    >
                      Batalkan PO
                    </button>
                  </div>

                  {lifecycleMode && (
                    <form onSubmit={handleLifecycleSubmit} className="p-4 rounded-xl bg-surface-container-low space-y-3 border border-outline-variant/30">
                      <p className="font-label-lg text-on-surface font-semibold">
                        {lifecycleMode === 'revise' && 'Revisi PO Terkontrol (Optimistic Lock)'}
                        {lifecycleMode === 'split' && `Split PO (Sisa terbuka: ${detailPo.qty_open} ${detailPo.unit})`}
                        {lifecycleMode === 'close' && 'Konfirmasi Penutupan & Rekonsiliasi PO'}
                        {lifecycleMode === 'cancel' && 'Konfirmasi Pembatalan PO (Tindakan Berisiko)'}
                      </p>
                      {lifecycleMode === 'revise' && (
                        <div className="grid grid-cols-2 gap-2">
                          <input
                            placeholder="Incoterm"
                            value={lcForm.incoterm}
                            onChange={(e) => setLcForm({ ...lcForm, incoterm: e.target.value })}
                            className="rounded-lg bg-surface-container-lowest border-none text-body-sm"
                          />
                          <input
                            type="number"
                            min={detailPo.qty_shipped || 1}
                            placeholder="Kuantitas Baru"
                            value={lcForm.qty_ordered}
                            onChange={(e) => setLcForm({ ...lcForm, qty_ordered: e.target.value })}
                            className="rounded-lg bg-surface-container-lowest border-none text-body-sm"
                          />
                        </div>
                      )}
                      {lifecycleMode === 'split' && (
                        <input
                          type="number"
                          min="1"
                          max={detailPo.qty_open - 1}
                          required
                          placeholder="Jumlah dipindahkan ke PO turunan"
                          value={lcForm.split_qty}
                          onChange={(e) => setLcForm({ ...lcForm, split_qty: e.target.value })}
                          className="w-full rounded-lg bg-surface-container-lowest border-none text-body-sm"
                        />
                      )}
                      <input
                        required
                        placeholder="Alasan wajib (dicatat di jejak audit)..."
                        value={lcForm.reason}
                        onChange={(e) => setLcForm({ ...lcForm, reason: e.target.value })}
                        className="w-full rounded-lg bg-surface-container-lowest border-none text-body-sm"
                      />
                      <div className="flex justify-end gap-2">
                        <button type="button" onClick={() => setLifecycleMode(null)} className="px-3 py-1.5 text-label-md text-on-surface-variant">
                          Batal
                        </button>
                        <button
                          type="submit"
                          className={`px-4 py-1.5 rounded-full text-label-md ${
                            lifecycleMode === 'cancel' ? 'bg-error text-on-error' : 'bg-primary text-on-primary'
                          }`}
                        >
                          Konfirmasi Tindakan
                        </button>
                      </div>
                    </form>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
