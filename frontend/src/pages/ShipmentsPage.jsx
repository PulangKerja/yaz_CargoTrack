import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { apiFetch, downloadFile, formatDateID } from '../lib/api';
import { useToast } from '../context/ToastContext';

export default function ShipmentsPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { showToast } = useToast();

  const [shipments, setShipments] = useState([]);
  const [summary, setSummary] = useState({
    total: 0,
    in_transit: 0,
    in_transit_sea: 0,
    in_transit_air: 0,
    held_or_exception: 0,
    arriving_this_week: 0,
  });
  const [loading, setLoading] = useState(true);

  const [filters, setFilters] = useState({
    jenis: 'all',
    moda: 'all',
    status: searchParams.get('status') || 'all',
    range: 'all',
    delayed: searchParams.get('delayed') === 'true',
    search: searchParams.get('q') || '',
  });

  const loadShipments = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (filters.jenis !== 'all') params.set('jenis', filters.jenis);
      if (filters.moda !== 'all') params.set('moda', filters.moda);
      if (filters.status !== 'all') params.set('status', filters.status);
      if (filters.range !== 'all') params.set('range', filters.range);
      if (filters.delayed) params.set('delayed', 'true');
      if (filters.search) params.set('search', filters.search);
      const res = await apiFetch(`/shipments?${params.toString()}`);
      setShipments(res.data || []);
      setSummary(res.summary || summary);
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setLoading(false);
    }
  }, [filters, showToast]);

  useEffect(() => {
    loadShipments();
  }, [loadShipments]);

  const statusPillStyle = (status) => {
    if (status === 'Tertahan' || status === 'Customs Hold' || status === 'Cancelled') {
      return {
        bg: 'bg-red-100 text-red-700 dark:bg-red-500/20 dark:text-red-300',
        dot: 'status-dot status-dot-sm dot-red',
      };
    }
    if (status === 'Goods Received' || status === 'Closed' || status === 'Customs Cleared') {
      return {
        bg: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-300',
        dot: 'status-dot status-dot-sm dot-emerald',
      };
    }
    if (status === 'Customs In Progress' || status === 'Arrived') {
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
    <div className="flex flex-col gap-6">
      {/* 1) Page Header */}
      <section className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex flex-col gap-1">
          <h1 className="font-headline-md text-headline-md text-on-surface font-bold tracking-tight">
            Daftar &amp; Pelacakan Shipment
          </h1>
          <p className="font-body-md text-body-md text-on-surface-variant">
            Pantau pergerakan kargo impor dan ekspor, status kontainer, serta deviasi jadwal secara real-time.
          </p>
        </div>
        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={() => downloadFile('/shipments/export/csv', 'shipments-tracking.csv')}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-surface-container-lowest text-on-surface text-label-lg font-label-lg ambient-card hover:bg-surface-container-low active:scale-95 transition-all"
            type="button"
          >
            <span className="material-symbols-outlined text-[18px]">download</span>
            <span>Ekspor CSV</span>
          </button>
        </div>
      </section>

      {/* 2) Quick Summary KPI Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="rounded-xl bg-surface-container-lowest p-5 ambient-card flex flex-col justify-between gap-3">
          <div className="flex items-center justify-between">
            <span className="font-label-md text-label-md text-on-surface-variant">Total Shipment</span>
            <span className="w-9 h-9 rounded-lg bg-surface-container-low text-primary flex items-center justify-center">
              <span className="material-symbols-outlined text-[20px]">inventory_2</span>
            </span>
          </div>
          <div className="flex items-baseline justify-between">
            <span className="font-headline-lg text-headline-lg text-on-surface tabular-nums">{summary.total}</span>
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-tertiary-fixed text-on-tertiary-fixed-variant font-label-sm text-label-sm">
              Terpantau
            </span>
          </div>
        </div>

        <div className="rounded-xl bg-primary-container p-5 text-on-primary-container flex flex-col justify-between gap-3">
          <div className="flex items-center justify-between">
            <span className="font-label-md text-label-md text-on-primary-container/80">In Transit</span>
            <span className="w-9 h-9 rounded-lg bg-on-primary-container/15 text-on-primary-container flex items-center justify-center">
              <span className="material-symbols-outlined text-[20px]">sailing</span>
            </span>
          </div>
          <div className="flex items-baseline justify-between">
            <span className="font-headline-lg text-headline-lg text-on-primary-container tabular-nums">
              {summary.in_transit}
            </span>
            <span className="font-label-sm text-label-sm text-on-primary-container/90">
              {summary.in_transit_sea} Laut • {summary.in_transit_air} Udara
            </span>
          </div>
        </div>

        <div className="rounded-xl bg-secondary-container p-5 text-on-secondary-fixed flex flex-col justify-between gap-3">
          <div className="flex items-center justify-between">
            <span className="font-label-md text-label-md text-on-secondary-fixed/80">Tertahan / Exception</span>
            <span className="w-9 h-9 rounded-lg bg-on-secondary-fixed/10 text-on-secondary-fixed flex items-center justify-center">
              <span className="material-symbols-outlined text-[20px]">warning</span>
            </span>
          </div>
          <div className="flex items-baseline justify-between">
            <span className="font-headline-lg text-headline-lg text-on-secondary-fixed tabular-nums">
              {summary.held_or_exception}
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-surface-container-lowest/70 text-on-secondary-fixed-variant font-label-sm text-label-sm">
              Perlu Tindakan
            </span>
          </div>
        </div>

        <div className="rounded-xl bg-tertiary-container p-5 text-on-tertiary-container flex flex-col justify-between gap-3">
          <div className="flex items-center justify-between">
            <span className="font-label-md text-label-md text-on-tertiary-container/80">Tiba Minggu Ini</span>
            <span className="w-9 h-9 rounded-lg bg-on-tertiary-container/15 text-on-tertiary-container flex items-center justify-center">
              <span className="material-symbols-outlined text-[20px]">event_available</span>
            </span>
          </div>
          <div className="flex items-baseline justify-between">
            <span className="font-headline-lg text-headline-lg text-on-tertiary-container tabular-nums">
              {summary.arriving_this_week}
            </span>
            <span className="font-label-sm text-label-sm text-on-tertiary-container/90">
              Siap clearance &amp; bongkar
            </span>
          </div>
        </div>
      </section>

      {/* 3) Complete Filter Panel */}
      <section className="rounded-xl bg-surface-container-lowest p-4 md:p-5 ambient-card flex flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-primary text-[20px]">filter_alt</span>
            <h2 className="font-title-md text-title-md text-on-surface">Filter Pengiriman</h2>
          </div>
          <button
            onClick={() => setFilters({ jenis: 'all', moda: 'all', status: 'all', range: 'all', delayed: false, search: '' })}
            className="text-label-md font-label-md text-primary hover:underline"
            type="button"
          >
            Reset Semua Filter
          </button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          <div className="flex flex-col gap-1">
            <label className="font-label-sm text-label-sm text-on-surface-variant">Jenis Pengiriman</label>
            <select
              value={filters.jenis}
              onChange={(e) => setFilters({ ...filters, jenis: e.target.value })}
              className="rounded-lg bg-surface-container-low border-none text-body-md text-on-surface focus:ring-2 focus:ring-primary/30 py-2 px-3"
            >
              <option value="all">Semua (Impor &amp; Ekspor)</option>
              <option value="Impor">Impor</option>
              <option value="Ekspor">Ekspor</option>
            </select>
          </div>
          <div className="flex flex-col gap-1">
            <label className="font-label-sm text-label-sm text-on-surface-variant">Moda Transportasi</label>
            <select
              value={filters.moda}
              onChange={(e) => setFilters({ ...filters, moda: e.target.value })}
              className="rounded-lg bg-surface-container-low border-none text-body-md text-on-surface focus:ring-2 focus:ring-primary/30 py-2 px-3"
            >
              <option value="all">Semua Moda</option>
              <option value="Laut">Laut</option>
              <option value="Udara">Udara</option>
              <option value="Darat">Darat</option>
            </select>
          </div>
          <div className="flex flex-col gap-1">
            <label className="font-label-sm text-label-sm text-on-surface-variant">Status Milestone</label>
            <select
              value={filters.status}
              onChange={(e) => setFilters({ ...filters, status: e.target.value })}
              className="rounded-lg bg-surface-container-low border-none text-body-md text-on-surface focus:ring-2 focus:ring-primary/30 py-2 px-3"
            >
              <option value="all">Semua Status</option>
              <option value="In Transit">In Transit</option>
              <option value="Customs Clearance">Customs Clearance</option>
              <option value="Tertahan">Tertahan / Exception</option>
              <option value="Tiba di Tujuan">Tiba di Tujuan</option>
            </select>
          </div>
          <div className="flex flex-col gap-1">
            <label className="font-label-sm text-label-sm text-on-surface-variant">Kata Kunci</label>
            <input
              type="text"
              placeholder="SHP / BL / Kontainer..."
              value={filters.search}
              onChange={(e) => setFilters({ ...filters, search: e.target.value })}
              className="rounded-lg bg-surface-container-low border-none text-body-md text-on-surface focus:ring-2 focus:ring-primary/30 py-2 px-3"
            />
          </div>
          <div className="flex flex-col gap-1 justify-end">
            <label className="inline-flex items-center gap-2.5 px-3 py-2 rounded-lg bg-surface-container-low cursor-pointer select-none">
              <input
                type="checkbox"
                checked={filters.delayed}
                onChange={(e) => setFilters({ ...filters, delayed: e.target.checked })}
                className="rounded text-primary focus:ring-primary/30 border-outline-variant"
              />
              <span className="font-label-md text-label-md text-on-surface">Hanya yang Terlambat</span>
            </label>
          </div>
        </div>
      </section>

      {/* 4) Structured Shipment Data Table */}
      <section className="rounded-xl bg-surface-container-lowest ambient-card overflow-hidden flex flex-col">
        <div className="px-5 py-4 flex items-center justify-between border-b border-on-surface/5">
          <div className="flex items-center gap-2">
            <h2 className="font-title-md text-title-md text-on-surface">Daftar Shipment Aktif</h2>
            <span className="px-2.5 py-0.5 rounded-full bg-surface-container-low text-on-surface-variant font-label-sm text-label-sm">
              {shipments.length} Shipment
            </span>
          </div>
          <span className="font-body-sm text-body-sm text-on-surface-variant hidden sm:inline">
            Klik &ldquo;Lihat Detail&rdquo; untuk melacak 9 milestone kontainer &amp; audit trail
          </span>
        </div>

        {/* Mobile Card View (< md) for Field Operators */}
        <div className="md:hidden divide-y divide-outline-variant/20">
          {loading ? (
            <div className="p-4 space-y-3 animate-pulse">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-32 rounded-xl bg-surface-container-low" />
              ))}
            </div>
          ) : shipments.length === 0 ? (
            <div className="p-8 text-center text-on-surface-variant">Tidak ada shipment yang cocok dengan filter.</div>
          ) : (
            shipments.map((s) => {
              const pill = statusPillStyle(s.status);
              return (
                <div
                  key={s.id}
                  onClick={() => navigate(`/shipments/${s.id}`)}
                  className="p-4 flex flex-col gap-2.5 active:bg-surface-container-low/60 transition-colors cursor-pointer"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <span className="font-title-md text-primary font-semibold">{s.shipment_number}</span>
                      <span className="block text-body-sm text-on-surface-variant">{s.po_number || 'Konsolidasi'} • {s.supplier_name}</span>
                    </div>
                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-label-sm font-medium shrink-0 ${pill.bg}`}>
                      <span className={pill.dot} />
                      {s.status}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-body-sm bg-surface-container-low/70 rounded-lg px-3 py-2">
                    <span className="text-on-surface font-medium truncate">{s.origin_port_code} → {s.destination_port_code}</span>
                    <span className="text-on-surface-variant shrink-0 ml-2">{s.mode} • {s.bl_or_awb}</span>
                  </div>
                  <div className="flex items-center justify-between text-body-sm">
                    <span className={s.delay_days > 0 ? 'text-error font-medium' : 'text-on-surface-variant'}>
                      ETA: {formatDateID(s.eta_current)} {s.delay_days > 0 ? `(+${s.delay_days} Hari)` : ''}
                    </span>
                    <span className="inline-flex items-center gap-1 text-primary font-label-md">
                      Detail <span className="material-symbols-outlined text-[15px]">arrow_forward</span>
                    </span>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Desktop Table View (>= md) */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-surface-container-low/60 text-on-surface-variant font-label-sm text-label-sm uppercase tracking-wider">
                <th className="py-3.5 px-5 font-semibold">Nomor Shipment &amp; PO</th>
                <th className="py-3.5 px-4 font-semibold">Pemasok / Negara Asal</th>
                <th className="py-3.5 px-4 font-semibold">Moda &amp; Nomor BL/AWB/Kontainer</th>
                <th className="py-3.5 px-4 font-semibold">Rute (Asal → Tujuan)</th>
                <th className="py-3.5 px-4 font-semibold">ETD / ETA</th>
                <th className="py-3.5 px-4 font-semibold">Status Milestone</th>
                <th className="py-3.5 px-5 font-semibold text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-on-surface/5 text-body-md font-body-md">
              {loading ? (
                <tr>
                  <td colSpan={7} className="py-10 text-center text-on-surface-variant">
                    Memuat data shipment...
                  </td>
                </tr>
              ) : shipments.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-10 text-center text-on-surface-variant">
                    Tidak ada shipment yang cocok dengan filter.
                  </td>
                </tr>
              ) : (
                shipments.map((s) => {
                  const pill = statusPillStyle(s.status);
                  return (
                    <tr key={s.id} className="hover:bg-surface-container-low/40 transition-colors">
                      <td className="py-4 px-5">
                        <div className="flex flex-col">
                          <button
                            type="button"
                            onClick={() => navigate(`/shipments/${s.id}`)}
                            className="text-left font-label-lg text-label-lg text-primary font-semibold hover:underline"
                          >
                            {s.shipment_number}
                          </button>
                          <span className="font-body-sm text-body-sm text-on-surface-variant">
                            {s.po_number || 'Konsolidasi'}
                          </span>
                        </div>
                      </td>
                      <td className="py-4 px-4">
                        <div className="flex flex-col">
                          <span className="text-on-surface font-medium">{s.supplier_name}</span>
                          <span className="font-body-sm text-body-sm text-on-surface-variant">
                            {s.origin_country} • {s.shipment_type}
                          </span>
                        </div>
                      </td>
                      <td className="py-4 px-4">
                        <div className="flex items-center gap-2">
                          <span
                            className={`material-symbols-outlined text-[18px] ${
                              s.is_delayed ? 'text-secondary' : s.mode === 'Udara' ? 'text-tertiary' : 'text-primary'
                            }`}
                          >
                            {s.mode === 'Udara' ? 'flight' : s.mode === 'Darat' ? 'local_shipping' : 'directions_boat'}
                          </span>
                          <div className="flex flex-col">
                            <span className="text-on-surface">{s.bl_or_awb}</span>
                            <span className="font-body-sm text-body-sm text-on-surface-variant">
                              {s.container_number}
                            </span>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-4 text-on-surface">
                        {s.origin_port_name} → {s.destination_port_name}
                      </td>
                      <td className="py-4 px-4">
                        <div className="flex flex-col">
                          <span className="text-on-surface">ETD: {formatDateID(s.etd)}</span>
                          <div className="flex items-center gap-1.5">
                            <span
                              className={`font-body-sm text-body-sm ${
                                s.delay_days > 0 ? 'text-error font-medium' : 'text-on-surface-variant'
                              }`}
                            >
                              ETA: {formatDateID(s.eta_current)}
                            </span>
                            {s.delay_days > 0 && (
                              <span className="px-1.5 py-0.5 rounded bg-error-container text-on-error-container font-label-sm text-label-sm">
                                +{s.delay_days} Hari
                              </span>
                            )}
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-4">
                        <span className={`inline-flex items-center gap-2 px-3 py-1 rounded-full font-label-sm text-label-sm font-medium ${pill.bg}`}>
                          <span className={pill.dot} />
                          {s.status}
                        </span>
                      </td>
                      <td className="py-4 px-5 text-right">
                        <button
                          onClick={() => navigate(`/shipments/${s.id}`)}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-surface-container-low text-primary font-label-md text-label-md hover:bg-primary-fixed transition-colors"
                          type="button"
                        >
                          <span>Lihat Detail</span>
                          <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
