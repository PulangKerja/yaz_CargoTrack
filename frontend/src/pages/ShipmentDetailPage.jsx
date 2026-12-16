import React, { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { apiFetch, formatDateID, formatDateTimeID, formatIDR } from '../lib/api';
import { useToast } from '../context/ToastContext';
import { DetailPageSkeleton } from '../components/Skeleton';

const STAGE_ICONS = {
  1: 'receipt_long',
  2: 'inventory_2',
  3: 'event_available',
  4: 'sailing',
  5: 'anchor',
  6: 'gavel',
  7: 'local_shipping',
  8: 'warehouse',
  9: 'task_alt',
};

export default function ShipmentDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { showToast } = useToast();

  const [shipment, setShipment] = useState(null);
  const [loading, setLoading] = useState(true);

  const [etaModalOpen, setEtaModalOpen] = useState(false);
  const [milestoneModalOpen, setMilestoneModalOpen] = useState(false);
  const [containerModalOpen, setContainerModalOpen] = useState(false);
  const [closeModalOpen, setCloseModalOpen] = useState(false);
  const [closeAction, setCloseAction] = useState('close'); // 'close' | 'cancel'
  const [closeReason, setCloseReason] = useState('');
  const [forceClose, setForceClose] = useState(false);
  const [newContainer, setNewContainer] = useState({ number: '', size: "40' HC", seal: '', weight_kg: 18000 });

  const [etaForm, setEtaForm] = useState({ eta_current: '', reason: '' });
  const [msForm, setMsForm] = useState({ stage_number: 7, status_override: '', notes: '', location: '' });

  const loadDetail = useCallback(async () => {
    setLoading(true);
    try {
      const res = await apiFetch(`/shipments/${id}`);
      setShipment(res.data);
      setEtaForm({ eta_current: res.data.eta_current || '', reason: '' });
      setMsForm({
        stage_number: Math.min(9, (res.data.current_stage || 1) + 1),
        status_override: '',
        notes: '',
        location: res.data.destination_port_name || '',
      });
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setLoading(false);
    }
  }, [id, showToast]);

  useEffect(() => {
    loadDetail();
  }, [loadDetail]);

  const handleUpdateEta = async (e) => {
    e.preventDefault();
    try {
      await apiFetch(`/shipments/${shipment.id}/eta`, {
        method: 'PATCH',
        body: { ...etaForm, version: shipment.version },
      });
      setEtaModalOpen(false);
      showToast('ETA terbaru berhasil disimpan dan dicatat di jejak audit.');
      loadDetail();
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  const handleAddContainer = async (e) => {
    e.preventDefault();
    if (!newContainer.number.trim()) return;
    try {
      const updatedList = [...(shipment.containers || []), { ...newContainer, weight_kg: Number(newContainer.weight_kg || 0) }];
      await apiFetch(`/shipments/${shipment.id}/containers`, {
        method: 'PATCH',
        body: { containers: updatedList },
      });
      setNewContainer({ number: '', size: "40' HC", seal: '', weight_kg: 18000 });
      setContainerModalOpen(false);
      showToast('Kontainer berhasil ditambahkan ke shipment!');
      loadDetail();
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  const handleCloseOrCancel = async (e) => {
    e.preventDefault();
    try {
      if (closeAction === 'close') {
        await apiFetch(`/shipments/${shipment.id}/close`, {
          method: 'POST',
          body: { reason: closeReason, force_with_exception: forceClose },
        });
        showToast(`Shipment ${shipment.shipment_number} resmi ditutup!`);
      } else {
        await apiFetch(`/shipments/${shipment.id}/cancel`, {
          method: 'POST',
          body: { reason: closeReason },
        });
        showToast(`Shipment ${shipment.shipment_number} dibatalkan.`);
      }
      setCloseModalOpen(false);
      setCloseReason('');
      setForceClose(false);
      loadDetail();
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  const handleUpdateMilestone = async (e) => {
    e.preventDefault();
    try {
      await apiFetch(`/shipments/${shipment.id}/events`, {
        method: 'POST',
        body: {
          stage_number: Number(msForm.stage_number),
          status_override: msForm.status_override || undefined,
          notes: msForm.notes,
          location: msForm.location,
        },
      });
      setMilestoneModalOpen(false);
      showToast('Milestone shipment berhasil diperbarui!');
      loadDetail();
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  if (loading) {
    return <DetailPageSkeleton />;
  }
  if (!shipment) {
    return (
      <div className="p-8 text-center">
        <p className="text-on-surface-variant mb-4">Shipment tidak ditemukan.</p>
        <button
          onClick={() => navigate('/shipments')}
          className="px-4 py-2 rounded-full bg-primary text-on-primary text-label-lg"
          type="button"
        >
          Kembali ke Daftar Shipment
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* 1) Breadcrumb & Header Detail Shipment */}
      <section className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <nav className="flex items-center gap-1.5 font-label-md text-label-md text-on-surface-variant mb-1.5">
            <button onClick={() => navigate('/shipments')} className="hover:text-primary transition-colors" type="button">
              Shipment &amp; Pelacakan
            </button>
            <span className="material-symbols-outlined text-[16px]">chevron_right</span>
            <span className="text-on-surface font-semibold">{shipment.shipment_number}</span>
          </nav>
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="font-headline-md text-headline-md text-on-surface">{shipment.shipment_number}</h1>
            <span className="px-3 py-1 rounded-full bg-surface-container text-on-surface-variant font-label-md text-label-md flex items-center gap-1.5">
              <span className="material-symbols-outlined text-[16px] text-primary">
                {shipment.mode === 'Udara' ? 'flight' : shipment.mode === 'Darat' ? 'local_shipping' : 'directions_boat'}
              </span>
              {shipment.shipment_type} - Moda {shipment.mode}
            </span>
            {(() => {
              const st = shipment.status;
              const pill =
                st === 'Tertahan' || st === 'Customs Hold' || st === 'Cancelled'
                  ? { bg: 'bg-red-100 text-red-700 dark:bg-red-500/20 dark:text-red-300', dot: 'status-dot dot-red' }
                  : st === 'Goods Received' || st === 'Closed' || st === 'Customs Cleared'
                  ? { bg: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-300', dot: 'status-dot dot-emerald' }
                  : st === 'Customs In Progress' || st === 'Arrived'
                  ? { bg: 'bg-amber-100 text-amber-800 dark:bg-amber-500/20 dark:text-amber-300', dot: 'status-dot dot-amber' }
                  : { bg: 'bg-primary-fixed text-on-primary-fixed-variant', dot: 'status-dot dot-primary' };
              return (
                <span className={`px-3 py-1 rounded-full font-label-md text-label-md font-semibold flex items-center gap-2 ${pill.bg}`}>
                  <span className={pill.dot} />
                  {st}
                </span>
              );
            })()}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={() => setEtaModalOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-surface-container-lowest text-on-surface font-label-lg text-label-lg ambient-card hover:bg-surface-container-low active:scale-95 transition-all"
            type="button"
          >
            <span className="material-symbols-outlined text-[18px] text-on-surface-variant">schedule</span>
            <span>Ubah ETA</span>
          </button>
          <button
            onClick={() => setMilestoneModalOpen(true)}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary text-on-primary font-label-lg text-label-lg hover:bg-primary-container active:scale-95 transition-all"
            type="button"
          >
            <span className="material-symbols-outlined text-[18px]">update</span>
            <span>Perbarui Milestone</span>
          </button>
          {!['Closed', 'Cancelled'].includes(shipment.status) && (
            <button
              onClick={() => {
                setCloseAction('close');
                setCloseModalOpen(true);
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-tertiary-container text-on-tertiary-container font-label-lg hover:opacity-90 active:scale-95 transition-all"
              type="button"
            >
              <span className="material-symbols-outlined text-[18px]">lock</span>
              <span>Tutup / Batalkan</span>
            </button>
          )}
        </div>
      </section>

      {/* 2) Kartu Ringkasan Informasi Utama (Bento Grid) */}
      <section className="grid grid-cols-1 md:grid-cols-12 gap-4">
        {/* Left 8 cols */}
        <div className="md:col-span-8 bg-surface-container-lowest rounded-xl p-6 ambient-card">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
            <h2 className="font-headline-sm text-headline-sm text-on-surface">Ringkasan Informasi Shipment</h2>
            <span className="font-label-md text-label-md text-on-surface-variant">
              Terakhir diperbarui: {formatDateTimeID(shipment.updated_at)}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-y-5 gap-x-6">
            <div>
              <div className="font-label-md text-label-md text-on-surface-variant mb-1">Nomor PO Terkait</div>
              {shipment.po_number ? (
                <button
                  onClick={() => navigate(`/purchase-orders?q=${encodeURIComponent(shipment.po_number)}`)}
                  className="font-title-md text-title-md text-primary hover:underline flex items-center gap-1"
                  type="button"
                >
                  {shipment.po_number}
                  <span className="material-symbols-outlined text-[16px]">open_in_new</span>
                </button>
              ) : (
                <div className="font-body-md text-on-surface-variant">-</div>
              )}
            </div>
            <div>
              <div className="font-label-md text-label-md text-on-surface-variant mb-1">Pemasok (Supplier)</div>
              <div className="font-body-md text-on-surface font-medium">{shipment.supplier_name}</div>
            </div>
            <div>
              <div className="font-label-md text-label-md text-on-surface-variant mb-1">Freight Forwarder</div>
              <div className="font-body-md text-on-surface font-medium">{shipment.forwarder_name}</div>
            </div>
            <div>
              <div className="font-label-md text-label-md text-on-surface-variant mb-1">Customs Broker (PPJK)</div>
              <div className="font-body-md text-on-surface font-medium">{shipment.broker_name}</div>
            </div>
            <div>
              <div className="font-label-md text-label-md text-on-surface-variant mb-1">Vessel / Flight</div>
              <div className="font-body-md text-on-surface font-medium">{shipment.vessel_or_flight || '-'}</div>
            </div>
            <div>
              <div className="font-label-md text-label-md text-on-surface-variant mb-1">Nomor Kontainer &amp; Seal</div>
              <div className="font-body-md text-on-surface font-medium">
                {shipment.container_number || '-'} <span className="text-on-surface-variant">•</span>{' '}
                {shipment.seal_number || '-'}
              </div>
            </div>
          </div>

          {/* Iconic 3-Node Visual Route Corridor (Origin -> Transit -> Destination) */}
          <div className="mt-6 pt-5 border-t border-outline-variant/30">
            <div className="flex items-center justify-between text-label-sm text-on-surface-variant mb-3">
              <span className="font-semibold uppercase tracking-wider">Koridor Rute Pengiriman</span>
              <span className="px-2.5 py-0.5 rounded-full bg-primary-fixed/70 text-on-primary-fixed-variant font-semibold tabular-nums">
                Progres {Math.min(100, Math.round((shipment.current_stage / 9) * 100))}% • Tahap {shipment.current_stage}/9
              </span>
            </div>

            <div className="relative flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              {/* Origin Node */}
              <div className="flex items-center gap-3 z-10 bg-surface-container-lowest pr-2">
                <div className="w-10 h-10 rounded-xl bg-primary-fixed text-primary flex items-center justify-center shrink-0 ring-4 ring-surface-container-lowest">
                  <span className="material-symbols-outlined text-[20px]">anchor</span>
                </div>
                <div>
                  <div className="font-label-sm text-on-surface-variant">ASAL ({shipment.origin_port_code})</div>
                  <div className="font-body-md text-on-surface font-semibold">{shipment.origin_port_name}</div>
                </div>
              </div>

              {/* Animated Track + Floating Mode Marker + Optional Transit Node */}
              <div className="hidden sm:flex flex-col items-center flex-1 px-2 relative">
                <div className="w-full h-2 rounded-full bg-surface-container-high relative">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-primary via-primary-container to-tertiary transition-all duration-700"
                    style={{ width: `${Math.min(100, Math.round((shipment.current_stage / 9) * 100))}%` }}
                  />
                  {/* Floating Vehicle Marker */}
                  <div
                    className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-primary text-on-primary shadow-md ring-4 ring-primary-fixed/70 flex items-center justify-center transition-all duration-700"
                    style={{ left: `${Math.min(96, Math.max(6, Math.round((shipment.current_stage / 9) * 100)))}%` }}
                    title={`Posisi aktual: Tahap ${shipment.current_stage} (${shipment.status})`}
                  >
                    <span className="material-symbols-outlined text-[16px]">
                      {shipment.mode === 'Udara' ? 'flight' : shipment.mode === 'Darat' ? 'local_shipping' : 'directions_boat'}
                    </span>
                  </div>
                </div>
                <div className="mt-3 flex items-center gap-1.5 text-label-sm text-on-surface-variant">
                  <span className="w-2 h-2 rounded-full bg-secondary-container" />
                  <span>{shipment.transit_port_name ? `Transit: ${shipment.transit_port_name}` : 'Direct Route (Tanpa Transit)'}</span>
                </div>
              </div>

              {/* Destination Node */}
              <div className="flex items-center gap-3 z-10 bg-surface-container-lowest pl-2">
                <div className="w-10 h-10 rounded-xl bg-tertiary-fixed/70 text-tertiary flex items-center justify-center shrink-0 ring-4 ring-surface-container-lowest">
                  <span className="material-symbols-outlined text-[20px]">location_on</span>
                </div>
                <div>
                  <div className="font-label-sm text-on-surface-variant">TUJUAN ({shipment.destination_port_code})</div>
                  <div className="font-body-md text-on-surface font-semibold">{shipment.destination_port_name}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Multi-Container Strip */}
          <div className="mt-5 pt-4 border-t border-outline-variant/20">
            <div className="flex items-center justify-between mb-2.5">
              <span className="text-label-md text-on-surface-variant font-semibold">
                Daftar Kontainer &amp; Segel ({(shipment.containers || []).length})
              </span>
              <button
                type="button"
                onClick={() => setContainerModalOpen(true)}
                className="text-label-sm text-primary hover:underline font-medium"
              >
                + Tambah Kontainer
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {(shipment.containers || []).map((c, idx) => (
                <div key={idx} className="px-3 py-1.5 rounded-lg bg-surface-container-low text-body-sm flex items-center gap-2">
                  <span className="material-symbols-outlined text-[16px] text-primary">deployed_code</span>
                  <span className="font-semibold text-on-surface">{c.number}</span>
                  <span className="text-on-surface-variant">({c.size}) • Seal: {c.seal}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right 4 cols: Dark Accent Card for ETA Comparison */}
        <div className="md:col-span-4 bg-inverse-surface text-inverse-on-surface rounded-xl p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="font-label-lg text-label-lg text-inverse-on-surface/80">Perbandingan ETA</span>
              {shipment.delay_days > 0 ? (
                <span className="px-2.5 py-1 rounded-full bg-secondary-container text-on-secondary-fixed font-label-sm text-label-sm font-semibold">
                  +{shipment.delay_days} Hari Terlambat
                </span>
              ) : (
                <span className="px-2.5 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed-variant font-label-sm text-label-sm font-semibold">
                  Sesuai Jadwal
                </span>
              )}
            </div>
            <div className="space-y-4">
              <div className="p-3.5 rounded-xl bg-surface-container-lowest/5">
                <div className="font-label-md text-label-md text-inverse-on-surface/70 mb-1">ETA Awal (Rencana)</div>
                <div
                  className={`font-headline-sm text-headline-sm text-inverse-on-surface/90 ${
                    shipment.delay_days > 0 ? 'line-through decoration-secondary-container' : ''
                  }`}
                >
                  {formatDateID(shipment.eta_initial)}
                </div>
              </div>
              <div className="p-3.5 rounded-xl bg-primary-container/20 border border-inverse-primary/20">
                <div className="font-label-md text-label-md text-inverse-primary mb-1">
                  ETA Terbaru (Aktual/Estimasi)
                </div>
                <div className="font-headline-md text-headline-md text-on-primary">
                  {formatDateID(shipment.eta_current)}
                </div>
                {shipment.delay_reason && (
                  <div className="font-body-sm text-body-sm text-inverse-on-surface/75 mt-1">
                    Alasan: {shipment.delay_reason}
                  </div>
                )}
              </div>
            </div>
          </div>
          <div className="mt-4 pt-3 border-t border-inverse-on-surface/10 flex items-center justify-between font-body-sm text-inverse-on-surface/75">
            <span>Estimasi Keluar Pelabuhan:</span>
            <span className="font-semibold text-inverse-on-surface">
              {formatDateID(shipment.estimated_port_exit || shipment.eta_current)}
            </span>
          </div>
        </div>
      </section>

      {/* 3) Timeline Milestone End-to-End & 4) Riwayat Aktivitas & Jejak Audit */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left 7 cols: Vertical End-to-End Milestone Timeline */}
        <div className="lg:col-span-7 bg-surface-container-lowest rounded-xl p-6 ambient-card">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="font-headline-sm text-headline-sm text-on-surface">Timeline Milestone End-to-End</h2>
              <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                Pelacakan 9 tahap utama dari PO hingga penutupan shipment
              </p>
            </div>
            <span className="px-3 py-1 rounded-full bg-surface-container-low text-primary font-label-md text-label-md font-semibold">
              Tahap {shipment.current_stage} dari 9
            </span>
          </div>

          <div className="relative">
            {(shipment.milestones || []).map((m, idx) => {
              const isCompleted = m.status === 'COMPLETED';
              const isActive = m.status === 'IN_PROGRESS';
              const isLast = idx === shipment.milestones.length - 1;
              return (
                <div key={m.id} className={`flex gap-4 ${isLast ? '' : 'pb-6'} relative`}>
                  <div className="flex flex-col items-center">
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 z-10 ${
                        isCompleted
                          ? 'bg-tertiary-fixed text-on-tertiary-fixed-variant'
                          : isActive
                          ? 'bg-primary text-on-primary ring-4 ring-primary-fixed'
                          : 'bg-surface-container-high text-on-surface-variant'
                      }`}
                    >
                      <span className="material-symbols-outlined text-[18px]">
                        {isCompleted ? 'check' : STAGE_ICONS[m.stage_number] || 'hourglass_empty'}
                      </span>
                    </div>
                    {!isLast && (
                      <div
                        className={`w-0.5 flex-1 my-1 ${
                          isCompleted ? 'bg-tertiary-fixed-dim' : 'bg-outline-variant/40'
                        }`}
                      />
                    )}
                  </div>

                  <div
                    className={`flex-1 ${
                      isActive ? 'p-3.5 -mt-1 rounded-xl bg-surface-container-low' : 'pt-1'
                    } ${!isCompleted && !isActive ? 'opacity-75' : ''}`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className={`font-title-md text-title-md ${isActive ? 'text-primary' : 'text-on-surface'}`}>
                        {m.stage_number}. {m.title}
                      </h3>
                      <span
                        className={`px-2.5 py-0.5 rounded-full font-label-sm text-label-sm ${
                          isCompleted
                            ? 'bg-tertiary-fixed text-on-tertiary-fixed-variant'
                            : isActive
                            ? 'bg-primary-fixed text-on-primary-fixed-variant font-semibold'
                            : 'bg-surface-container-high text-on-surface-variant'
                        }`}
                      >
                        {isCompleted ? 'Selesai' : isActive ? 'Sedang Berlangsung' : 'Menunggu'}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-x-6 gap-y-1 mt-1 font-body-sm text-body-sm text-on-surface-variant">
                      <span>
                        Rencana: <strong className="text-on-surface font-medium">{formatDateID(m.planned_date)}</strong>
                      </span>
                      <span>
                        {isActive ? 'Estimasi Selesai: ' : 'Aktual: '}
                        <strong className={isCompleted ? 'text-tertiary font-medium' : isActive ? 'text-primary font-medium' : ''}>
                          {isActive ? formatDateID(m.estimated_date) : m.actual_date ? formatDateID(m.actual_date) : '-'}
                        </strong>
                      </span>
                    </div>
                    {m.notes && (
                      <p className="font-body-sm text-body-sm text-on-surface-variant mt-2">{m.notes}</p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right 5 cols: Riwayat Aktivitas & Jejak Audit + Linked Records */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <div className="bg-surface-container-lowest rounded-xl p-6 ambient-card flex flex-col">
            <div className="flex items-center justify-between mb-5">
              <div>
                <h2 className="font-headline-sm text-headline-sm text-on-surface">
                  Riwayat Aktivitas &amp; Jejak Audit
                </h2>
                <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                  Catatan perubahan data secara kronologis (append-only)
                </p>
              </div>
              <span className="material-symbols-outlined text-on-surface-variant">history</span>
            </div>

            <div className="space-y-4">
              {(shipment.audits || []).length === 0 ? (
                <p className="text-body-sm text-on-surface-variant">Belum ada riwayat perubahan tercatat.</p>
              ) : (
                shipment.audits.map((a) => (
                  <div key={a.id} className="p-4 rounded-xl bg-surface-container-low/60 border border-outline-variant/20">
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span className="font-label-lg text-label-lg text-on-surface font-semibold">
                        {a.actor_name}
                      </span>
                      <span className="font-label-sm text-label-sm text-on-surface-variant">
                        {formatDateTimeID(a.occurred_at)}
                      </span>
                    </div>
                    <div className="font-body-sm text-body-sm text-on-surface mb-2">
                      Aksi: <strong className="text-primary">{a.action}</strong>
                    </div>
                    {(a.before?.label || a.after?.label) && (
                      <div className="flex flex-wrap items-center gap-2 text-body-sm bg-surface-container-lowest p-2 rounded-lg mb-2">
                        {a.before?.label && (
                          <span className="px-2 py-0.5 rounded bg-surface-container-high text-on-surface-variant line-through">
                            {a.before.label}
                          </span>
                        )}
                        {a.before?.label && a.after?.label && (
                          <span className="material-symbols-outlined text-[16px] text-on-surface-variant">
                            arrow_forward
                          </span>
                        )}
                        {a.after?.label && (
                          <span className="px-2 py-0.5 rounded bg-primary-fixed text-on-primary-fixed-variant font-medium">
                            {a.after.label}
                          </span>
                        )}
                      </div>
                    )}
                    {a.reason && (
                      <p className="font-body-sm text-body-sm text-on-surface-variant italic">
                        &ldquo;{a.reason}&rdquo;
                      </p>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Linked Costs & Docs Summary Card */}
          <div className="bg-surface-container-lowest rounded-xl p-5 ambient-card space-y-3">
            <h3 className="font-title-md text-title-md text-on-surface">Tautan Modul Terkait</h3>
            <div className="grid grid-cols-2 gap-3 text-body-sm">
              <button
                type="button"
                onClick={() => navigate('/customs')}
                className="p-3 rounded-xl bg-surface-container-low hover:bg-primary-fixed/40 text-left transition-colors"
              >
                <span className="text-label-sm text-on-surface-variant">Deklarasi Bea Cukai</span>
                <p className="font-title-md text-on-surface mt-0.5">
                  {shipment.customs?.length || 0} PIB/PEB
                </p>
              </button>
              <button
                type="button"
                onClick={() => navigate('/documents')}
                className="p-3 rounded-xl bg-surface-container-low hover:bg-primary-fixed/40 text-left transition-colors"
              >
                <span className="text-label-sm text-on-surface-variant">Dokumen Wajib</span>
                <p className="font-title-md text-on-surface mt-0.5">
                  {shipment.documents?.length || 0} Dokumen
                </p>
              </button>
              <button
                type="button"
                onClick={() => navigate('/warehouse')}
                className="p-3 rounded-xl bg-surface-container-low hover:bg-primary-fixed/40 text-left transition-colors"
              >
                <span className="text-label-sm text-on-surface-variant">Penerimaan Gudang</span>
                <p className="font-title-md text-on-surface mt-0.5">
                  {shipment.receipts?.length || 0} Goods Receipt
                </p>
              </button>
              <button
                type="button"
                onClick={() => navigate('/costs')}
                className="p-3 rounded-xl bg-surface-container-low hover:bg-primary-fixed/40 text-left transition-colors"
              >
                <span className="text-label-sm text-on-surface-variant">Total Landed Cost</span>
                <p className="font-title-md text-on-surface mt-0.5 tabular-nums">
                  {formatIDR((shipment.costs || []).reduce((sum, c) => sum + Number(c.actual_idr || 0), 0))}
                </p>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Modal: Ubah ETA */}
      {etaModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-on-surface/40 backdrop-blur-sm p-4">
          <div className="bg-surface-container-lowest rounded-xl floating-shadow max-w-md w-full p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-headline-sm text-headline-sm text-on-surface">Ubah ETA Shipment</h3>
              <button
                onClick={() => setEtaModalOpen(false)}
                className="p-1 rounded-lg text-on-surface-variant hover:bg-surface-container-low"
                type="button"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <form onSubmit={handleUpdateEta} className="space-y-4">
              <div>
                <label className="block text-label-md text-on-surface-variant mb-1">ETA Terbaru</label>
                <input
                  type="date"
                  required
                  value={etaForm.eta_current}
                  onChange={(e) => setEtaForm({ ...etaForm, eta_current: e.target.value })}
                  className="w-full rounded-lg bg-surface-container-low border-none text-body-md focus:ring-2 focus:ring-primary"
                />
              </div>
              <div>
                <label className="block text-label-md text-on-surface-variant mb-1">
                  Alasan Perubahan ETA (Wajib Audit)
                </label>
                <textarea
                  rows={3}
                  required
                  placeholder="Contoh: Antrean sandar pelabuhan atau pemeriksaan fisik jalur merah..."
                  value={etaForm.reason}
                  onChange={(e) => setEtaForm({ ...etaForm, reason: e.target.value })}
                  className="w-full rounded-lg bg-surface-container-low border-none text-body-md focus:ring-2 focus:ring-primary"
                />
              </div>
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setEtaModalOpen(false)}
                  className="px-4 py-2 rounded-full text-label-lg text-on-surface-variant hover:bg-surface-container-low"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-full bg-primary text-on-primary text-label-lg hover:bg-primary-container"
                >
                  Simpan ETA
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal: Perbarui Milestone */}
      {milestoneModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-on-surface/40 backdrop-blur-sm p-4">
          <div className="bg-surface-container-lowest rounded-xl floating-shadow max-w-md w-full p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-headline-sm text-headline-sm text-on-surface">Perbarui Milestone</h3>
              <button
                onClick={() => setMilestoneModalOpen(false)}
                className="p-1 rounded-lg text-on-surface-variant hover:bg-surface-container-low"
                type="button"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <form onSubmit={handleUpdateMilestone} className="space-y-4">
              <div>
                <label className="block text-label-md text-on-surface-variant mb-1">Tahap Milestone Tujuan</label>
                <select
                  value={msForm.stage_number}
                  onChange={(e) => setMsForm({ ...msForm, stage_number: Number(e.target.value) })}
                  className="w-full rounded-lg bg-surface-container-low border-none text-body-md focus:ring-2 focus:ring-primary"
                >
                  {(shipment.milestones || []).map((m) => (
                    <option
                      key={m.stage_number}
                      value={m.stage_number}
                      disabled={m.stage_number < shipment.current_stage}
                    >
                      {m.stage_number}. {m.title} {m.stage_number < shipment.current_stage ? '(Selesai)' : ''}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-label-md text-on-surface-variant mb-1">Lokasi Aktual</label>
                <input
                  value={msForm.location}
                  onChange={(e) => setMsForm({ ...msForm, location: e.target.value })}
                  className="w-full rounded-lg bg-surface-container-low border-none text-body-md focus:ring-2 focus:ring-primary"
                />
              </div>
              <div>
                <label className="block text-label-md text-on-surface-variant mb-1">Catatan &amp; Bukti Operasional</label>
                <textarea
                  rows={3}
                  required
                  placeholder="Contoh: SPPB telah terbit dan kontainer dijadwalkan keluar terminal..."
                  value={msForm.notes}
                  onChange={(e) => setMsForm({ ...msForm, notes: e.target.value })}
                  className="w-full rounded-lg bg-surface-container-low border-none text-body-md focus:ring-2 focus:ring-primary"
                />
              </div>
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setMilestoneModalOpen(false)}
                  className="px-4 py-2 rounded-full text-label-lg text-on-surface-variant hover:bg-surface-container-low"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-full bg-primary text-on-primary text-label-lg hover:bg-primary-container"
                >
                  Simpan Milestone
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
      {/* Modal: Tambah Kontainer */}
      {containerModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-on-surface/40 backdrop-blur-sm p-4">
          <div className="bg-surface-container-lowest rounded-xl floating-shadow max-w-md w-full p-6">
            <h3 className="font-headline-sm text-on-surface mb-4">Tambah Kontainer ke Shipment</h3>
            <form onSubmit={handleAddContainer} className="space-y-3">
              <input required placeholder="Nomor Kontainer (ISO 6346, mis: MSKU-912041-2)" value={newContainer.number} onChange={(e) => setNewContainer({ ...newContainer, number: e.target.value })} className="w-full rounded-lg bg-surface-container-low border-none text-body-md" />
              <div className="grid grid-cols-2 gap-2">
                <select value={newContainer.size} onChange={(e) => setNewContainer({ ...newContainer, size: e.target.value })} className="rounded-lg bg-surface-container-low border-none text-body-md">
                  <option value="20' GP">20' GP</option>
                  <option value="40' GP">40' GP</option>
                  <option value="40' HC">40' HC</option>
                  <option value="40' RF">40' Reefer</option>
                  <option value="Air ULD">Air ULD</option>
                </select>
                <input required placeholder="Nomor Segel (Seal)" value={newContainer.seal} onChange={(e) => setNewContainer({ ...newContainer, seal: e.target.value })} className="rounded-lg bg-surface-container-low border-none text-body-md" />
              </div>
              <input type="number" placeholder="Berat Kotor (kg)" value={newContainer.weight_kg} onChange={(e) => setNewContainer({ ...newContainer, weight_kg: e.target.value })} className="w-full rounded-lg bg-surface-container-low border-none text-body-md" />
              <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={() => setContainerModalOpen(false)} className="px-4 py-2 rounded-full text-on-surface-variant">Batal</button>
                <button type="submit" className="px-5 py-2 rounded-full bg-primary text-on-primary">Simpan Kontainer</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal: Tutup / Batalkan Shipment (Konfirmasi Tindakan Berisiko) */}
      {closeModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-on-surface/40 backdrop-blur-sm p-4">
          <div className="bg-surface-container-lowest rounded-xl floating-shadow max-w-md w-full p-6 space-y-4">
            <h3 className="font-headline-sm text-on-surface">Tutup atau Batalkan Shipment</h3>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setCloseAction('close')}
                className={`flex-1 py-2 rounded-lg text-label-md font-semibold ${
                  closeAction === 'close' ? 'bg-tertiary-container text-on-tertiary-container' : 'bg-surface-container-low text-on-surface-variant'
                }`}
              >
                Tutup Shipment (Selesai)
              </button>
              <button
                type="button"
                onClick={() => setCloseAction('cancel')}
                className={`flex-1 py-2 rounded-lg text-label-md font-semibold ${
                  closeAction === 'cancel' ? 'bg-error text-on-error' : 'bg-surface-container-low text-on-surface-variant'
                }`}
              >
                Batalkan Shipment
              </button>
            </div>
            <form onSubmit={handleCloseOrCancel} className="space-y-3">
              <textarea
                rows={3}
                required={closeAction === 'cancel' || forceClose}
                placeholder={closeAction === 'close' ? 'Catatan penutupan & rekonsiliasi...' : 'Alasan resmi pembatalan (wajib audit)...'}
                value={closeReason}
                onChange={(e) => setCloseReason(e.target.value)}
                className="w-full rounded-lg bg-surface-container-low border-none text-body-md"
              />
              {closeAction === 'close' && (
                <label className="flex items-center gap-2 text-body-sm text-on-surface-variant cursor-pointer">
                  <input type="checkbox" checked={forceClose} onChange={(e) => setForceClose(e.target.checked)} className="rounded text-primary" />
                  <span>Izinkan tutup dengan pengecualian jika masih ada penghambat</span>
                </label>
              )}
              <div className="flex justify-end gap-2">
                <button type="button" onClick={() => setCloseModalOpen(false)} className="px-4 py-2 rounded-full text-on-surface-variant">Batal</button>
                <button
                  type="submit"
                  className={`px-5 py-2 rounded-full text-label-lg ${
                    closeAction === 'cancel' ? 'bg-error text-on-error' : 'bg-primary text-on-primary'
                  }`}
                >
                  Konfirmasi
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
