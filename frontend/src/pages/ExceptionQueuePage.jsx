import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { apiFetch, formatDateTimeID } from '../lib/api';
import { useToast } from '../context/ToastContext';

const SEV_PILL = {
  Kritis: { bg: 'bg-red-100 text-red-700 dark:bg-red-500/20 dark:text-red-300', dot: 'status-dot status-dot-sm dot-red' },
  Tinggi: { bg: 'bg-orange-100 text-orange-800 dark:bg-orange-500/20 dark:text-orange-300', dot: 'status-dot status-dot-sm dot-orange' },
  Sedang: { bg: 'bg-amber-100 text-amber-800 dark:bg-amber-500/20 dark:text-amber-300', dot: 'status-dot status-dot-sm dot-amber' },
  Rendah: { bg: 'bg-surface-container-high text-on-surface-variant', dot: 'status-dot status-dot-sm dot-slate' },
};

const STAT_PILL = {
  Terbuka: { bg: 'bg-amber-100 text-amber-800 dark:bg-amber-500/20 dark:text-amber-300', dot: 'status-dot status-dot-sm dot-amber' },
  'Dalam Penanganan': { bg: 'bg-primary-fixed text-on-primary-fixed-variant', dot: 'status-dot status-dot-sm dot-primary' },
  Dieskalasi: { bg: 'bg-red-100 text-red-700 dark:bg-red-500/20 dark:text-red-300', dot: 'status-dot status-dot-sm dot-red' },
  Selesai: { bg: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-300', dot: 'status-dot status-dot-sm dot-emerald' },
};

export default function ExceptionQueuePage() {
  const navigate = useNavigate();
  const { showToast } = useToast();

  const [items, setItems] = useState([]);
  const [summary, setSummary] = useState({ total_open: 0, critical: 0, high: 0, escalated: 0, resolved: 0 });
  const [selected, setSelected] = useState(null);
  const [filters, setFilters] = useState({ severity: 'Semua', status: 'Semua', search: '' });
  const [loading, setLoading] = useState(true);

  const [commentText, setCommentText] = useState('');
  const [resolveNote, setResolveNote] = useState('');
  const [resolveOpen, setResolveOpen] = useState(false);

  const [createOpen, setCreateOpen] = useState(false);
  const [form, setForm] = useState({
    severity: 'Tinggi',
    exception_type: 'Keterlambatan Pengiriman',
    entity_type: 'SHIPMENT',
    entity_id: 'SHP-2025-0842',
    entity_ref: 'SHP-2025-0842',
    title: '',
    description: '',
    impact: '',
    recommended_action: '',
    owner_name: 'Dimas Pratama',
  });

  const loadExceptions = useCallback(async () => {
    setLoading(true);
    try {
      const p = new URLSearchParams();
      if (filters.severity !== 'Semua') p.set('severity', filters.severity);
      if (filters.status !== 'Semua') p.set('status', filters.status);
      if (filters.search) p.set('search', filters.search);
      const res = await apiFetch(`/exceptions?${p.toString()}`);
      const list = res.data || [];
      setItems(list);
      setSummary(res.summary || summary);
      setSelected((prev) => (prev && list.find((i) => i.id === prev.id) ? list.find((i) => i.id === prev.id) : list[0] || null));
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setLoading(false);
    }
  }, [filters, showToast]);

  useEffect(() => {
    loadExceptions();
  }, [loadExceptions]);

  const handleStatusChange = async (exc, nextStatus, extra = {}) => {
    try {
      await apiFetch(`/exceptions/${exc.id}`, {
        method: 'PATCH',
        body: { status: nextStatus, version: exc.version, ...extra },
      });
      showToast(`Exception ${exc.exception_code} diperbarui menjadi ${nextStatus}.`);
      setResolveOpen(false);
      setResolveNote('');
      loadExceptions();
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  const handleAddComment = async (e) => {
    e.preventDefault();
    if (!selected || !commentText.trim()) return;
    try {
      await apiFetch(`/exceptions/${selected.id}/comments`, {
        method: 'POST',
        body: { comment: commentText.trim() },
      });
      setCommentText('');
      showToast('Komentar tindak lanjut ditambahkan.');
      loadExceptions();
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      const res = await apiFetch('/exceptions', { method: 'POST', body: form });
      setCreateOpen(false);
      setForm({ ...form, title: '', description: '', impact: '', recommended_action: '' });
      showToast(`Exception ${res.data.exception_code} berhasil dicatat!`);
      loadExceptions();
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  const jumpToSource = (exc) => {
    if (exc.entity_type === 'SHIPMENT') navigate(`/shipments/${exc.entity_id}`);
    else if (exc.entity_type === 'PO') navigate(`/purchase-orders?q=${encodeURIComponent(exc.entity_ref)}`);
    else if (exc.entity_type === 'CUSTOMS') navigate('/customs');
    else if (exc.entity_type === 'RECEIPT') navigate('/warehouse');
    else if (exc.entity_type === 'DOCUMENT') navigate('/documents');
    else navigate('/costs');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-headline-md text-headline-md text-on-surface">Exception Queue &amp; Eskalasi</h1>
          <p className="font-body-md text-on-surface-variant mt-1">
            Pusat penanganan keterlambatan, penahanan bea cukai, dokumen kedaluwarsa, kerusakan &amp; selisih barang.
          </p>
        </div>
        <button
          onClick={() => setCreateOpen(true)}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary text-on-primary text-label-lg hover:bg-primary-container active:scale-95 transition-all shadow-sm"
          type="button"
        >
          <span className="material-symbols-outlined text-[18px]">add_alert</span>
          <span>Catat Exception Baru</span>
        </button>
      </div>

      {/* 4 KPI Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="p-5 rounded-xl bg-surface-container-lowest ambient-card flex flex-col justify-between gap-3">
          <div className="flex items-center justify-between">
            <span className="text-label-md text-on-surface-variant">Exception Aktif</span>
            <span className="w-9 h-9 rounded-lg bg-surface-container-low text-primary flex items-center justify-center">
              <span className="material-symbols-outlined text-[20px]">report_problem</span>
            </span>
          </div>
          <span className="font-headline-lg text-headline-lg text-on-surface tabular-nums">{summary.total_open}</span>
        </div>

        <div className="p-5 rounded-xl bg-secondary-container text-on-primary flex flex-col justify-between gap-3">
          <div className="flex items-center justify-between">
            <span className="text-label-md opacity-90">Prioritas Kritis</span>
            <span className="material-symbols-outlined text-[22px]">priority_high</span>
          </div>
          <div className="flex items-baseline justify-between">
            <span className="font-headline-lg text-headline-lg tabular-nums">{summary.critical}</span>
            <span className="text-label-sm px-2.5 py-0.5 rounded-full bg-on-primary/20">Hentikan risiko SLA</span>
          </div>
        </div>

        <div className="p-5 rounded-xl bg-inverse-surface text-inverse-on-surface flex flex-col justify-between gap-3">
          <div className="flex items-center justify-between">
            <span className="text-label-md opacity-80">Sedang Dieskalasi</span>
            <span className="material-symbols-outlined text-[22px] text-secondary-container">campaign</span>
          </div>
          <span className="font-headline-lg text-headline-lg tabular-nums">{summary.escalated}</span>
        </div>

        <div className="p-5 rounded-xl bg-tertiary-container text-on-tertiary-container flex flex-col justify-between gap-3">
          <div className="flex items-center justify-between">
            <span className="text-label-md opacity-85">Selesai Ditangani</span>
            <span className="material-symbols-outlined text-[22px]">task_alt</span>
          </div>
          <span className="font-headline-lg text-headline-lg tabular-nums">{summary.resolved}</span>
        </div>
      </section>

      {/* Filters */}
      <section className="bg-surface-container-lowest rounded-xl p-4 ambient-card flex flex-wrap items-center gap-3">
        <select
          value={filters.severity}
          onChange={(e) => setFilters({ ...filters, severity: e.target.value })}
          className="rounded-lg bg-surface-container-low border-none text-body-md py-2 px-3 focus:ring-2 focus:ring-primary"
        >
          <option value="Semua">Semua Keparahan</option>
          <option value="Kritis">Kritis</option>
          <option value="Tinggi">Tinggi</option>
          <option value="Sedang">Sedang</option>
          <option value="Rendah">Rendah</option>
        </select>
        <select
          value={filters.status}
          onChange={(e) => setFilters({ ...filters, status: e.target.value })}
          className="rounded-lg bg-surface-container-low border-none text-body-md py-2 px-3 focus:ring-2 focus:ring-primary"
        >
          <option value="Semua">Semua Status</option>
          <option value="Terbuka">Terbuka</option>
          <option value="Dalam Penanganan">Dalam Penanganan</option>
          <option value="Dieskalasi">Dieskalasi</option>
          <option value="Selesai">Selesai</option>
        </select>
        <input
          type="text"
          placeholder="Cari kode EXC, shipment, PIC..."
          value={filters.search}
          onChange={(e) => setFilters({ ...filters, search: e.target.value })}
          className="flex-1 min-w-[200px] rounded-lg bg-surface-container-low border-none text-body-md py-2 px-3 focus:ring-2 focus:ring-primary"
        />
      </section>

      {/* Split 7 + 5 Queue & Detail Panel */}
      <section className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* Left Queue */}
        <div className="xl:col-span-7 bg-surface-container-lowest rounded-xl ambient-card overflow-hidden">
          <div className="px-5 py-4 border-b border-outline-variant/20 flex items-center justify-between">
            <h2 className="font-title-md text-on-surface">Antrean Exception ({items.length})</h2>
            <span className="text-body-sm text-on-surface-variant">Diurutkan berdasarkan prioritas &amp; eskalasi</span>
          </div>
          {loading ? (
            <div className="p-5 space-y-3 animate-pulse">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="h-20 rounded-xl bg-surface-container-low" />
              ))}
            </div>
          ) : items.length === 0 ? (
            <div className="p-10 text-center">
              <span className="material-symbols-outlined text-[40px] text-tertiary">verified</span>
              <p className="font-title-md text-on-surface mt-2">Tidak ada exception aktif</p>
              <p className="text-body-sm text-on-surface-variant">Semua proses operasional berjalan sesuai SLA.</p>
            </div>
          ) : (
            <div className="divide-y divide-outline-variant/20">
              {items.map((exc) => (
                <div
                  key={exc.id}
                  onClick={() => setSelected(exc)}
                  className={`p-4 cursor-pointer transition-colors ${
                    selected?.id === exc.id ? 'bg-primary-fixed/25' : 'hover:bg-surface-container-low/50'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                    <div className="flex items-center gap-2">
                      <span className="font-label-lg font-semibold text-primary">{exc.exception_code}</span>
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-label-sm font-medium ${SEV_PILL[exc.severity]?.bg}`}>
                        <span className={SEV_PILL[exc.severity]?.dot} />
                        {exc.severity}
                      </span>
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-label-sm font-medium ${STAT_PILL[exc.status]?.bg}`}>
                        <span className={STAT_PILL[exc.status]?.dot} />
                        {exc.status}
                      </span>
                    </div>
                    <span className="text-body-sm text-on-surface-variant">PIC: {exc.owner_name || '-'}</span>
                  </div>
                  <p className="font-title-md text-on-surface">{exc.title}</p>
                  <p className="text-body-sm text-on-surface-variant mt-1">
                    {exc.exception_type} • Ref: <strong className="text-on-surface">{exc.entity_ref}</strong>
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right Detail & Resolution Panel */}
        <div className="xl:col-span-5 bg-surface-container-lowest rounded-xl p-6 ambient-card space-y-5">
          {!selected ? (
            <p className="text-body-md text-on-surface-variant text-center py-8">
              Pilih item exception di sebelah kiri untuk melihat detail &amp; tindakan.
            </p>
          ) : (
            <>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-label-md text-primary font-semibold">{selected.exception_code}</span>
                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-label-sm font-medium ${SEV_PILL[selected.severity]?.bg}`}>
                      <span className={SEV_PILL[selected.severity]?.dot} />
                      {selected.severity}
                    </span>
                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-label-sm font-medium ${STAT_PILL[selected.status]?.bg}`}>
                      <span className={STAT_PILL[selected.status]?.dot} />
                      {selected.status}
                    </span>
                  </div>
                  <h3 className="font-headline-sm text-on-surface">{selected.title}</h3>
                </div>
                <button
                  type="button"
                  onClick={() => jumpToSource(selected)}
                  className="shrink-0 inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-surface-container-low text-primary text-label-sm hover:bg-primary-fixed"
                >
                  <span>Buka Sumber</span>
                  <span className="material-symbols-outlined text-[15px]">open_in_new</span>
                </button>
              </div>

              <div className="space-y-3 text-body-sm">
                <div className="p-3.5 rounded-xl bg-surface-container-low">
                  <div className="text-label-sm text-on-surface-variant uppercase mb-1">Ringkasan Masalah</div>
                  <p className="text-on-surface">{selected.description || '-'}</p>
                </div>
                {selected.impact && (
                  <div className="p-3.5 rounded-xl bg-secondary-fixed/40">
                    <div className="text-label-sm text-secondary uppercase mb-1">Dampak Operasional &amp; Biaya</div>
                    <p className="text-on-surface">{selected.impact}</p>
                  </div>
                )}
                {selected.recommended_action && (
                  <div className="p-3.5 rounded-xl bg-tertiary-fixed/40">
                    <div className="text-label-sm text-tertiary uppercase mb-1">Rekomendasi Tindakan</div>
                    <p className="text-on-surface">{selected.recommended_action}</p>
                  </div>
                )}
                {selected.resolution_note && (
                  <div className="p-3.5 rounded-xl bg-tertiary-fixed text-on-tertiary-fixed-variant">
                    <div className="text-label-sm uppercase font-semibold mb-1">
                      Catatan Resolusi ({selected.resolved_by})
                    </div>
                    <p>{selected.resolution_note}</p>
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-2 pt-2 border-t border-outline-variant/20">
                {selected.status !== 'Dalam Penanganan' && selected.status !== 'Selesai' && (
                  <button
                    type="button"
                    onClick={() => handleStatusChange(selected, 'Dalam Penanganan')}
                    className="px-4 py-2 rounded-full bg-primary-fixed text-on-primary-fixed-variant text-label-md hover:opacity-90"
                  >
                    Tandai Ditangani
                  </button>
                )}
                {selected.status !== 'Dieskalasi' && selected.status !== 'Selesai' && (
                  <button
                    type="button"
                    onClick={() => handleStatusChange(selected, 'Dieskalasi', { severity: 'Kritis' })}
                    className="px-4 py-2 rounded-full bg-error-container text-on-error-container text-label-md hover:opacity-90"
                  >
                    Eskalasi
                  </button>
                )}
                {selected.status !== 'Selesai' ? (
                  <button
                    type="button"
                    onClick={() => setResolveOpen(true)}
                    className="px-4 py-2 rounded-full bg-tertiary-container text-on-tertiary-container text-label-md hover:opacity-90"
                  >
                    Selesaikan Kasus
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => handleStatusChange(selected, 'Terbuka')}
                    className="px-4 py-2 rounded-full bg-surface-container-low text-on-surface text-label-md hover:bg-surface-container"
                  >
                    Buka Kembali
                  </button>
                )}
              </div>

              {/* Resolution inline form */}
              {resolveOpen && (
                <div className="p-4 rounded-xl bg-surface-container-low space-y-3 border border-primary/20">
                  <label className="block text-label-md text-on-surface font-semibold">
                    Catatan Resolusi (Wajib untuk Audit)
                  </label>
                  <textarea
                    rows={3}
                    value={resolveNote}
                    onChange={(e) => setResolveNote(e.target.value)}
                    placeholder="Jelaskan tindakan penyelesaian & hasil verifikasi..."
                    className="w-full rounded-lg bg-surface-container-lowest border-none text-body-sm focus:ring-2 focus:ring-primary"
                  />
                  <div className="flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setResolveOpen(false)}
                      className="px-3 py-1.5 rounded-full text-label-md text-on-surface-variant"
                    >
                      Batal
                    </button>
                    <button
                      type="button"
                      onClick={() => handleStatusChange(selected, 'Selesai', { resolution_note: resolveNote })}
                      className="px-4 py-1.5 rounded-full bg-tertiary text-on-tertiary text-label-md"
                    >
                      Konfirmasi Selesai
                    </button>
                  </div>
                </div>
              )}

              {/* Comments Thread */}
              <div className="pt-3 border-t border-outline-variant/20 space-y-3">
                <h4 className="font-label-lg text-on-surface font-semibold">
                  Komentar &amp; Koordinasi Tim ({selected.comments?.length || 0})
                </h4>
                <div className="space-y-2 max-h-48 overflow-y-auto">
                  {(selected.comments || []).map((c) => (
                    <div key={c.id} className="p-3 rounded-lg bg-surface-container-low text-body-sm">
                      <div className="flex items-center justify-between text-label-sm text-on-surface-variant mb-1">
                        <strong className="text-on-surface">{c.author_name} ({c.author_role})</strong>
                        <span>{formatDateTimeID(c.created_at)}</span>
                      </div>
                      <p className="text-on-surface">{c.comment}</p>
                    </div>
                  ))}
                </div>
                <form onSubmit={handleAddComment} className="flex gap-2">
                  <input
                    value={commentText}
                    onChange={(e) => setCommentText(e.target.value)}
                    placeholder="Tulis pembaruan penanganan..."
                    className="flex-1 rounded-full bg-surface-container-low border-none text-body-sm px-4 py-2 focus:ring-2 focus:ring-primary"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-full bg-primary text-on-primary text-label-md hover:bg-primary-container"
                  >
                    Kirim
                  </button>
                </form>
              </div>
            </>
          )}
        </div>
      </section>

      {/* Modal Create Exception */}
      {createOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-on-surface/40 backdrop-blur-sm p-4">
          <div className="bg-surface-container-lowest rounded-xl floating-shadow w-full max-w-lg p-6 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-headline-sm text-on-surface">Catat Exception Operasional</h3>
              <button onClick={() => setCreateOpen(false)} type="button" className="p-1 rounded-lg hover:bg-surface-container-low">
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <form onSubmit={handleCreate} className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-label-md text-on-surface-variant mb-1">Keparahan</label>
                  <select
                    value={form.severity}
                    onChange={(e) => setForm({ ...form, severity: e.target.value })}
                    className="w-full rounded-lg bg-surface-container-low border-none text-body-md"
                  >
                    <option value="Kritis">Kritis</option>
                    <option value="Tinggi">Tinggi</option>
                    <option value="Sedang">Sedang</option>
                    <option value="Rendah">Rendah</option>
                  </select>
                </div>
                <div>
                  <label className="block text-label-md text-on-surface-variant mb-1">Entitas</label>
                  <select
                    value={form.entity_type}
                    onChange={(e) => setForm({ ...form, entity_type: e.target.value })}
                    className="w-full rounded-lg bg-surface-container-low border-none text-body-md"
                  >
                    <option value="SHIPMENT">Shipment</option>
                    <option value="PO">Purchase Order</option>
                    <option value="CUSTOMS">Customs Clearance</option>
                    <option value="DOCUMENT">Dokumen</option>
                    <option value="RECEIPT">Goods Receipt</option>
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-label-md text-on-surface-variant mb-1">Referensi (No PO/SHP/PIB)</label>
                  <input
                    required
                    value={form.entity_ref}
                    onChange={(e) => setForm({ ...form, entity_ref: e.target.value, entity_id: e.target.value })}
                    className="w-full rounded-lg bg-surface-container-low border-none text-body-md"
                  />
                </div>
                <div>
                  <label className="block text-label-md text-on-surface-variant mb-1">Jenis Exception</label>
                  <input
                    required
                    value={form.exception_type}
                    onChange={(e) => setForm({ ...form, exception_type: e.target.value })}
                    className="w-full rounded-lg bg-surface-container-low border-none text-body-md"
                  />
                </div>
              </div>
              <div>
                <label className="block text-label-md text-on-surface-variant mb-1">Judul Masalah</label>
                <input
                  required
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  placeholder="Contoh: Kontainer tertahan verifikasi HS Code"
                  className="w-full rounded-lg bg-surface-container-low border-none text-body-md"
                />
              </div>
              <div>
                <label className="block text-label-md text-on-surface-variant mb-1">Deskripsi &amp; Dampak</label>
                <textarea
                  rows={2}
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  className="w-full rounded-lg bg-surface-container-low border-none text-body-md"
                />
              </div>
              <div>
                <label className="block text-label-md text-on-surface-variant mb-1">Rekomendasi Tindakan</label>
                <input
                  value={form.recommended_action}
                  onChange={(e) => setForm({ ...form, recommended_action: e.target.value })}
                  className="w-full rounded-lg bg-surface-container-low border-none text-body-md"
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={() => setCreateOpen(false)} className="px-4 py-2 rounded-full text-label-lg text-on-surface-variant">
                  Batal
                </button>
                <button type="submit" className="px-5 py-2 rounded-full bg-primary text-on-primary text-label-lg hover:bg-primary-container">
                  Simpan Exception
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
