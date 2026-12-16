import React, { useState, useEffect, useCallback } from 'react';
import { apiFetch, downloadFile, formatIDR, formatCurrency } from '../lib/api';
import { useToast } from '../context/ToastContext';

const COST_CATEGORIES = [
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
];

export default function WarehouseCostsPage({ focusSection = 'warehouse' }) {
  const { showToast } = useToast();

  const [receipts, setReceipts] = useState([]);
  const [grSummary, setGrSummary] = useState({ arrived_today: 0, waiting_unload: 0, completed: 0, discrepancy_or_damaged: 0 });
  const [costs, setCosts] = useState([]);
  const [costSummary, setCostSummary] = useState({
    total_estimated_idr: 0,
    total_actual_idr: 0,
    variance_idr: 0,
    variance_pct: 0,
    category_count: 0,
  });

  const [whFilter, setWhFilter] = useState('Semua Gudang');
  const [grModal, setGrModal] = useState(null);
  const [grForm, setGrForm] = useState({ qty_received: '', qty_damaged: 0, discrepancy_note: '', photo: null });

  const [apptModalOpen, setApptModalOpen] = useState(false);
  const [shipments, setShipments] = useState([]);
  const [apptForm, setApptForm] = useState({
    shipment_id: '',
    warehouse_name: 'Gudang Utama Cikarang',
    dock_slot: 'Dock A-03',
    unit_label: 'Koli',
    qty_expected: 500,
    discrepancy_note: 'Jadwal bongkar standar',
  });

  const [putawayModal, setPutawayModal] = useState(null);
  const [putawayForm, setPutawayForm] = useState({ putaway_location: 'RAK-A01-01', stock_status: 'Available', qc_release_note: '' });

  const [costModalOpen, setCostModalOpen] = useState(false);
  const [costForm, setCostForm] = useState({
    shipment_id: 'SHP-2025-0842',
    category: 'Demurrage',
    vendor_name: 'Maersk Line Indonesia',
    currency: 'USD',
    estimated_amount: 0,
    actual_amount: 500,
    doc_status: 'Lengkap (Invoice)',
    payment_status: 'Menunggu Persetujuan',
  });

  const loadAll = useCallback(async () => {
    try {
      const grParams = whFilter !== 'Semua Gudang' ? `?warehouse=${encodeURIComponent(whFilter)}` : '';
      const [grRes, costRes] = await Promise.all([apiFetch(`/receipts${grParams}`), apiFetch('/costs')]);
      setReceipts(grRes.data || []);
      setGrSummary(grRes.summary || grSummary);
      setCosts(costRes.data || []);
      setCostSummary(costRes.summary || costSummary);
    } catch (err) {
      showToast(err.message, 'error');
    }
  }, [whFilter, showToast]);

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  useEffect(() => {
    if (focusSection === 'costs') {
      const el = document.getElementById('section-cost-title');
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [focusSection]);

  const openGrModal = (gr) => {
    setGrModal(gr);
    setGrForm({
      qty_received: gr.qty_received || gr.qty_expected,
      qty_damaged: gr.qty_damaged || 0,
      discrepancy_note: gr.discrepancy_note || '',
      photo: null,
    });
  };

  const handleSaveGr = async (e) => {
    e.preventDefault();
    if (!grModal) return;
    try {
      const fd = new FormData();
      fd.append('qty_received', String(grForm.qty_received));
      fd.append('qty_damaged', String(grForm.qty_damaged || 0));
      fd.append('discrepancy_note', grForm.discrepancy_note || '');
      if (grForm.photo) fd.append('photo', grForm.photo);

      await apiFetch(`/receipts/${grModal.id}/record`, { method: 'PATCH', body: fd });
      setGrModal(null);
      showToast(`Penerimaan ${grModal.gr_number} berhasil dicatat!`);
      loadAll();
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  const handleCreateCost = async (e) => {
    e.preventDefault();
    try {
      await apiFetch('/costs', { method: 'POST', body: costForm });
      setCostModalOpen(false);
      showToast('Biaya baru berhasil dicatat ke landed cost!');
      loadAll();
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  const openApptModal = async () => {
    setApptModalOpen(true);
    try {
      const res = await apiFetch('/shipments');
      setShipments(res.data || []);
      if (res.data?.length && !apptForm.shipment_id) {
        setApptForm((f) => ({ ...f, shipment_id: res.data[0].id }));
      }
    } catch {
      // ignore
    }
  };

  const handleCreateAppointment = async (e) => {
    e.preventDefault();
    try {
      const res = await apiFetch('/receipts', { method: 'POST', body: apptForm });
      setApptModalOpen(false);
      showToast(`Appointment ${res.data.gr_number} berhasil dijadwalkan di ${res.data.warehouse_name}!`);
      loadAll();
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  const handleConfirmPutaway = async (e) => {
    e.preventDefault();
    if (!putawayModal) return;
    try {
      await apiFetch(`/receipts/${putawayModal.id}/putaway`, {
        method: 'PATCH',
        body: putawayForm,
      });
      setPutawayModal(null);
      showToast(`Putaway ${putawayModal.gr_number} dikonfirmasi (${putawayForm.stock_status})!`);
      loadAll();
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  const handleMarkPaid = async (cost) => {
    try {
      await apiFetch(`/costs/${cost.id}/payment`, {
        method: 'PATCH',
        body: { payment_status: 'Lunas', doc_status: cost.doc_status },
      });
      showToast(`Biaya ${cost.category} ditandai Lunas.`);
      loadAll();
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  const grStatusPill = (st) => {
    if (st.startsWith('Sesuai')) {
      return {
        bg: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-300',
        dot: 'status-dot status-dot-sm dot-emerald',
      };
    }
    if (st.startsWith('Rusak')) {
      return {
        bg: 'bg-red-100 text-red-700 dark:bg-red-500/20 dark:text-red-300',
        dot: 'status-dot status-dot-sm dot-red',
      };
    }
    if (st.startsWith('Selisih')) {
      return {
        bg: 'bg-amber-100 text-amber-800 dark:bg-amber-500/20 dark:text-amber-300',
        dot: 'status-dot status-dot-sm dot-amber',
      };
    }
    return {
      bg: 'bg-primary-fixed text-on-primary-fixed-variant',
      dot: 'status-dot status-dot-sm dot-primary',
    };
  };

  const payPill = (st) => {
    if (st === 'Lunas') {
      return {
        bg: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-300',
        dot: 'status-dot status-dot-sm dot-emerald',
      };
    }
    if (st === 'Belum Dibayar') {
      return {
        bg: 'bg-red-100 text-red-700 dark:bg-red-500/20 dark:text-red-300',
        dot: 'status-dot status-dot-sm dot-red',
      };
    }
    if (st === 'Menunggu Persetujuan') {
      return {
        bg: 'bg-amber-100 text-amber-800 dark:bg-amber-500/20 dark:text-amber-300',
        dot: 'status-dot status-dot-sm dot-amber',
      };
    }
    return {
      bg: 'bg-primary-fixed text-on-primary-fixed-variant',
      dot: 'status-dot status-dot-sm dot-primary',
    };
  };

  return (
    <div className="flex flex-col gap-8">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-headline-md font-headline-md text-on-surface">
            Penerimaan Gudang &amp; Pengelolaan Biaya
          </h1>
          <p className="text-body-md text-on-surface-variant mt-1">
            Pantau pencatatan barang tiba (Goods Receipt) dan rekonsiliasi biaya landed cost secara real-time.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={openApptModal}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-inverse-surface text-inverse-on-surface dark:bg-primary-container dark:text-on-primary-container text-label-lg hover:opacity-90 active:scale-95 transition-all"
            type="button"
          >
            <span className="material-symbols-outlined text-[18px]">event_available</span>
            <span>Jadwalkan Bongkar</span>
          </button>
          <button
            onClick={() => setCostModalOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary text-on-primary text-label-lg hover:bg-primary-container active:scale-95 transition-all"
            type="button"
          >
            <span className="material-symbols-outlined text-[18px]">add</span>
            <span>Catat Biaya</span>
          </button>
          <button
            onClick={() => downloadFile('/costs/export/csv', 'landed-cost-report.csv')}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-surface-container-lowest text-on-surface text-label-lg ambient-card hover:bg-surface-container-low active:scale-95 transition-all"
            type="button"
          >
            <span className="material-symbols-outlined text-[18px]">download</span>
            <span>Ekspor Laporan</span>
          </button>
        </div>
      </div>

      {/* BAGIAN 1: PENERIMAAN GUDANG (GOODS RECEIPT) */}
      <section aria-labelledby="section-gr-title" className="flex flex-col gap-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-primary-fixed flex items-center justify-center text-on-primary-fixed-variant">
              <span className="material-symbols-outlined text-[20px]">inventory_2</span>
            </div>
            <h2 className="text-headline-sm font-headline-sm text-on-surface" id="section-gr-title">
              1. Penerimaan Gudang (Goods Receipt)
            </h2>
          </div>
          <select
            value={whFilter}
            onChange={(e) => setWhFilter(e.target.value)}
            className="rounded-full bg-surface-container-lowest border-none text-label-md text-on-surface ambient-card px-4 py-1.5 focus:ring-2 focus:ring-primary"
          >
            <option value="Semua Gudang">Semua Gudang</option>
            <option value="Gudang Utama Cikarang">Gudang Utama Cikarang</option>
            <option value="Gudang Tanjung Perak, SBY">Gudang Tanjung Perak, SBY</option>
            <option value="Gudang Marunda, JKT">Gudang Marunda, JKT</option>
          </select>
        </div>

        {/* 4 Summary Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          <div className="p-5 rounded-xl bg-primary-container text-on-primary-container flex flex-col justify-between gap-4">
            <div className="flex items-center justify-between">
              <span className="text-label-lg opacity-90">Total Jadwal Penerimaan</span>
              <span className="material-symbols-outlined text-[22px] opacity-80">local_shipping</span>
            </div>
            <div>
              <div className="text-headline-lg font-headline-lg tabular-nums">{grSummary.arrived_today}</div>
              <div className="text-body-sm opacity-85 mt-1">Kontainer tiba di pelabuhan &amp; gudang</div>
            </div>
          </div>

          <div className="p-5 rounded-xl bg-secondary-container text-on-secondary-container flex flex-col justify-between gap-4">
            <div className="flex items-center justify-between">
              <span className="text-label-lg opacity-90">Menunggu Bongkar</span>
              <span className="material-symbols-outlined text-[22px] opacity-80">hourglass_top</span>
            </div>
            <div>
              <div className="text-headline-lg font-headline-lg tabular-nums">{grSummary.waiting_unload}</div>
              <div className="text-body-sm opacity-85 mt-1">Antrean dock Gudang Cikarang &amp; Marunda</div>
            </div>
          </div>

          <div className="p-5 rounded-xl bg-tertiary-container text-on-tertiary-container flex flex-col justify-between gap-4">
            <div className="flex items-center justify-between">
              <span className="text-label-lg opacity-90">Selesai Diterima</span>
              <span className="material-symbols-outlined text-[22px] opacity-80">check_circle</span>
            </div>
            <div>
              <div className="text-headline-lg font-headline-lg tabular-nums">{grSummary.completed}</div>
              <div className="text-body-sm opacity-85 mt-1">GR terverifikasi lengkap</div>
            </div>
          </div>

          <div className="p-5 rounded-xl bg-surface-container-lowest text-on-surface ambient-card flex flex-col justify-between gap-4">
            <div className="flex items-center justify-between">
              <span className="text-label-lg text-on-surface-variant">Selisih / Kerusakan</span>
              <span className="material-symbols-outlined text-[22px] text-secondary">report_problem</span>
            </div>
            <div>
              <div className="text-headline-lg font-headline-lg text-on-surface tabular-nums">
                {grSummary.discrepancy_or_damaged}
              </div>
              <div className="text-body-sm text-secondary mt-1">Perlu berita acara &amp; klaim asuransi</div>
            </div>
          </div>
        </div>

        {/* GR Table */}
        <div className="bg-surface-container-lowest rounded-xl ambient-card overflow-hidden">
          <div className="p-5 flex items-center justify-between">
            <h3 className="text-title-md font-title-md text-on-surface">
              Daftar Pencatatan Penerimaan (Goods Receipt)
            </h3>
            <span className="text-label-md text-on-surface-variant">{receipts.length} catatan GR</span>
          </div>
          {/* Mobile Field Operator Card List (< md) */}
          <div className="md:hidden divide-y divide-outline-variant/20">
            {receipts.map((gr) => {
              const pill = grStatusPill(gr.discrepancy_status);
              return (
                <div key={gr.id} className="p-4 flex flex-col gap-3">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="font-title-md text-on-surface font-semibold">{gr.gr_number}</div>
                      <div className="text-body-sm text-on-surface-variant">
                        {gr.shipment_number} • {gr.po_number}
                      </div>
                    </div>
                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-label-sm font-medium shrink-0 ${pill.bg}`}>
                      <span className={pill.dot} />
                      {gr.discrepancy_status}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-body-sm bg-surface-container-low/70 rounded-lg p-2.5">
                    <div>
                      <span className="text-label-sm text-on-surface-variant block">Gudang &amp; Dock</span>
                      <span className="text-on-surface font-medium">{gr.warehouse_name}</span>
                    </div>
                    <div className="text-right tabular-nums">
                      <span className="text-label-sm text-on-surface-variant block">Kuantitas</span>
                      <span className="text-on-surface font-semibold">
                        {Number(gr.qty_received).toLocaleString('id-ID')} / {Number(gr.qty_expected).toLocaleString('id-ID')} {gr.unit_label}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setPutawayModal(gr);
                        setPutawayForm({
                          putaway_location: gr.putaway_location || 'RAK-A01-01',
                          stock_status: gr.qty_damaged > 0 ? 'Quarantine' : 'Available',
                          qc_release_note: '',
                        });
                      }}
                      className="px-3.5 py-2 rounded-full bg-surface-container-low text-on-surface text-label-md"
                    >
                      Putaway ({gr.stock_status || 'Pending'})
                    </button>
                    <button
                      type="button"
                      onClick={() => openGrModal(gr)}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-primary text-on-primary text-label-md"
                    >
                      <span className="material-symbols-outlined text-[16px]">add_a_photo</span>
                      <span>Catat GR</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-surface-container-low/60 text-label-md text-on-surface-variant">
                  <th className="py-3.5 px-5">Nomor GR</th>
                  <th className="py-3.5 px-4">Nomor Shipment &amp; PO</th>
                  <th className="py-3.5 px-4">Gudang Tujuan</th>
                  <th className="py-3.5 px-4">Kuantitas (Diterima / Diharapkan)</th>
                  <th className="py-3.5 px-4">Status Selisih / Kerusakan</th>
                  <th className="py-3.5 px-5 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant/25 text-body-md">
                {receipts.map((gr) => {
                  const pill = grStatusPill(gr.discrepancy_status);
                  const needsRecord = gr.discrepancy_status === 'Menunggu Bongkar' || gr.discrepancy_status.startsWith('Selisih');
                  return (
                    <tr key={gr.id} className="hover:bg-surface-container-low/40 transition-colors">
                      <td className="py-4 px-5 font-semibold text-on-surface">
                        {gr.gr_number}
                        {gr.photo_path && (
                          <a
                            href={gr.photo_path}
                            target="_blank"
                            rel="noreferrer"
                            className="block text-label-sm text-primary hover:underline font-normal"
                          >
                            Lihat foto bukti
                          </a>
                        )}
                      </td>
                      <td className="py-4 px-4">
                        <div className="text-on-surface font-medium">{gr.shipment_number}</div>
                        <div className="text-body-sm text-on-surface-variant">{gr.po_number}</div>
                      </td>
                      <td className="py-4 px-4 text-on-surface">
                        <div>{gr.warehouse_name}</div>
                        <div className="text-body-sm text-on-surface-variant">
                          {gr.dock_slot || 'Dock A-01'} {gr.putaway_location ? `• Rak: ${gr.putaway_location}` : ''}
                        </div>
                      </td>
                      <td className="py-4 px-4 tabular-nums">
                        <span className={`font-semibold ${gr.qty_received < gr.qty_expected && gr.qty_received > 0 ? 'text-secondary' : 'text-on-surface'}`}>
                          {Number(gr.qty_received).toLocaleString('id-ID')}
                        </span>
                        <span className="text-on-surface-variant">
                          {' '}/ {Number(gr.qty_expected).toLocaleString('id-ID')} {gr.unit_label}
                        </span>
                      </td>
                      <td className="py-4 px-4">
                        <div className="flex flex-col items-start gap-1">
                          <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-label-sm font-medium ${pill.bg}`}>
                            <span className={pill.dot} />
                            {gr.discrepancy_status}
                          </span>
                          <span className="text-label-sm text-on-surface-variant">
                            Stok: <strong className="text-on-surface">{gr.stock_status || 'Pending'}</strong>
                          </span>
                        </div>
                      </td>
                      <td className="py-4 px-5 text-right">
                        <div className="inline-flex flex-wrap justify-end gap-2">
                          <button
                            onClick={() => {
                              setPutawayModal(gr);
                              setPutawayForm({
                                putaway_location: gr.putaway_location || 'RAK-A01-01',
                                stock_status: gr.qty_damaged > 0 ? 'Quarantine' : 'Available',
                                qc_release_note: '',
                              });
                            }}
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-surface-container-low text-on-surface text-label-sm hover:bg-surface-container"
                            type="button"
                          >
                            <span className="material-symbols-outlined text-[15px]">shelves</span>
                            <span>Putaway</span>
                          </button>
                          <button
                            onClick={() => openGrModal(gr)}
                            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-label-md active:scale-95 transition-all ${
                              needsRecord
                                ? 'bg-primary text-on-primary hover:bg-primary-container'
                                : 'bg-surface-container-low text-primary hover:bg-primary-fixed'
                            }`}
                            type="button"
                          >
                            <span className="material-symbols-outlined text-[16px]">add_a_photo</span>
                            <span>Catat GR</span>
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* BAGIAN 2: PENGELOLAAN BIAYA & LANDED COST */}
      <section aria-labelledby="section-cost-title" className="flex flex-col gap-5 pb-8">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-secondary-fixed flex items-center justify-center text-on-secondary-fixed-variant">
              <span className="material-symbols-outlined text-[20px]">payments</span>
            </div>
            <h2 className="text-headline-sm font-headline-sm text-on-surface" id="section-cost-title">
              2. Pengelolaan Biaya &amp; Landed Cost
            </h2>
          </div>
          <span className="text-label-md text-on-surface-variant">
            {costSummary.category_count} Kategori Biaya Aktif
          </span>
        </div>

        {/* Comparison Cards: Estimasi vs Aktual vs Selisih */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-5 rounded-xl bg-surface-container-lowest ambient-card flex flex-col justify-between gap-3">
            <div className="flex items-center justify-between">
              <span className="text-label-lg text-on-surface-variant">Total Estimasi Biaya</span>
              <span className="material-symbols-outlined text-[20px] text-primary">calculate</span>
            </div>
            <div className="text-headline-md font-headline-md text-on-surface tabular-nums">
              {formatIDR(costSummary.total_estimated_idr)}
            </div>
            <div className="text-body-sm text-on-surface-variant">Berdasarkan anggaran awal shipment</div>
          </div>

          <div className="p-5 rounded-xl bg-inverse-surface text-inverse-on-surface flex flex-col justify-between gap-3">
            <div className="flex items-center justify-between">
              <span className="text-label-lg opacity-80">Total Biaya Aktual</span>
              <span className="material-symbols-outlined text-[20px] opacity-80">receipt</span>
            </div>
            <div className="text-headline-md font-headline-md tabular-nums">
              {formatIDR(costSummary.total_actual_idr)}
            </div>
            <div className="text-body-sm opacity-75">Termasuk biaya tambahan pelabuhan &amp; bea</div>
          </div>

          <div className="p-5 rounded-xl bg-surface-container-lowest ambient-card flex flex-col justify-between gap-3">
            <div className="flex items-center justify-between">
              <span className="text-label-lg text-on-surface-variant">Indikator Selisih (Varians)</span>
              <span className="px-2.5 py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed-variant text-label-sm tabular-nums">
                {costSummary.variance_pct >= 0 ? `+${costSummary.variance_pct}%` : `${costSummary.variance_pct}%`}
              </span>
            </div>
            <div className="text-headline-md font-headline-md text-secondary tabular-nums">
              {costSummary.variance_idr >= 0 ? '+' : ''}
              {formatIDR(costSummary.variance_idr)}
            </div>
            <div className="text-body-sm text-on-surface-variant">
              Melebihi estimasi (Demurrage, Detention &amp; Storage)
            </div>
          </div>
        </div>

        {/* Table: Rincian Biaya per Kategori */}
        <div className="bg-surface-container-lowest rounded-xl ambient-card overflow-hidden">
          <div className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <h3 className="text-title-md font-title-md text-on-surface">
              Rincian Biaya per Kategori (Landed Cost)
            </h3>
            <span className="text-label-md text-on-surface-variant">{costs.length} Transaksi Biaya</span>
          </div>
          {/* Mobile Landed Cost Cards (< md) */}
          <div className="md:hidden divide-y divide-outline-variant/20">
            {costs.map((c) => (
              <div key={c.id} className="p-4 flex flex-col gap-2">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="font-title-md text-on-surface font-semibold">{c.category}</div>
                    <div className="text-body-sm text-on-surface-variant">{c.vendor_name} • {c.shipment_number || '-'}</div>
                  </div>
                  {(() => {
                    const pp = payPill(c.payment_status);
                    return (
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-label-sm font-medium shrink-0 ${pp.bg}`}>
                        <span className={pp.dot} />
                        {c.payment_status}
                      </span>
                    );
                  })()}
                </div>
                <div className="flex items-center justify-between bg-surface-container-low/70 rounded-lg px-3 py-2 text-body-sm">
                  <span className="font-semibold text-on-surface tabular-nums">{formatCurrency(c.actual_amount, c.currency)}</span>
                  <span className="text-on-surface-variant">{c.doc_status}</span>
                </div>
                {c.payment_status !== 'Lunas' && (
                  <div className="flex justify-end">
                    <button
                      type="button"
                      onClick={() => handleMarkPaid(c)}
                      className="px-3.5 py-1.5 rounded-full bg-primary text-on-primary text-label-sm"
                    >
                      Setujui &amp; Lunasi
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-surface-container-low/60 text-label-md text-on-surface-variant">
                  <th className="py-3.5 px-5">Kategori Biaya</th>
                  <th className="py-3.5 px-4">Vendor &amp; Shipment</th>
                  <th className="py-3.5 px-4">Mata Uang &amp; Nilai</th>
                  <th className="py-3.5 px-4">Status Dokumen Pendukung</th>
                  <th className="py-3.5 px-5 text-right">Status Pembayaran</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant/25 text-body-md">
                {costs.map((c) => (
                  <tr key={c.id} className="hover:bg-surface-container-low/40 transition-colors">
                    <td className="py-3.5 px-5 font-semibold text-on-surface">{c.category}</td>
                    <td className="py-3.5 px-4">
                      <div className="text-on-surface-variant">{c.vendor_name}</div>
                      <div className="text-body-sm text-primary">{c.shipment_number || '-'}</div>
                    </td>
                    <td className="py-3.5 px-4 font-medium text-on-surface tabular-nums">
                      {formatCurrency(c.actual_amount, c.currency)}
                    </td>
                    <td className="py-3.5 px-4">
                      <span
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-label-sm font-medium ${
                          c.doc_status.startsWith('Lengkap')
                            ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-300'
                            : c.doc_status.includes('Kurang')
                            ? 'bg-red-100 text-red-700 dark:bg-red-500/20 dark:text-red-300'
                            : 'bg-amber-100 text-amber-800 dark:bg-amber-500/20 dark:text-amber-300'
                        }`}
                      >
                        <span
                          className={
                            c.doc_status.startsWith('Lengkap')
                              ? 'status-dot status-dot-sm dot-emerald'
                              : c.doc_status.includes('Kurang')
                              ? 'status-dot status-dot-sm dot-red'
                              : 'status-dot status-dot-sm dot-amber'
                          }
                        />
                        {c.doc_status}
                      </span>
                    </td>
                    <td className="py-3.5 px-5 text-right">
                      <div className="inline-flex items-center gap-2">
                        {(() => {
                          const pp = payPill(c.payment_status);
                          return (
                            <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-label-sm font-medium ${pp.bg}`}>
                              <span className={pp.dot} />
                              {c.payment_status}
                            </span>
                          );
                        })()}
                        {c.payment_status !== 'Lunas' && (
                          <button
                            type="button"
                            onClick={() => handleMarkPaid(c)}
                            className="px-2.5 py-1 rounded-full bg-surface-container-low text-primary text-label-sm hover:bg-primary-fixed"
                            title="Setujui & Tandai Lunas (Finance/Admin)"
                          >
                            Lunasi
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Modal: Catat Penerimaan / Unggah Foto */}
      {grModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-on-surface/40 backdrop-blur-sm p-4">
          <div className="bg-surface-container-lowest rounded-xl floating-shadow w-full max-w-md p-6 flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <h3 className="text-headline-sm font-headline-sm text-on-surface">Catat Penerimaan Gudang</h3>
              <button
                onClick={() => setGrModal(null)}
                className="p-1.5 rounded-full text-on-surface-variant hover:bg-surface-container-low"
                type="button"
              >
                <span className="material-symbols-outlined text-[20px]">close</span>
              </button>
            </div>
            <div className="p-3 rounded-lg bg-surface-container-low text-body-sm text-on-surface-variant">
              Nomor GR: <strong className="text-on-surface">{grModal.gr_number}</strong> • Shipment:{' '}
              <strong className="text-on-surface">{grModal.shipment_number}</strong> (Diharapkan:{' '}
              {grModal.qty_expected} {grModal.unit_label})
            </div>
            <form onSubmit={handleSaveGr} className="flex flex-col gap-3">
              <label className="flex flex-col gap-1">
                <span className="text-label-md text-on-surface">Kuantitas Diterima ({grModal.unit_label})</span>
                <input
                  type="number"
                  min="0"
                  required
                  value={grForm.qty_received}
                  onChange={(e) => setGrForm({ ...grForm, qty_received: e.target.value })}
                  className="rounded-lg border-outline-variant bg-surface-container-lowest text-body-md focus:ring-primary focus:border-primary"
                />
              </label>
              <label className="flex flex-col gap-1">
                <span className="text-label-md text-on-surface">Kuantitas Rusak (Jika ada)</span>
                <input
                  type="number"
                  min="0"
                  value={grForm.qty_damaged}
                  onChange={(e) => setGrForm({ ...grForm, qty_damaged: e.target.value })}
                  className="rounded-lg border-outline-variant bg-surface-container-lowest text-body-md focus:ring-primary focus:border-primary"
                />
              </label>
              <label className="flex flex-col gap-1">
                <span className="text-label-md text-on-surface">Catatan Kondisi / Berita Acara</span>
                <textarea
                  rows={2}
                  value={grForm.discrepancy_note}
                  onChange={(e) => setGrForm({ ...grForm, discrepancy_note: e.target.value })}
                  className="rounded-lg border-outline-variant bg-surface-container-lowest text-body-md focus:ring-primary focus:border-primary"
                />
              </label>
              <label className="flex flex-col gap-1">
                <span className="text-label-md text-on-surface">Unggah Foto Bukti / Kerusakan</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => setGrForm({ ...grForm, photo: e.target.files?.[0] || null })}
                  className="text-body-sm text-on-surface-variant file:mr-3 file:py-1.5 file:px-3 file:rounded-full file:border-0 file:bg-primary-fixed file:text-on-primary-fixed-variant"
                />
              </label>
              <div className="flex items-center justify-end gap-2 mt-2">
                <button
                  onClick={() => setGrModal(null)}
                  className="px-4 py-2 rounded-full text-label-lg text-on-surface-variant hover:bg-surface-container-low"
                  type="button"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-full bg-primary text-on-primary text-label-lg hover:bg-primary-container active:scale-95 transition-all"
                >
                  Simpan Penerimaan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal: Catat Biaya Baru */}
      {costModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-on-surface/40 backdrop-blur-sm p-4">
          <div className="bg-surface-container-lowest rounded-xl floating-shadow w-full max-w-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-headline-sm text-on-surface">Catat Biaya Landed Cost</h3>
              <button
                onClick={() => setCostModalOpen(false)}
                className="p-1.5 rounded-full text-on-surface-variant hover:bg-surface-container-low"
                type="button"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <form onSubmit={handleCreateCost} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-label-md text-on-surface-variant mb-1">Kategori Biaya</label>
                <select
                  value={costForm.category}
                  onChange={(e) => setCostForm({ ...costForm, category: e.target.value })}
                  className="w-full rounded-lg bg-surface-container-low border-none text-body-md"
                >
                  {COST_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-label-md text-on-surface-variant mb-1">Nomor Shipment</label>
                <input
                  value={costForm.shipment_id}
                  onChange={(e) => setCostForm({ ...costForm, shipment_id: e.target.value })}
                  className="w-full rounded-lg bg-surface-container-low border-none text-body-md"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-label-md text-on-surface-variant mb-1">Vendor / Penyedia</label>
                <input
                  required
                  value={costForm.vendor_name}
                  onChange={(e) => setCostForm({ ...costForm, vendor_name: e.target.value })}
                  className="w-full rounded-lg bg-surface-container-low border-none text-body-md"
                />
              </div>
              <div>
                <label className="block text-label-md text-on-surface-variant mb-1">Mata Uang</label>
                <select
                  value={costForm.currency}
                  onChange={(e) => setCostForm({ ...costForm, currency: e.target.value })}
                  className="w-full rounded-lg bg-surface-container-low border-none text-body-md"
                >
                  <option value="IDR">IDR</option>
                  <option value="USD">USD</option>
                  <option value="EUR">EUR</option>
                </select>
              </div>
              <div>
                <label className="block text-label-md text-on-surface-variant mb-1">Nilai Aktual</label>
                <input
                  type="number"
                  required
                  value={costForm.actual_amount}
                  onChange={(e) => setCostForm({ ...costForm, actual_amount: Number(e.target.value) })}
                  className="w-full rounded-lg bg-surface-container-low border-none text-body-md"
                />
              </div>
              <div>
                <label className="block text-label-md text-on-surface-variant mb-1">Estimasi Awal</label>
                <input
                  type="number"
                  value={costForm.estimated_amount}
                  onChange={(e) => setCostForm({ ...costForm, estimated_amount: Number(e.target.value) })}
                  className="w-full rounded-lg bg-surface-container-low border-none text-body-md"
                />
              </div>
              <div>
                <label className="block text-label-md text-on-surface-variant mb-1">Status Pembayaran</label>
                <select
                  value={costForm.payment_status}
                  onChange={(e) => setCostForm({ ...costForm, payment_status: e.target.value })}
                  className="w-full rounded-lg bg-surface-container-low border-none text-body-md"
                >
                  <option value="Belum Dibayar">Belum Dibayar</option>
                  <option value="Menunggu Persetujuan">Menunggu Persetujuan</option>
                  <option value="Dijadwalkan">Dijadwalkan</option>
                  <option value="Lunas">Lunas</option>
                </select>
              </div>
              <div className="sm:col-span-2 flex justify-end gap-2 mt-2">
                <button
                  type="button"
                  onClick={() => setCostModalOpen(false)}
                  className="px-4 py-2 rounded-full text-label-lg text-on-surface-variant hover:bg-surface-container-low"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-full bg-primary text-on-primary text-label-lg hover:bg-primary-container"
                >
                  Simpan Biaya
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
      {/* Modal: Jadwalkan Penerimaan (Dock Appointment KF-11) */}
      {apptModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-on-surface/40 backdrop-blur-sm p-4">
          <div className="bg-surface-container-lowest rounded-xl floating-shadow w-full max-w-md p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-headline-sm text-on-surface">Jadwalkan Penerimaan Gudang</h3>
              <button type="button" onClick={() => setApptModalOpen(false)} className="p-1 rounded-lg hover:bg-surface-container-low">
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <form onSubmit={handleCreateAppointment} className="space-y-3">
              <div>
                <label className="block text-label-md text-on-surface-variant mb-1">Shipment</label>
                <select required value={apptForm.shipment_id} onChange={(e) => setApptForm({ ...apptForm, shipment_id: e.target.value })} className="w-full rounded-lg bg-surface-container-low border-none text-body-md">
                  {shipments.map((s) => (
                    <option key={s.id} value={s.id}>{s.shipment_number} — {s.supplier_name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-label-md text-on-surface-variant mb-1">Gudang Tujuan</label>
                <select value={apptForm.warehouse_name} onChange={(e) => setApptForm({ ...apptForm, warehouse_name: e.target.value })} className="w-full rounded-lg bg-surface-container-low border-none text-body-md">
                  <option value="Gudang Utama Cikarang">Gudang Utama Cikarang</option>
                  <option value="Gudang Tanjung Perak, SBY">Gudang Tanjung Perak, SBY</option>
                  <option value="Gudang Marunda, JKT">Gudang Marunda, JKT</option>
                  <option value="Gudang KBN Cakung">Gudang KBN Cakung</option>
                </select>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <input required placeholder="Slot Dock (mis: Dock A-03)" value={apptForm.dock_slot} onChange={(e) => setApptForm({ ...apptForm, dock_slot: e.target.value })} className="rounded-lg bg-surface-container-low border-none text-body-md" />
                <input required type="number" min="1" placeholder="Qty Diharapkan" value={apptForm.qty_expected} onChange={(e) => setApptForm({ ...apptForm, qty_expected: Number(e.target.value) })} className="rounded-lg bg-surface-container-low border-none text-body-md" />
              </div>
              <input placeholder="Satuan (Koli/Palet/Karton/Drum)" value={apptForm.unit_label} onChange={(e) => setApptForm({ ...apptForm, unit_label: e.target.value })} className="w-full rounded-lg bg-surface-container-low border-none text-body-md" />
              <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={() => setApptModalOpen(false)} className="px-4 py-2 rounded-full text-on-surface-variant">Batal</button>
                <button type="submit" className="px-5 py-2 rounded-full bg-primary text-on-primary">Simpan Appointment</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal: Konfirmasi Putaway & Karantina (KF-16) */}
      {putawayModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-on-surface/40 backdrop-blur-sm p-4">
          <div className="bg-surface-container-lowest rounded-xl floating-shadow w-full max-w-md p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-headline-sm text-on-surface">Konfirmasi Putaway &amp; Status Stok</h3>
              <button type="button" onClick={() => setPutawayModal(null)} className="p-1 rounded-lg hover:bg-surface-container-low">
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <p className="text-body-sm text-on-surface-variant mb-3">
              GR: <strong className="text-on-surface">{putawayModal.gr_number}</strong> • Kerusakan tercatat: {putawayModal.qty_damaged || 0}
            </p>
            <form onSubmit={handleConfirmPutaway} className="space-y-3">
              <div>
                <label className="block text-label-md text-on-surface-variant mb-1">Lokasi Rak / Zona Penyimpanan</label>
                <input required value={putawayForm.putaway_location} onChange={(e) => setPutawayForm({ ...putawayForm, putaway_location: e.target.value })} className="w-full rounded-lg bg-surface-container-low border-none text-body-md" />
              </div>
              <div>
                <label className="block text-label-md text-on-surface-variant mb-1">Status Stok Gudang</label>
                <select value={putawayForm.stock_status} onChange={(e) => setPutawayForm({ ...putawayForm, stock_status: e.target.value })} className="w-full rounded-lg bg-surface-container-low border-none text-body-md">
                  <option value="Available">Available (Siap Pakai)</option>
                  <option value="Quarantine">Quarantine (Inspeksi QC)</option>
                  <option value="Blocked">Blocked (Ditahan)</option>
                  <option value="Damaged">Damaged (Rusak)</option>
                </select>
              </div>
              {putawayModal.qty_damaged > 0 && putawayForm.stock_status === 'Available' && (
                <div>
                  <label className="block text-label-md text-secondary mb-1">Catatan Pelepasan QC (Wajib karena ada kerusakan)</label>
                  <input required value={putawayForm.qc_release_note} onChange={(e) => setPutawayForm({ ...putawayForm, qc_release_note: e.target.value })} placeholder="Nomor berita acara pelepasan QC..." className="w-full rounded-lg bg-surface-container-low border-none text-body-md" />
                </div>
              )}
              <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={() => setPutawayModal(null)} className="px-4 py-2 rounded-full text-on-surface-variant">Batal</button>
                <button type="submit" className="px-5 py-2 rounded-full bg-primary text-on-primary">Konfirmasi Putaway</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
