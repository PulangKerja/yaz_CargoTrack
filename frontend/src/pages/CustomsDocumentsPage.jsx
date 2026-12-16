import React, { useState, useEffect, useCallback } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { apiFetch, downloadFile, formatIDR } from '../lib/api';
import { useToast } from '../context/ToastContext';

const FILTER_STATUSES = ['Semua', 'Diajukan', 'Dalam Pemeriksaan', 'Tertahan', 'Released'];

export default function CustomsDocumentsPage({ focusMode = 'customs' }) {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { showToast } = useToast();

  const [declarations, setDeclarations] = useState([]);
  const [summary, setSummary] = useState({
    in_progress: 0,
    on_hold: 0,
    red_channel_count: 0,
    incomplete_docs: 0,
    avg_duration_days: 0,
  });
  const [activeDecl, setActiveDecl] = useState(null);
  const [docs, setDocs] = useState([]);
  const [allDocs, setAllDocs] = useState([]);
  const [statusFilter, setStatusFilter] = useState('Semua');
  const [searchQ] = useState(searchParams.get('q') || '');

  const [uploadTarget, setUploadTarget] = useState(null);
  const [uploadFile, setUploadFile] = useState(null);
  const [uploadDocNum, setUploadDocNum] = useState('');
  const [uploading, setUploading] = useState(false);

  const [createDeclOpen, setCreateDeclOpen] = useState(false);
  const [shipments, setShipments] = useState([]);
  const [declForm, setDeclForm] = useState({
    declaration_type: 'PIB',
    shipment_id: '',
    broker_name: 'PT Mitra Kepabeanan',
    channel: 'Hijau',
    customs_value_idr: 1000000000,
    duty_tax_idr: 100000000,
    status: 'Diajukan',
  });

  const [editDecl, setEditDecl] = useState(null);
  const [previewDoc, setPreviewDoc] = useState(null);
  const [versionHistory, setVersionHistory] = useState(null);

  const openPreview = async (doc) => {
    try {
      const token = localStorage.getItem('cargotrack_token');
      const res = await fetch(`/api/v1/documents/${doc.id}/preview`, {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
        credentials: 'include',
      });
      const ct = res.headers.get('content-type') || '';
      if (ct.includes('application/json')) {
        const json = await res.json();
        setPreviewDoc({ kind: 'metadata', doc, info: json.data });
      } else {
        const blob = await res.blob();
        const url = URL.createObjectURL(blob);
        setPreviewDoc({ kind: ct.startsWith('image/') ? 'image' : 'pdf', doc, url });
      }
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  const openVersions = async (doc) => {
    try {
      const res = await apiFetch(`/documents/${doc.id}/versions`);
      setVersionHistory(res.data);
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  const loadCustoms = useCallback(async () => {
    try {
      const params = new URLSearchParams();
      if (statusFilter !== 'Semua') params.set('status', statusFilter);
      if (searchQ) params.set('search', searchQ);
      const res = await apiFetch(`/customs?${params.toString()}`);
      const list = res.data || [];
      setDeclarations(list);
      setSummary(res.summary || summary);
      setActiveDecl((prev) => {
        if (prev && list.find((d) => d.id === prev.id)) return list.find((d) => d.id === prev.id);
        return list.find((d) => d.declaration_number === 'PIB-2025-084890') || list[0] || null;
      });
    } catch (err) {
      showToast(err.message, 'error');
    }
  }, [statusFilter, searchQ, showToast]);

  const loadDocsForDeclaration = useCallback(async (declId) => {
    if (!declId) {
      setDocs([]);
      return;
    }
    try {
      const res = await apiFetch(`/documents?declaration_id=${declId}`);
      setDocs(res.data || []);
    } catch {
      // ignore
    }
  }, []);

  const loadAllDocs = useCallback(async () => {
    try {
      const res = await apiFetch('/documents');
      setAllDocs(res.data || []);
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    loadCustoms();
    loadAllDocs();
  }, [loadCustoms, loadAllDocs]);

  useEffect(() => {
    if (activeDecl?.id) loadDocsForDeclaration(activeDecl.id);
  }, [activeDecl, loadDocsForDeclaration]);

  const handleUploadSubmit = async (e) => {
    e.preventDefault();
    if (!uploadTarget) return;
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append('document_id', uploadTarget.id);
      if (uploadDocNum) fd.append('doc_number', uploadDocNum);
      if (uploadFile) fd.append('file', uploadFile);
      await apiFetch('/documents/upload', { method: 'POST', body: fd });
      setUploadTarget(null);
      setUploadFile(null);
      setUploadDocNum('');
      showToast(`Dokumen ${uploadTarget.title} berhasil diunggah & diverifikasi!`);
      loadDocsForDeclaration(activeDecl?.id);
      loadAllDocs();
      loadCustoms();
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setUploading(false);
    }
  };

  const openCreateDecl = async () => {
    setCreateDeclOpen(true);
    try {
      const res = await apiFetch('/shipments');
      setShipments(res.data || []);
      if (res.data?.length && !declForm.shipment_id) {
        setDeclForm((f) => ({ ...f, shipment_id: res.data[0].id }));
      }
    } catch {
      // ignore
    }
  };

  const handleCreateDecl = async (e) => {
    e.preventDefault();
    try {
      const res = await apiFetch('/customs', { method: 'POST', body: declForm });
      setCreateDeclOpen(false);
      showToast(`Deklarasi ${res.data.declaration_number} berhasil didaftarkan!`);
      loadCustoms();
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  const handleUpdateDecl = async (e) => {
    e.preventDefault();
    if (!editDecl) return;
    try {
      await apiFetch(`/customs/${editDecl.id}`, {
        method: 'PATCH',
        body: {
          status: editDecl.status,
          channel: editDecl.channel,
          hold_reason: editDecl.hold_reason,
        },
      });
      setEditDecl(null);
      showToast(`Status deklarasi ${editDecl.declaration_number} berhasil diperbarui!`);
      loadCustoms();
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  const channelPill = (channel) => {
    if (channel === 'Merah') {
      return {
        bg: 'bg-red-100 text-red-700 dark:bg-red-500/20 dark:text-red-300',
        dot: 'status-dot dot-red',
      };
    }
    if (channel === 'Kuning') {
      return {
        bg: 'bg-amber-100 text-amber-800 dark:bg-amber-500/20 dark:text-amber-300',
        dot: 'status-dot dot-amber',
      };
    }
    return {
      bg: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-300',
      dot: 'status-dot dot-emerald',
    };
  };

  const statusPill = (st) => {
    if (st === 'Released') {
      return {
        bg: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-300',
        dot: 'status-dot status-dot-sm dot-emerald',
      };
    }
    if (st === 'Tertahan') {
      return {
        bg: 'bg-red-100 text-red-700 dark:bg-red-500/20 dark:text-red-300',
        dot: 'status-dot status-dot-sm dot-red',
      };
    }
    if (st === 'Menunggu Pembayaran') {
      return {
        bg: 'bg-amber-100 text-amber-800 dark:bg-amber-500/20 dark:text-amber-300',
        dot: 'status-dot status-dot-sm dot-amber',
      };
    }
    if (st === 'Dalam Pemeriksaan') {
      return {
        bg: 'bg-primary-fixed text-on-primary-fixed-variant',
        dot: 'status-dot status-dot-sm dot-primary',
      };
    }
    return {
      bg: 'bg-surface-container-high text-on-surface-variant',
      dot: 'status-dot status-dot-sm dot-slate',
    };
  };

  const docStatusPill = (st) => {
    if (st === 'Tersedia') {
      return {
        bg: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-300',
        dot: 'status-dot status-dot-sm dot-emerald',
      };
    }
    if (st === 'Perlu Revisi') {
      return {
        bg: 'bg-amber-100 text-amber-800 dark:bg-amber-500/20 dark:text-amber-300',
        dot: 'status-dot status-dot-sm dot-amber',
      };
    }
    if (st === 'Kedaluwarsa') {
      return {
        bg: 'bg-red-100 text-red-700 dark:bg-red-500/20 dark:text-red-300',
        dot: 'status-dot status-dot-sm dot-red',
      };
    }
    return {
      bg: 'bg-surface-container-high text-on-surface-variant',
      dot: 'status-dot status-dot-sm dot-slate',
    };
  };

  return (
    <div className="space-y-6">
      {/* 1) Header & Filter Status Clearance */}
      <section className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-4">
        <div>
          <h1 className="text-headline-md font-headline-md text-on-surface tracking-tight">
            {focusMode === 'documents'
              ? 'Repositori & Kelengkapan Dokumen Perdagangan'
              : 'Customs Clearance & Kelengkapan Dokumen'}
          </h1>
          <p className="text-body-md font-body-md text-on-surface-variant mt-1">
            Pantau status deklarasi kepabeanan (PIB/PEB), jalur pemeriksaan, dan kelengkapan dokumen wajib impor/ekspor.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {FILTER_STATUSES.map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setStatusFilter(st)}
              className={`px-4 py-2 rounded-full text-label-lg font-label-lg transition-all active:scale-95 ${
                statusFilter === st
                  ? 'bg-inverse-surface text-inverse-on-surface'
                  : 'bg-surface-container-lowest text-on-surface-variant hover:bg-surface-container-low'
              }`}
            >
              {st}
            </button>
          ))}
          <button
            type="button"
            onClick={openCreateDecl}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-primary text-on-primary text-label-lg hover:bg-primary-container active:scale-95 transition-all"
          >
            <span className="material-symbols-outlined text-[18px]">add</span>
            <span>Daftar PIB/PEB</span>
          </button>
        </div>
      </section>

      {/* 2) 4 Kartu KPI Berwarna */}
      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="p-5 rounded-xl bg-primary-container text-on-primary-container flex flex-col justify-between min-h-[144px]">
          <div className="flex items-center justify-between">
            <span className="text-label-lg text-on-primary-container/85">Dalam Proses Clearance</span>
            <div className="w-9 h-9 rounded-full bg-on-primary-container/15 flex items-center justify-center">
              <span className="material-symbols-outlined text-[20px]">hourglass_top</span>
            </div>
          </div>
          <div className="mt-4 flex items-baseline justify-between">
            <span className="text-headline-lg font-headline-lg tabular-nums">{summary.in_progress}</span>
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-on-primary-container/20 text-label-sm">
              CEISA 4.0 Aktif
            </span>
          </div>
        </div>

        <div className="p-5 rounded-xl bg-secondary-container text-on-secondary-fixed flex flex-col justify-between min-h-[144px]">
          <div className="flex items-center justify-between">
            <span className="text-label-lg text-on-secondary-fixed/85">Clearance Tertahan (On Hold)</span>
            <div className="w-9 h-9 rounded-full bg-on-secondary-fixed/10 flex items-center justify-center">
              <span className="material-symbols-outlined text-[20px]">warning</span>
            </div>
          </div>
          <div className="mt-4 flex items-baseline justify-between">
            <span className="text-headline-lg font-headline-lg tabular-nums">{summary.on_hold}</span>
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-on-secondary-fixed/15 text-label-sm">
              {summary.red_channel_count} Jalur Merah
            </span>
          </div>
        </div>

        <div className="p-5 rounded-xl bg-inverse-surface text-inverse-on-surface flex flex-col justify-between min-h-[144px]">
          <div className="flex items-center justify-between">
            <span className="text-label-lg text-inverse-on-surface/80">Dokumen Belum Lengkap</span>
            <div className="w-9 h-9 rounded-full bg-inverse-on-surface/10 flex items-center justify-center">
              <span className="material-symbols-outlined text-[20px]">description</span>
            </div>
          </div>
          <div className="mt-4 flex items-baseline justify-between">
            <span className="text-headline-lg font-headline-lg tabular-nums">{summary.incomplete_docs}</span>
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-inverse-on-surface/15 text-label-sm">
              Perlu tindakan segera
            </span>
          </div>
        </div>

        <div className="p-5 rounded-xl bg-tertiary-container text-on-tertiary-container flex flex-col justify-between min-h-[144px]">
          <div className="flex items-center justify-between">
            <span className="text-label-lg text-on-tertiary-container/85">Rata-rata Durasi Clearance</span>
            <div className="w-9 h-9 rounded-full bg-on-tertiary-container/15 flex items-center justify-center">
              <span className="material-symbols-outlined text-[20px]">schedule</span>
            </div>
          </div>
          <div className="mt-4 flex items-baseline justify-between">
            <span className="text-headline-lg font-headline-lg tabular-nums">
              {summary.avg_duration_days} <span className="text-title-md font-normal">Hari</span>
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-on-tertiary-container/20 text-label-sm">
              Target &le; 2,0 Hari
            </span>
          </div>
        </div>
      </section>

      {/* 3) Bento Grid: Daftar Deklarasi Kepabeanan (8 cols) + Matriks Dokumen Wajib (4 cols) */}
      <section className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        <div className="xl:col-span-8 bg-surface-container-lowest rounded-xl p-5 sm:p-6 ambient-card">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
            <div>
              <h2 className="text-headline-sm font-headline-sm text-on-surface">Daftar Deklarasi Kepabeanan</h2>
              <p className="text-body-sm text-on-surface-variant mt-0.5">
                Klik baris deklarasi untuk melihat Matriks Dokumen Wajib atau ubah status clearance
              </p>
            </div>
            <button
              onClick={() => downloadFile('/customs/export/csv', 'customs-clearance.csv')}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-surface-container-low text-on-surface text-label-md hover:bg-surface-container transition-colors self-start sm:self-auto"
              type="button"
            >
              <span className="material-symbols-outlined text-[16px]">download</span>
              <span>Ekspor CSV</span>
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-outline-variant/30 text-label-sm text-on-surface-variant uppercase tracking-wider">
                  <th className="py-3 pr-4">Nomor Deklarasi &amp; Shipment</th>
                  <th className="py-3 px-4">Customs Broker</th>
                  <th className="py-3 px-4">Jalur</th>
                  <th className="py-3 px-4">Nilai Pabean &amp; Bea/Pajak</th>
                  <th className="py-3 px-4">Status Clearance</th>
                  <th className="py-3 pl-4 text-right">Durasi / Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant/20 text-body-md">
                {declarations.map((d) => {
                  const ch = channelPill(d.channel);
                  const isSelected = activeDecl?.id === d.id;
                  return (
                    <tr
                      key={d.id}
                      onClick={() => setActiveDecl(d)}
                      className={`cursor-pointer transition-colors ${
                        isSelected ? 'bg-primary-fixed/25' : 'hover:bg-surface-container-low/50'
                      }`}
                    >
                      <td className="py-4 pr-4">
                        <div className="font-semibold text-on-surface">{d.declaration_number}</div>
                        <div className="text-body-sm text-on-surface-variant">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              if (d.shipment_id) navigate(`/shipments/${d.shipment_id}`);
                            }}
                            className="text-primary hover:underline"
                          >
                            {d.shipment_number}
                          </button>{' '}
                          • {d.container_number}
                        </div>
                      </td>
                      <td className="py-4 px-4 text-on-surface">{d.broker_name}</td>
                      <td className="py-4 px-4">
                        <span className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-label-sm font-medium ${ch.bg}`}>
                          <span className={ch.dot} />
                          {d.channel}
                        </span>
                      </td>
                      <td className="py-4 px-4 tabular-nums">
                        <div className="font-medium text-on-surface">{formatIDR(d.customs_value_idr)}</div>
                        <div className="text-body-sm text-on-surface-variant">
                          Bea: {d.duty_tax_idr > 0 ? formatIDR(d.duty_tax_idr) : 'Rp 0 (Ekspor)'}
                        </div>
                      </td>
                      <td className="py-4 px-4">
                        {(() => {
                          const sp = statusPill(d.status);
                          return (
                            <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-label-sm font-medium ${sp.bg}`}>
                              <span className={sp.dot} />
                              {d.status}
                            </span>
                          );
                        })()}
                      </td>
                      <td className="py-4 pl-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <span
                            className={`font-medium tabular-nums ${
                              d.status === 'Tertahan'
                                ? 'text-secondary'
                                : d.status === 'Released'
                                ? 'text-tertiary'
                                : 'text-on-surface'
                            }`}
                          >
                            {d.duration_days} Hari
                          </span>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setEditDecl({ ...d });
                            }}
                            className="p-1.5 rounded-lg bg-surface-container-low text-primary hover:bg-primary-fixed"
                            title="Ubah Status Clearance"
                          >
                            <span className="material-symbols-outlined text-[16px]">edit</span>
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

        {/* 4) Panel Matriks Kelengkapan Dokumen Wajib */}
        <div className="xl:col-span-4 bg-surface-container-lowest rounded-xl p-5 sm:p-6 ambient-card">
          <div className="mb-4">
            <h2 className="text-headline-sm font-headline-sm text-on-surface">
              Matriks Kelengkapan Dokumen Wajib
            </h2>
            <p className="text-body-sm text-on-surface-variant mt-0.5">
              Deklarasi aktif: <strong className="text-primary">{activeDecl?.declaration_number || '-'}</strong>
            </p>
          </div>
          <div className="divide-y divide-outline-variant/20">
            {docs.map((doc) => {
              const needsAction = doc.status !== 'Tersedia';
              return (
                <div key={doc.id} className="py-3.5 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-body-md text-on-surface truncate">{doc.title}</span>
                      <span className="text-label-sm text-on-surface-variant bg-surface-container-low px-2 py-0.5 rounded-full">
                        {doc.version_label}
                      </span>
                    </div>
                    <div className="mt-1 flex items-center gap-2">
                      {(() => {
                        const dp = docStatusPill(doc.status);
                        return (
                          <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-label-sm font-medium ${dp.bg}`}>
                            <span className={dp.dot} />
                            {doc.status}
                          </span>
                        );
                      })()}
                      {doc.status === 'Tersedia' && (
                        <>
                          <button
                            type="button"
                            onClick={() => openPreview(doc)}
                            className="text-label-sm text-primary hover:underline"
                          >
                            Pratinjau
                          </button>
                          <button
                            type="button"
                            onClick={() => openVersions(doc)}
                            className="text-label-sm text-on-surface-variant hover:text-on-surface"
                          >
                            Versi
                          </button>
                          <button
                            type="button"
                            onClick={() => downloadFile(`/documents/${doc.id}/download`, doc.file_name || `${doc.title}.pdf`)}
                            className="text-label-sm text-tertiary hover:underline"
                          >
                            Unduh
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setUploadTarget(doc);
                      setUploadDocNum(doc.doc_number || '');
                    }}
                    className={`shrink-0 px-3 py-1.5 rounded-full text-label-md transition-all ${
                      needsAction
                        ? 'bg-primary text-on-primary hover:opacity-90'
                        : 'bg-surface-container-low text-primary hover:bg-primary-fixed/50'
                    }`}
                  >
                    Unggah Dokumen
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Extra full Document Repository Table when visiting /documents */}
      {focusMode === 'documents' && (
        <section className="bg-surface-container-lowest rounded-xl p-6 ambient-card">
          <h2 className="text-headline-sm font-headline-sm text-on-surface mb-4">
            Semua Dokumen Perdagangan &amp; Kepabeanan ({allDocs.length})
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-surface-container-low/60 text-label-sm text-on-surface-variant uppercase">
                  <th className="py-3 px-4">Dokumen &amp; Versi</th>
                  <th className="py-3 px-4">Nomor Dokumen</th>
                  <th className="py-3 px-4">Shipment / Deklarasi</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4">Diunggah Oleh</th>
                  <th className="py-3 px-4 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant/20 text-body-md">
                {allDocs.map((doc) => (
                  <tr key={doc.id} className="hover:bg-surface-container-low/40">
                    <td className="py-3.5 px-4 font-medium text-on-surface">
                      {doc.title}{' '}
                      <span className="ml-1 px-2 py-0.5 rounded-full bg-surface-container-low text-label-sm text-on-surface-variant">
                        {doc.version_label}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-on-surface-variant">{doc.doc_number || '-'}</td>
                    <td className="py-3.5 px-4 text-primary font-medium">
                      {doc.shipment_id || '-'} {doc.declaration_number ? `• ${doc.declaration_number}` : ''}
                    </td>
                    <td className="py-3.5 px-4">
                      {(() => {
                        const dp = docStatusPill(doc.status);
                        return (
                          <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-label-sm font-medium ${dp.bg}`}>
                            <span className={dp.dot} />
                            {doc.status}
                          </span>
                        );
                      })()}
                    </td>
                    <td className="py-3.5 px-4 text-on-surface-variant">{doc.uploaded_by || '-'}</td>
                    <td className="py-3.5 px-4 text-right space-x-2">
                      <button
                        type="button"
                        onClick={() => downloadFile(`/documents/${doc.id}/download`, doc.file_name || `${doc.title}.txt`)}
                        className="px-3 py-1 rounded-full bg-surface-container-low text-on-surface text-label-sm hover:bg-surface-container"
                      >
                        Unduh
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setUploadTarget(doc);
                          setUploadDocNum(doc.doc_number || '');
                        }}
                        className="px-3 py-1 rounded-full bg-primary text-on-primary text-label-sm hover:bg-primary-container"
                      >
                        Revisi / Unggah
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* Modal: Real File Upload Dokumen */}
      {uploadTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-on-surface/40 backdrop-blur-sm p-4">
          <div className="bg-surface-container-lowest rounded-xl floating-shadow max-w-md w-full p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-headline-sm text-on-surface">Unggah {uploadTarget.title}</h3>
              <button
                onClick={() => setUploadTarget(null)}
                className="p-1 rounded-lg text-on-surface-variant hover:bg-surface-container-low"
                type="button"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <form onSubmit={handleUploadSubmit} className="space-y-4">
              <div>
                <label className="block text-label-md text-on-surface-variant mb-1">Nomor Dokumen</label>
                <input
                  value={uploadDocNum}
                  onChange={(e) => setUploadDocNum(e.target.value)}
                  placeholder="Contoh: COO-2025-88491"
                  className="w-full rounded-lg bg-surface-container-low border-none text-body-md focus:ring-2 focus:ring-primary"
                />
              </div>
              <div>
                <label className="block text-label-md text-on-surface-variant mb-1">
                  Berkas Dokumen (PDF, JPG, PNG, XLSX — Maks 10MB)
                </label>
                <input
                  type="file"
                  accept=".pdf,.jpg,.jpeg,.png,.webp,.xlsx,.csv,.txt"
                  onChange={(e) => setUploadFile(e.target.files?.[0] || null)}
                  className="w-full text-body-sm text-on-surface-variant file:mr-3 file:py-2 file:px-4 file:rounded-full file:border-0 file:bg-primary-fixed file:text-on-primary-fixed-variant file:font-medium hover:file:bg-primary-fixed-dim"
                />
              </div>
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setUploadTarget(null)}
                  className="px-4 py-2 rounded-full text-label-lg text-on-surface-variant hover:bg-surface-container-low"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={uploading}
                  className="px-5 py-2 rounded-full bg-primary text-on-primary text-label-lg hover:bg-primary-container disabled:opacity-60"
                >
                  {uploading ? 'Mengunggah...' : 'Simpan & Verifikasi'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal: Update Customs Declaration Status */}
      {editDecl && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-on-surface/40 backdrop-blur-sm p-4">
          <div className="bg-surface-container-lowest rounded-xl floating-shadow max-w-md w-full p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-headline-sm text-on-surface">Perbarui {editDecl.declaration_number}</h3>
              <button
                onClick={() => setEditDecl(null)}
                className="p-1 rounded-lg text-on-surface-variant hover:bg-surface-container-low"
                type="button"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <form onSubmit={handleUpdateDecl} className="space-y-4">
              <div>
                <label className="block text-label-md text-on-surface-variant mb-1">Status Clearance</label>
                <select
                  value={editDecl.status}
                  onChange={(e) => setEditDecl({ ...editDecl, status: e.target.value })}
                  className="w-full rounded-lg bg-surface-container-low border-none text-body-md focus:ring-2 focus:ring-primary"
                >
                  {['Diajukan', 'Dalam Pemeriksaan', 'Menunggu Pembayaran', 'Tertahan', 'Released'].map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-label-md text-on-surface-variant mb-1">Jalur Pemeriksaan</label>
                <select
                  value={editDecl.channel}
                  onChange={(e) => setEditDecl({ ...editDecl, channel: e.target.value })}
                  className="w-full rounded-lg bg-surface-container-low border-none text-body-md focus:ring-2 focus:ring-primary"
                >
                  <option value="Hijau">Hijau</option>
                  <option value="Kuning">Kuning</option>
                  <option value="Merah">Merah</option>
                </select>
              </div>
              <div>
                <label className="block text-label-md text-on-surface-variant mb-1">Catatan / Alasan Penahanan</label>
                <textarea
                  rows={3}
                  value={editDecl.hold_reason || ''}
                  onChange={(e) => setEditDecl({ ...editDecl, hold_reason: e.target.value })}
                  className="w-full rounded-lg bg-surface-container-low border-none text-body-md focus:ring-2 focus:ring-primary"
                />
              </div>
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setEditDecl(null)}
                  className="px-4 py-2 rounded-full text-label-lg text-on-surface-variant hover:bg-surface-container-low"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-full bg-primary text-on-primary text-label-lg hover:bg-primary-container"
                >
                  Simpan Perubahan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal: Create PIB / PEB */}
      {createDeclOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-on-surface/40 backdrop-blur-sm p-4">
          <div className="bg-surface-container-lowest rounded-xl floating-shadow max-w-lg w-full p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-headline-sm text-on-surface">Daftar Deklarasi PIB / PEB</h3>
              <button
                onClick={() => setCreateDeclOpen(false)}
                className="p-1 rounded-lg text-on-surface-variant hover:bg-surface-container-low"
                type="button"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <form onSubmit={handleCreateDecl} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-label-md text-on-surface-variant mb-1">Jenis Deklarasi</label>
                <select
                  value={declForm.declaration_type}
                  onChange={(e) => setDeclForm({ ...declForm, declaration_type: e.target.value })}
                  className="w-full rounded-lg bg-surface-container-low border-none text-body-md"
                >
                  <option value="PIB">PIB (Impor)</option>
                  <option value="PEB">PEB (Ekspor)</option>
                </select>
              </div>
              <div>
                <label className="block text-label-md text-on-surface-variant mb-1">Shipment Terkait</label>
                <select
                  required
                  value={declForm.shipment_id}
                  onChange={(e) => setDeclForm({ ...declForm, shipment_id: e.target.value })}
                  className="w-full rounded-lg bg-surface-container-low border-none text-body-md"
                >
                  {shipments.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.shipment_number} ({s.supplier_name})
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-label-md text-on-surface-variant mb-1">Customs Broker (PPJK)</label>
                <input
                  required
                  value={declForm.broker_name}
                  onChange={(e) => setDeclForm({ ...declForm, broker_name: e.target.value })}
                  className="w-full rounded-lg bg-surface-container-low border-none text-body-md"
                />
              </div>
              <div>
                <label className="block text-label-md text-on-surface-variant mb-1">Jalur Pemeriksaan</label>
                <select
                  value={declForm.channel}
                  onChange={(e) => setDeclForm({ ...declForm, channel: e.target.value })}
                  className="w-full rounded-lg bg-surface-container-low border-none text-body-md"
                >
                  <option value="Hijau">Hijau</option>
                  <option value="Kuning">Kuning</option>
                  <option value="Merah">Merah</option>
                </select>
              </div>
              <div>
                <label className="block text-label-md text-on-surface-variant mb-1">Nilai Pabean (IDR)</label>
                <input
                  type="number"
                  value={declForm.customs_value_idr}
                  onChange={(e) => setDeclForm({ ...declForm, customs_value_idr: Number(e.target.value) })}
                  className="w-full rounded-lg bg-surface-container-low border-none text-body-md"
                />
              </div>
              <div>
                <label className="block text-label-md text-on-surface-variant mb-1">Estimasi Bea &amp; Pajak (IDR)</label>
                <input
                  type="number"
                  value={declForm.duty_tax_idr}
                  onChange={(e) => setDeclForm({ ...declForm, duty_tax_idr: Number(e.target.value) })}
                  className="w-full rounded-lg bg-surface-container-low border-none text-body-md"
                />
              </div>
              <div className="sm:col-span-2 flex justify-end gap-2 mt-2">
                <button
                  type="button"
                  onClick={() => setCreateDeclOpen(false)}
                  className="px-4 py-2 rounded-full text-label-lg text-on-surface-variant hover:bg-surface-container-low"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-full bg-primary text-on-primary text-label-lg hover:bg-primary-container"
                >
                  Simpan Deklarasi
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
      {/* Modal: Pratinjau Dokumen */}
      {previewDoc && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-on-surface/50 backdrop-blur-sm p-4">
          <div className="bg-surface-container-lowest rounded-xl floating-shadow max-w-2xl w-full p-6 max-h-[88vh] flex flex-col">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="font-headline-sm text-on-surface">Pratinjau: {previewDoc.doc.title}</h3>
                <p className="text-body-sm text-on-surface-variant">
                  Versi {previewDoc.doc.version_label} • {previewDoc.doc.file_name || '-'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  if (previewDoc.url) URL.revokeObjectURL(previewDoc.url);
                  setPreviewDoc(null);
                }}
                className="p-1.5 rounded-full hover:bg-surface-container-low"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <div className="flex-1 overflow-auto rounded-xl bg-surface-container-low p-4">
              {previewDoc.kind === 'image' && (
                <img src={previewDoc.url} alt={previewDoc.doc.title} className="max-h-[60vh] mx-auto rounded-lg" />
              )}
              {previewDoc.kind === 'pdf' && (
                <iframe src={previewDoc.url} title={previewDoc.doc.title} className="w-full h-[60vh] rounded-lg bg-white" />
              )}
              {previewDoc.kind === 'metadata' && (
                <div className="space-y-2.5 text-body-md">
                  <div className="flex items-center gap-2 text-tertiary font-semibold mb-2">
                    <span className="material-symbols-outlined">verified_user</span>
                    <span>Lembar Verifikasi Metadata Dokumen</span>
                  </div>
                  {Object.entries(previewDoc.info || {}).map(([k, v]) => (
                    <div key={k} className="flex justify-between py-1.5 border-b border-outline-variant/20 text-body-sm">
                      <span className="text-on-surface-variant uppercase">{k.replace(/_/g, ' ')}</span>
                      <span className="font-medium text-on-surface">{String(v)}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Modal: Riwayat Versi Dokumen */}
      {versionHistory && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-on-surface/40 backdrop-blur-sm p-4">
          <div className="bg-surface-container-lowest rounded-xl floating-shadow max-w-lg w-full p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="font-headline-sm text-on-surface">Riwayat Versi: {versionHistory.document.title}</h3>
                <p className="text-body-sm text-on-surface-variant">Versi lama tersimpan permanen untuk kesiapan audit</p>
              </div>
              <button type="button" onClick={() => setVersionHistory(null)} className="p-1 rounded-lg hover:bg-surface-container-low">
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <div className="space-y-2.5 max-h-72 overflow-y-auto">
              {(versionHistory.versions || []).length === 0 ? (
                <p className="text-body-sm text-on-surface-variant">
                  Versi aktif saat ini: <strong>{versionHistory.document.version_label}</strong> ({versionHistory.document.file_name || '-'})
                </p>
              ) : (
                versionHistory.versions.map((v) => (
                  <div key={v.id} className="p-3 rounded-xl bg-surface-container-low text-body-sm flex items-start justify-between gap-2">
                    <div>
                      <span className="px-2 py-0.5 rounded-full bg-primary-fixed text-on-primary-fixed-variant text-label-sm font-semibold mr-2">
                        {v.version_label}
                      </span>
                      <span className="font-medium text-on-surface">{v.file_name || '-'}</span>
                      <p className="text-on-surface-variant mt-1">{v.notes || 'Unggahan dokumen'} • Oleh {v.uploaded_by || '-'}</p>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
