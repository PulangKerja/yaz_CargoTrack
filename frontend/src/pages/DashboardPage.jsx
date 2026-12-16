import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { apiFetch, formatDateID } from '../lib/api';
import { buildSmoothPath, buildSmoothAreaPath } from '../lib/chartUtils';

export default function DashboardPage() {
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeMode, setActiveMode] = useState('Semua');
  const [hoveredIdx, setHoveredIdx] = useState(null);

  useEffect(() => {
    apiFetch('/reporting/dashboard')
      .then((res) => setData(res.data))
      .finally(() => setLoading(false));
  }, []);

  if (loading || !data) {
    return (
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-gutter animate-pulse">
        <div className="xl:col-span-8 space-y-4">
          <div className="h-52 rounded-xl bg-surface-container-high" />
          <div className="grid grid-cols-3 gap-4">
            <div className="h-28 rounded-xl bg-surface-container-high" />
            <div className="h-28 rounded-xl bg-surface-container-high" />
            <div className="h-28 rounded-xl bg-surface-container-high" />
          </div>
        </div>
        <div className="xl:col-span-4 space-y-4">
          <div className="h-72 rounded-xl bg-surface-container-high" />
          <div className="h-36 rounded-xl bg-surface-container-high" />
        </div>
      </div>
    );
  }

  const { hero, kpis, stages, trends, notifications, priority_shipments } = data;
  const totalImEx = Math.max(1, hero.import_count + hero.export_count);
  const importPct = Math.round((hero.import_count / totalImEx) * 100);
  const exportPct = 100 - importPct;
  const ringCircumference = 163.36;
  const ringOffset = ringCircumference - (ringCircumference * Math.min(100, hero.on_time_rate)) / 100;

  const trendPoints = trends[activeMode] || trends.Semua;
  const maxDays = Math.ceil((Math.max(...trendPoints.map((p) => Math.max(p.planned, p.actual)), 1) * 1.25) / 2) * 2;
  const chartW = 640;
  const chartH = 220;
  const padL = 40;
  const padR = 20;
  const padT = 20;
  const padB = 30;
  const plotW = chartW - padL - padR;
  const plotH = chartH - padT - padB;
  const baseY = padT + plotH;

  const xPositions = trendPoints.map((_, i) => padL + (plotW / trendPoints.length) * (i + 0.5));
  const mapY = (val) => baseY - (val / maxDays) * plotH;

  const plannedCoords = trendPoints.map((p, idx) => ({ x: xPositions[idx], y: mapY(p.planned) }));
  const actualCoords = trendPoints.map((p, idx) => ({ x: xPositions[idx], y: mapY(p.actual) }));
  const plannedPath = buildSmoothPath(plannedCoords, 0.22);
  const actualPath = buildSmoothPath(actualCoords, 0.22);
  const plannedArea = buildSmoothAreaPath(plannedCoords, baseY, 0.22);
  const actualArea = buildSmoothAreaPath(actualCoords, baseY, 0.22);
  const yTicks = [0, 0.33, 0.66, 1].map((t) => ({
    y: baseY - t * plotH,
    label: `${Math.round(t * maxDays)}h`,
  }));

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-gutter">
      {/* Left & Center Main Column (8 cols on xl) */}
      <div className="xl:col-span-8 flex flex-col gap-gutter">
        {/* 1) Top Coral/Salmon Highlight Card */}
        <section className="rounded-xl bg-secondary-container text-on-primary p-5 md:p-6 relative overflow-hidden">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-5">
            <div>
              <span className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-on-primary/20 text-on-primary text-label-sm font-label-sm mb-2">
                <span className="status-dot status-dot-sm dot-white" />
                Operasional Hari Ini
              </span>
              <h1 className="text-headline-sm md:text-headline-md font-headline-md text-on-primary">
                Ringkasan Pengiriman Aktif
              </h1>
              <p className="text-body-sm font-body-sm text-on-primary/85 mt-0.5">
                Pemantauan real-time kargo impor &amp; ekspor lintas pelabuhan
              </p>
            </div>
            {/* Tim Operasional Bertugas */}
            <div className="flex items-center gap-2 bg-on-primary/15 backdrop-blur-sm px-3 py-2 rounded-xl">
              <div className="flex -space-x-2">
                {['RK', 'DP', 'SR'].map((initials) => (
                  <div
                    key={initials}
                    className="w-7 h-7 rounded-full bg-inverse-surface text-inverse-on-surface text-[11px] font-bold flex items-center justify-center ring-2 ring-secondary-container"
                  >
                    {initials}
                  </div>
                ))}
              </div>
              <div className="pl-1">
                <p className="text-label-sm font-label-sm text-on-primary">Tim Bertugas</p>
                <p className="text-body-sm font-body-sm text-on-primary/80">
                  {hero.active_coordinators} Koordinator
                </p>
              </div>
            </div>
          </div>

          {/* Highlight Metrics Row */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-center bg-on-primary/15 rounded-xl p-4">
            <div className="cursor-pointer" onClick={() => navigate('/shipments')}>
              <p className="text-label-md font-label-md text-on-primary/85">Shipment Aktif Hari Ini</p>
              <p className="text-headline-lg font-headline-lg text-on-primary mt-1 tabular-nums">
                {hero.active_shipments}
              </p>
              <p className="text-body-sm font-body-sm text-on-primary/85 mt-1">
                Terhubung langsung ke database
              </p>
            </div>

            <div className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between text-body-sm font-body-sm text-on-primary">
                <span>Impor (FCL/LCL/Air)</span>
                <span className="font-semibold tabular-nums">{hero.import_count}</span>
              </div>
              <div className="w-full h-1.5 rounded-full bg-on-primary/25 overflow-hidden">
                <div className="h-full bg-on-primary rounded-full" style={{ width: `${importPct}%` }} />
              </div>
              <div className="flex items-center justify-between text-body-sm font-body-sm text-on-primary mt-1">
                <span>Ekspor (Air/Sea)</span>
                <span className="font-semibold tabular-nums">{hero.export_count}</span>
              </div>
              <div className="w-full h-1.5 rounded-full bg-on-primary/25 overflow-hidden">
                <div className="h-full bg-on-primary rounded-full" style={{ width: `${exportPct}%` }} />
              </div>
            </div>

            {/* On-Time Rate Circular Progress */}
            <div className="flex items-center gap-3 sm:justify-end">
              <div className="relative w-16 h-16 flex items-center justify-center shrink-0">
                <svg className="w-16 h-16 -rotate-90" viewBox="0 0 64 64">
                  <circle
                    className="text-on-primary/25"
                    cx="32"
                    cy="32"
                    fill="none"
                    r="26"
                    stroke="currentColor"
                    strokeWidth="6"
                  />
                  <circle
                    className="text-on-primary"
                    cx="32"
                    cy="32"
                    fill="none"
                    r="26"
                    stroke="currentColor"
                    strokeDasharray={ringCircumference}
                    strokeDashoffset={ringOffset}
                    strokeLinecap="round"
                    strokeWidth="6"
                  />
                </svg>
                <span className="absolute text-label-lg font-label-lg font-bold text-on-primary tabular-nums">
                  {hero.on_time_rate}%
                </span>
              </div>
              <div>
                <p className="text-label-md font-label-md text-on-primary">On-Time Rate</p>
                <p className="text-body-sm font-body-sm text-on-primary/85">
                  Target: {hero.target_on_time}%
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 2) Three Clean White KPI Cards */}
        <section className="grid grid-cols-1 sm:grid-cols-3 gap-gutter">
          <div
            onClick={() => navigate('/purchase-orders')}
            className="bg-surface-container-lowest rounded-xl p-5 ambient-card flex flex-col justify-between gap-3 cursor-pointer hover:ring-2 hover:ring-primary/20 transition-all"
          >
            <div className="flex items-center justify-between">
              <span className="text-label-md font-label-md text-on-surface-variant">PO Terbuka</span>
              <span className="w-8 h-8 rounded-lg bg-primary-fixed/60 text-primary flex items-center justify-center">
                <span className="material-symbols-outlined text-[18px]">receipt_long</span>
              </span>
            </div>
            <div>
              <p className="text-headline-md font-headline-md text-on-surface tabular-nums">
                {kpis.open_pos}
              </p>
              <p className="text-body-sm font-body-sm text-tertiary mt-1 flex items-center gap-1">
                <span className="material-symbols-outlined text-[14px]">trending_up</span>
                Aktif &amp; siap dialokasikan
              </p>
            </div>
          </div>

          <div
            onClick={() => navigate('/shipments')}
            className="bg-surface-container-lowest rounded-xl p-5 ambient-card flex flex-col justify-between gap-3 cursor-pointer hover:ring-2 hover:ring-primary/20 transition-all"
          >
            <div className="flex items-center justify-between">
              <span className="text-label-md font-label-md text-on-surface-variant">Shipment Aktif</span>
              <span className="w-8 h-8 rounded-lg bg-primary-fixed/60 text-primary flex items-center justify-center">
                <span className="material-symbols-outlined text-[18px]">local_shipping</span>
              </span>
            </div>
            <div>
              <p className="text-headline-md font-headline-md text-on-surface tabular-nums">
                {kpis.active_shipments}
              </p>
              <p className="text-body-sm font-body-sm text-tertiary mt-1 flex items-center gap-1">
                <span className="material-symbols-outlined text-[14px]">trending_up</span>
                Dalam pemantauan aktif
              </p>
            </div>
          </div>

          <div
            onClick={() => navigate('/warehouse')}
            className="bg-surface-container-lowest rounded-xl p-5 ambient-card flex flex-col justify-between gap-3 cursor-pointer hover:ring-2 hover:ring-primary/20 transition-all"
          >
            <div className="flex items-center justify-between">
              <span className="text-label-md font-label-md text-on-surface-variant">Menunggu Penerimaan</span>
              <span className="w-8 h-8 rounded-lg bg-tertiary-fixed/70 text-tertiary flex items-center justify-center">
                <span className="material-symbols-outlined text-[18px]">warehouse</span>
              </span>
            </div>
            <div>
              <p className="text-headline-md font-headline-md text-on-surface tabular-nums">
                {kpis.waiting_receipts}
              </p>
              <p className="text-body-sm font-body-sm text-on-surface-variant mt-1">
                Siap bongkar di gudang
              </p>
            </div>
          </div>
        </section>

        {/* 3) Three Colored Metric Cards (Sage, Coral, Periwinkle) */}
        <section className="grid grid-cols-1 sm:grid-cols-3 gap-gutter">
          <div
            onClick={() => navigate('/customs')}
            className="bg-tertiary-container text-on-tertiary-container rounded-xl p-5 flex flex-col justify-between gap-3 cursor-pointer hover:opacity-95 transition-opacity"
          >
            <div className="flex items-center justify-between">
              <span className="w-8 h-8 rounded-lg bg-on-tertiary-container/15 flex items-center justify-center">
                <span className="material-symbols-outlined text-[18px]">verified</span>
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-on-tertiary-container/15 text-label-sm font-label-sm">
                SPPB Terbit
              </span>
            </div>
            <div>
              <p className="text-label-md font-label-md text-on-tertiary-container/85">Customs Cleared</p>
              <p className="text-headline-md font-headline-md text-on-tertiary-container mt-0.5 tabular-nums">
                {kpis.customs_cleared}
              </p>
            </div>
          </div>

          <div
            onClick={() => navigate('/shipments?delayed=true')}
            className="bg-secondary-container text-on-primary rounded-xl p-5 flex flex-col justify-between gap-3 cursor-pointer hover:opacity-95 transition-opacity"
          >
            <div className="flex items-center justify-between">
              <span className="w-8 h-8 rounded-lg bg-on-primary/15 flex items-center justify-center">
                <span className="material-symbols-outlined text-[18px]">warning</span>
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-on-primary/15 text-label-sm font-label-sm">
                Perlu Tindakan
              </span>
            </div>
            <div>
              <p className="text-label-md font-label-md text-on-primary/85">Berisiko Terlambat</p>
              <p className="text-headline-md font-headline-md text-on-primary mt-0.5 tabular-nums">
                {kpis.at_risk_delayed}
              </p>
            </div>
          </div>

          <div
            onClick={() => navigate('/documents')}
            className="bg-primary-container text-on-primary-container rounded-xl p-5 flex flex-col justify-between gap-3 cursor-pointer hover:opacity-95 transition-opacity"
          >
            <div className="flex items-center justify-between">
              <span className="w-8 h-8 rounded-lg bg-on-primary-container/15 flex items-center justify-center">
                <span className="material-symbols-outlined text-[18px]">task_alt</span>
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-on-primary-container/15 text-label-sm font-label-sm tabular-nums">
                {kpis.doc_valid_pct}% Valid
              </span>
            </div>
            <div>
              <p className="text-label-md font-label-md text-on-primary-container/85">Dokumen Lengkap</p>
              <p className="text-headline-md font-headline-md text-on-primary-container mt-0.5 tabular-nums">
                {kpis.complete_docs}
              </p>
            </div>
          </div>
        </section>

        {/* 4) Status Shipment per Tahap */}
        <section className="bg-surface-container-lowest rounded-xl p-5 ambient-card">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-title-md font-title-md text-on-surface">Status Shipment per Tahap</h2>
            <span className="text-label-md font-label-md text-on-surface-variant tabular-nums">
              Total {hero.active_shipments} Aktif
            </span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
            <div
              onClick={() => navigate('/shipments?status=In%20Transit')}
              className="rounded-xl bg-surface-container-low p-3.5 flex flex-col gap-1 cursor-pointer hover:ring-1 hover:ring-primary/30"
            >
              <span className="text-label-sm font-label-sm text-primary">In Transit</span>
              <span className="text-headline-sm font-headline-sm text-on-surface tabular-nums">
                {stages.in_transit}
              </span>
              <span className="text-body-sm font-body-sm text-on-surface-variant">Laut &amp; Udara</span>
            </div>
            <div
              onClick={() => navigate('/shipments?status=Tiba%20di%20Tujuan')}
              className="rounded-xl bg-surface-container-low p-3.5 flex flex-col gap-1 cursor-pointer hover:ring-1 hover:ring-primary/30"
            >
              <span className="text-label-sm font-label-sm text-on-surface-variant">Arrived</span>
              <span className="text-headline-sm font-headline-sm text-on-surface tabular-nums">
                {stages.arrived}
              </span>
              <span className="text-body-sm font-body-sm text-on-surface-variant">Di Pelabuhan</span>
            </div>
            <div
              onClick={() => navigate('/customs')}
              className="rounded-xl bg-secondary-fixed/50 p-3.5 flex flex-col gap-1 cursor-pointer hover:ring-1 hover:ring-secondary/30"
            >
              <span className="text-label-sm font-label-sm text-secondary">Customs In Progress</span>
              <span className="text-headline-sm font-headline-sm text-on-surface tabular-nums">
                {stages.customs_in_progress}
              </span>
              <span className="text-body-sm font-body-sm text-on-surface-variant">Pemeriksaan</span>
            </div>
            <div
              onClick={() => navigate('/shipments')}
              className="rounded-xl bg-primary-fixed/50 p-3.5 flex flex-col gap-1 cursor-pointer hover:ring-1 hover:ring-primary/30"
            >
              <span className="text-label-sm font-label-sm text-primary">Out for Delivery</span>
              <span className="text-headline-sm font-headline-sm text-on-surface tabular-nums">
                {stages.out_for_delivery}
              </span>
              <span className="text-body-sm font-body-sm text-on-surface-variant">Armada Truk</span>
            </div>
            <div
              onClick={() => navigate('/warehouse')}
              className="rounded-xl bg-tertiary-fixed/60 p-3.5 flex flex-col gap-1 col-span-2 sm:col-span-1 cursor-pointer hover:ring-1 hover:ring-tertiary/30"
            >
              <span className="text-label-sm font-label-sm text-tertiary">Goods Received</span>
              <span className="text-headline-sm font-headline-sm text-on-surface tabular-nums">
                {stages.goods_received}
              </span>
              <span className="text-body-sm font-body-sm text-on-surface-variant">Gudang Tujuan</span>
            </div>
          </div>
        </section>

        {/* 5) Grafik Tren Performa Pengiriman & Lead Time */}
        <section className="bg-surface-container-lowest rounded-xl p-5 ambient-card">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
            <div>
              <h2 className="text-title-md font-title-md text-on-surface">
                Tren Performa &amp; Lead Time
              </h2>
              <p className="text-body-sm font-body-sm text-on-surface-variant">
                Perbandingan jadwal rencana vs aktual (Hari) — Moda: {activeMode}
              </p>
            </div>
            <div className="inline-flex items-center p-1 rounded-full bg-surface-container-low self-start sm:self-auto">
              {['Semua', 'Laut', 'Udara', 'Darat'].map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setActiveMode(mode)}
                  className={`px-3 py-1 rounded-full text-label-md font-label-md transition-all ${
                    activeMode === mode
                      ? 'bg-inverse-surface text-inverse-on-surface'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  {mode}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-4 mb-4 text-body-sm font-body-sm text-on-surface-variant">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-primary" />
              Rencana (Hari)
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-secondary-container" />
              Aktual (Hari)
            </span>
          </div>

          <div className="w-full h-[225px] relative" onMouseLeave={() => setHoveredIdx(null)}>
            {/* Floating Dark Glass Tooltip */}
            {hoveredIdx !== null && trendPoints[hoveredIdx] && (() => {
              const pt = trendPoints[hoveredIdx];
              const diff = Number((pt.actual - pt.planned).toFixed(1));
              const leftPct = (xPositions[hoveredIdx] / chartW) * 100;
              return (
                <div
                  className="dropdown-panel pointer-events-none absolute top-0 z-20 px-3.5 py-2.5 rounded-xl bg-inverse-surface text-inverse-on-surface floating-shadow text-body-sm min-w-[175px] border border-inverse-on-surface/10"
                  style={{
                    left: `${Math.min(72, Math.max(6, leftPct - 13))}%`,
                  }}
                >
                  <div className="flex items-center justify-between gap-3 mb-1.5 pb-1 border-b border-inverse-on-surface/15">
                    <span className="font-semibold text-inverse-on-surface">{pt.month} 2025 ({activeMode})</span>
                    <span
                      className={`px-1.5 py-0.5 rounded text-[10px] font-semibold ${
                        diff <= 0 ? 'bg-emerald-500/25 text-emerald-300' : 'bg-amber-500/25 text-amber-300'
                      }`}
                    >
                      {diff > 0 ? `+${diff}h` : `${diff}h`}
                    </span>
                  </div>
                  <div className="flex justify-between text-inverse-on-surface/80 tabular-nums">
                    <span className="inline-flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-primary" />Rencana</span>
                    <strong className="text-inverse-on-surface">{pt.planned} Hari</strong>
                  </div>
                  <div className="flex justify-between text-inverse-on-surface/80 tabular-nums mt-0.5">
                    <span className="inline-flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-secondary-container" />Aktual</span>
                    <strong className="text-inverse-on-surface">{pt.actual} Hari</strong>
                  </div>
                </div>
              );
            })()}

            <svg className="w-full h-full overflow-visible" viewBox={`0 0 ${chartW} ${chartH}`}>
              <defs>
                <linearGradient id="dashPlanArea" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="rgb(var(--c-primary))" stopOpacity="0.2" />
                  <stop offset="100%" stopColor="rgb(var(--c-primary))" stopOpacity="0.0" />
                </linearGradient>
                <linearGradient id="dashActArea" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="rgb(var(--c-secondary-container))" stopOpacity="0.22" />
                  <stop offset="100%" stopColor="rgb(var(--c-secondary-container))" stopOpacity="0.0" />
                </linearGradient>
                <linearGradient id="dashBarGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="rgb(var(--c-primary-fixed-dim))" stopOpacity="0.45" />
                  <stop offset="100%" stopColor="rgb(var(--c-surface-container-low))" stopOpacity="0.1" />
                </linearGradient>
              </defs>

              {/* Horizontal Gridlines & Y-Axis Ticks */}
              {yTicks.map((tk, i) => (
                <g key={i}>
                  <line
                    x1={padL}
                    x2={chartW - padR}
                    y1={tk.y}
                    y2={tk.y}
                    stroke="currentColor"
                    className={i === 0 ? 'text-outline-variant/60' : 'text-outline-variant/35'}
                    strokeDasharray={i === 0 ? undefined : '4 4'}
                  />
                  <text x={padL - 8} y={tk.y + 4} textAnchor="end" className="fill-on-surface-variant text-[11px] tabular-nums">
                    {tk.label}
                  </text>
                </g>
              ))}

              {/* Soft Background Volume Bars */}
              {trendPoints.map((pt, idx) => {
                const h = Math.round((pt.volume / 100) * (plotH * 0.55));
                const isHov = hoveredIdx === idx;
                return (
                  <rect
                    key={pt.month}
                    fill="url(#dashBarGrad)"
                    className={`transition-opacity duration-200 ${isHov ? 'opacity-100' : 'opacity-65'}`}
                    height={h}
                    rx="7"
                    width="28"
                    x={xPositions[idx] - 14}
                    y={baseY - h}
                  />
                );
              })}

              {/* Smooth Translucent Area Gradients */}
              <path d={plannedArea} fill="url(#dashPlanArea)" />
              <path d={actualArea} fill="url(#dashActArea)" />

              {/* Hover Vertical Crosshair */}
              {hoveredIdx !== null && (
                <line
                  className="text-primary/55"
                  stroke="currentColor"
                  strokeDasharray="3 3"
                  strokeWidth="1.5"
                  x1={xPositions[hoveredIdx]}
                  x2={xPositions[hoveredIdx]}
                  y1={padT}
                  y2={baseY}
                />
              )}

              {/* Smooth Cubic Bezier Curves */}
              <path className="text-primary" d={plannedPath} fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="2.75" />
              <path className="text-secondary-container" d={actualPath} fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="2.75" />

              {/* Data Nodes & Interactive Columns */}
              {trendPoints.map((pt, idx) => {
                const isHov = hoveredIdx === idx;
                const py = mapY(pt.planned);
                const ay = mapY(pt.actual);
                return (
                  <g
                    key={`pt-${pt.month}`}
                    className="cursor-pointer"
                    onMouseEnter={() => setHoveredIdx(idx)}
                  >
                    <rect x={xPositions[idx] - 45} y={padT} width="90" height={plotH + 25} fill="transparent" />
                    {isHov && (
                      <>
                        <circle cx={xPositions[idx]} cy={py} r="9" className="fill-primary/20" />
                        <circle cx={xPositions[idx]} cy={ay} r="10" className="fill-secondary-container/25" />
                      </>
                    )}
                    <circle
                      className="fill-primary stroke-surface-container-lowest transition-all duration-150"
                      cx={xPositions[idx]}
                      cy={py}
                      r={isHov ? '5.5' : '4'}
                      strokeWidth="2.2"
                    />
                    <circle
                      className="fill-secondary-container stroke-surface-container-lowest transition-all duration-150"
                      cx={xPositions[idx]}
                      cy={ay}
                      r={isHov ? '6' : '4.5'}
                      strokeWidth="2.2"
                    />
                    <text
                      className={`text-[12px] transition-colors ${isHov ? 'fill-primary font-semibold' : 'fill-on-surface-variant font-medium'}`}
                      textAnchor="middle"
                      x={xPositions[idx]}
                      y={baseY + 20}
                    >
                      {pt.month}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </section>
      </div>

      {/* 6) Right Panel (4 cols on xl) */}
      <aside className="xl:col-span-4 flex flex-col gap-gutter">
        {/* Peringatan & Notifikasi Terbaru */}
        <section className="bg-surface-container-lowest rounded-xl p-5 ambient-card flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <h2 className="text-title-md font-title-md text-on-surface">
              Peringatan &amp; Notifikasi Terbaru
            </h2>
            <span className="px-2 py-0.5 rounded-full bg-error-container text-on-error-container text-label-sm font-label-sm">
              {notifications.filter((n) => !n.is_read).length} Baru
            </span>
          </div>
          <div className="divide-y divide-outline-variant/20">
            {notifications.slice(0, 4).map((n) => (
              <div
                key={n.id}
                onClick={() => {
                  if (n.entity_type === 'SHIPMENT' && n.entity_id) navigate(`/shipments/${n.entity_id}`);
                  else if (n.entity_type === 'CUSTOMS') navigate('/customs');
                  else if (n.entity_type === 'RECEIPT') navigate('/warehouse');
                }}
                className="py-3 flex items-start gap-3 cursor-pointer hover:bg-surface-container-low/40 rounded-lg px-1 transition-colors"
              >
                <span
                  className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 mt-0.5 ${
                    n.severity === 'CRITICAL'
                      ? 'bg-error-container text-on-error-container'
                      : n.severity === 'HIGH'
                      ? 'bg-secondary-fixed text-on-secondary-fixed-variant'
                      : 'bg-primary-fixed text-on-primary-fixed-variant'
                  }`}
                >
                  <span className="material-symbols-outlined text-[18px]">
                    {n.category === 'DOCUMENT'
                      ? 'description'
                      : n.category === 'CUSTOMS'
                      ? 'gavel'
                      : n.category === 'RECEIPT'
                      ? 'warehouse'
                      : 'schedule'}
                  </span>
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-label-lg font-label-lg text-on-surface truncate">{n.title}</p>
                  <p className="text-body-sm font-body-sm text-on-surface-variant line-clamp-2">
                    {n.message}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Dark Accent Cards for High-Priority Shipments Approaching ETA */}
        {priority_shipments.map((s, idx) => (
          <section
            key={s.id}
            onClick={() => navigate(`/shipments/${s.id}`)}
            className="bg-inverse-surface text-inverse-on-surface rounded-xl p-5 flex flex-col gap-3 cursor-pointer hover:ring-2 hover:ring-primary transition-all"
          >
            <div className="flex items-center justify-between">
              <span
                className={`px-2.5 py-0.5 rounded-full text-label-sm font-label-sm ${
                  idx === 0
                    ? 'bg-secondary-container text-on-primary'
                    : 'bg-primary-container text-on-primary-container'
                }`}
              >
                Prioritas Tinggi
              </span>
              <span className="text-label-md font-label-md text-inverse-primary">
                ETA: {formatDateID(s.eta_current)}
              </span>
            </div>
            <div>
              <p className="text-title-md font-title-md text-inverse-on-surface">
                {s.shipment_number} • {s.cargo_summary || s.supplier_name}
              </p>
              <p className="text-body-sm font-body-sm text-inverse-on-surface/75 mt-0.5">
                {s.origin_port_name} → {s.destination_port_name}
              </p>
            </div>
            <div className="flex items-center justify-between pt-2 border-t border-inverse-on-surface/10 text-body-sm font-body-sm">
              <span className="text-inverse-on-surface/80">{s.container_number || s.bl_or_awb}</span>
              <span className={idx === 0 ? 'text-tertiary-fixed font-semibold' : 'text-secondary-fixed font-semibold'}>
                {s.priority_tag || s.status}
              </span>
            </div>
          </section>
        ))}
      </aside>
    </div>
  );
}
