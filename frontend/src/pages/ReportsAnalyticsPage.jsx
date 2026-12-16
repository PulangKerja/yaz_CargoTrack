import React, { useState, useEffect, useCallback } from 'react';
import { apiFetch, downloadFile } from '../lib/api';
import { useToast } from '../context/ToastContext';
import { ReportsSkeleton } from '../components/Skeleton';
import { buildSmoothPath, buildSmoothAreaPath } from '../lib/chartUtils';

export default function ReportsAnalyticsPage() {
  const { showToast } = useToast();
  const [data, setData] = useState(null);
  const [filters, setFilters] = useState({
    periode: '30 Hari Terakhir',
    jenis: 'all',
    moda: 'all',
    port: 'all',
  });
  const [chartTab, setChartTab] = useState('Semua');
  const [hoveredBar, setHoveredBar] = useState(null);

  const loadAnalytics = useCallback(async () => {
    try {
      const params = new URLSearchParams();
      if (filters.jenis !== 'all') params.set('jenis', filters.jenis);
      if (filters.moda !== 'all') params.set('moda', filters.moda);
      if (filters.port !== 'all') params.set('port', filters.port);
      const res = await apiFetch(`/reporting/analytics?${params.toString()}`);
      setData(res.data);
    } catch (err) {
      showToast(err.message, 'error');
    }
  }, [filters, showToast]);

  useEffect(() => {
    loadAnalytics();
  }, [loadAnalytics]);

  if (!data) {
    return <ReportsSkeleton />;
  }

  const { kpis, delay_causes, monthly_bars, partners } = data;
  const exceptionMillion = (Number(kpis.exception_cost_idr || 0) / 1000000).toFixed(1).replace('.', ',');

  return (
    <div className="flex flex-col gap-6">
      {/* 1. Page Header */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="font-headline-md text-headline-md text-on-surface">Laporan &amp; Analitik Operasional</h1>
          <p className="font-body-md text-body-md text-on-surface-variant mt-1">
            Evaluasi ketepatan waktu pengiriman, lead time, durasi kepabeanan, dan biaya pengecualian.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => downloadFile('/reporting/export/csv', 'laporan-operasional-yaz-cargotrack.csv')}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-surface-container-lowest text-on-surface font-label-lg ambient-card hover:bg-surface-container-low active:scale-95 transition-all"
            type="button"
          >
            <span className="material-symbols-outlined text-[18px]">table_view</span>
            <span>Ekspor CSV</span>
          </button>
          <button
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary text-on-primary font-label-lg hover:bg-primary-container active:scale-95 transition-all"
            type="button"
          >
            <span className="material-symbols-outlined text-[18px]">download</span>
            <span>Cetak Laporan</span>
          </button>
        </div>
      </div>

      {/* 2. Bar Filter Periode & Dimensi */}
      <section className="bg-surface-container-lowest rounded-xl p-4 ambient-card flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-2 text-on-surface-variant mr-1">
          <span className="material-symbols-outlined text-[18px]">tune</span>
          <span className="font-label-md text-label-md">Filter:</span>
        </div>
        <select
          value={filters.periode}
          onChange={(e) => setFilters({ ...filters, periode: e.target.value })}
          className="pl-3.5 pr-9 py-2 rounded-lg bg-surface-container-low border-none font-label-md text-on-surface focus:ring-2 focus:ring-primary/30 cursor-pointer"
        >
          <option>30 Hari Terakhir</option>
          <option>Kuartal Ini</option>
          <option>6 Bulan Terakhir</option>
          <option>Tahun Berjalan (YTD)</option>
        </select>

        <select
          value={filters.jenis}
          onChange={(e) => setFilters({ ...filters, jenis: e.target.value })}
          className="pl-3.5 pr-9 py-2 rounded-lg bg-surface-container-low border-none font-label-md text-on-surface focus:ring-2 focus:ring-primary/30 cursor-pointer"
        >
          <option value="all">Semua (Impor &amp; Ekspor)</option>
          <option value="Impor">Impor</option>
          <option value="Ekspor">Ekspor</option>
        </select>

        <select
          value={filters.moda}
          onChange={(e) => setFilters({ ...filters, moda: e.target.value })}
          className="pl-3.5 pr-9 py-2 rounded-lg bg-surface-container-low border-none font-label-md text-on-surface focus:ring-2 focus:ring-primary/30 cursor-pointer"
        >
          <option value="all">Semua Moda</option>
          <option value="Laut">Angkutan Laut (Sea)</option>
          <option value="Udara">Angkutan Udara (Air)</option>
          <option value="Darat">Angkutan Darat (Land)</option>
        </select>

        <select
          value={filters.port}
          onChange={(e) => setFilters({ ...filters, port: e.target.value })}
          className="pl-3.5 pr-9 py-2 rounded-lg bg-surface-container-low border-none font-label-md text-on-surface focus:ring-2 focus:ring-primary/30 cursor-pointer"
        >
          <option value="all">Semua Negara / Pelabuhan</option>
          <option value="Tanjung Priok">Tanjung Priok (IDTPP)</option>
          <option value="Shanghai">Shanghai (CNSHA)</option>
          <option value="Singapura">Singapore (SGSIN)</option>
          <option value="Yokohama">Yokohama (JPYOK)</option>
        </select>
      </section>

      {/* 3. 4 Kartu KPI Ringkasan */}
      <section className="grid grid-cols-12 gap-4">
        <div className="col-span-12 md:col-span-6 xl:col-span-3 rounded-xl p-5 bg-primary-container text-on-primary-container flex flex-col justify-between">
          <div className="flex items-center justify-between mb-3">
            <span className="font-label-md text-on-primary-container/85">Ketepatan Waktu (On-Time Rate)</span>
            <span className="w-9 h-9 rounded-lg bg-on-primary-container/15 flex items-center justify-center">
              <span className="material-symbols-outlined text-[20px]">verified</span>
            </span>
          </div>
          <div>
            <div className="font-headline-lg text-headline-lg tabular-nums">
              {String(kpis.on_time_rate).replace('.', ',')}%
            </div>
            <div className="inline-flex items-center gap-1 mt-2 px-2.5 py-0.5 rounded-full bg-on-primary-container/15 font-label-sm">
              <span className="material-symbols-outlined text-[14px]">trending_up</span>
              <span>{kpis.total_shipments_filtered} shipment dievaluasi</span>
            </div>
          </div>
        </div>

        <div className="col-span-12 md:col-span-6 xl:col-span-3 rounded-xl p-5 bg-surface-container-lowest text-on-surface ambient-card flex flex-col justify-between">
          <div className="flex items-center justify-between mb-3">
            <span className="font-label-md text-on-surface-variant">Rata-rata Lead Time</span>
            <span className="w-9 h-9 rounded-lg bg-surface-container-low text-primary flex items-center justify-center">
              <span className="material-symbols-outlined text-[20px]">schedule</span>
            </span>
          </div>
          <div>
            <div className="font-headline-lg text-headline-lg tabular-nums">
              {String(kpis.avg_lead_time).replace('.', ',')} Hari
            </div>
            <div className="mt-2 font-body-sm text-on-surface-variant">
              Laut: <span className="font-semibold text-on-surface">{kpis.avg_lead_sea}h</span> • Udara:{' '}
              <span className="font-semibold text-on-surface">{kpis.avg_lead_air}h</span>
            </div>
          </div>
        </div>

        <div className="col-span-12 md:col-span-6 xl:col-span-3 rounded-xl p-5 bg-tertiary-container text-on-tertiary-container flex flex-col justify-between">
          <div className="flex items-center justify-between mb-3">
            <span className="font-label-md text-on-tertiary-container/85">Rata-rata Durasi Clearance</span>
            <span className="w-9 h-9 rounded-lg bg-on-tertiary-container/15 flex items-center justify-center">
              <span className="material-symbols-outlined text-[20px]">gavel</span>
            </span>
          </div>
          <div>
            <div className="font-headline-lg text-headline-lg tabular-nums">
              {String(kpis.avg_clearance_days).replace('.', ',')} Hari
            </div>
            <div className="inline-flex items-center gap-1 mt-2 px-2.5 py-0.5 rounded-full bg-on-tertiary-container/15 font-label-sm">
              <span className="material-symbols-outlined text-[14px]">check_circle</span>
              <span>Target: 2,0 Hari</span>
            </div>
          </div>
        </div>

        <div className="col-span-12 md:col-span-6 xl:col-span-3 rounded-xl p-5 bg-inverse-surface text-inverse-on-surface flex flex-col justify-between">
          <div className="flex items-center justify-between mb-3">
            <span className="font-label-md text-inverse-on-surface/80">Biaya Pengecualian (Demurrage)</span>
            <span className="w-9 h-9 rounded-lg bg-secondary-container/25 text-secondary-fixed flex items-center justify-center">
              <span className="material-symbols-outlined text-[20px]">savings</span>
            </span>
          </div>
          <div>
            <div className="font-headline-lg text-headline-lg tabular-nums">Rp {exceptionMillion} Jt</div>
            <div className="inline-flex items-center gap-1 mt-2 px-2.5 py-0.5 rounded-full bg-tertiary-fixed/20 text-tertiary-fixed font-label-sm">
              <span className="material-symbols-outlined text-[14px]">trending_down</span>
              <span>Demurrage, Detention &amp; Storage</span>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Grafik & Analitik (2 Kolom) */}
      <section className="grid grid-cols-12 gap-4">
        <div className="col-span-12 lg:col-span-8 bg-surface-container-lowest rounded-xl p-6 ambient-card">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
            <div>
              <h2 className="font-headline-sm text-headline-sm text-on-surface">
                Tren Lead Time &amp; Ketepatan Waktu
              </h2>
              <p className="font-body-sm text-on-surface-variant mt-0.5">
                Perbandingan Rencana vs Aktual (Jan–Jun) — {chartTab}
              </p>
            </div>
            <div className="inline-flex items-center p-1 rounded-full bg-surface-container-low">
              {['Semua', 'Laut', 'Udara', 'Darat'].map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setChartTab(tab)}
                  className={`px-3.5 py-1.5 rounded-full font-label-md transition-all ${
                    chartTab === tab
                      ? 'bg-surface-container-lowest text-primary shadow-sm'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          {/* Legend */}
          <div className="flex flex-wrap items-center gap-5 mb-4">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-sm bg-primary-fixed-dim" />
              <span className="font-label-md text-on-surface-variant">Rencana (Hari)</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-sm bg-primary" />
              <span className="font-label-md text-on-surface-variant">Aktual (Hari)</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center">
                <span className="w-4 h-0.5 bg-emerald-500 rounded-full" />
                <span className="w-2 h-2 rounded-full bg-emerald-500 -ml-2.5 ring-2 ring-surface-container-lowest" />
              </span>
              <span className="font-label-md text-on-surface-variant">On-Time Rate (%)</span>
            </div>
          </div>

          {/* Dual-Axis SVG Combo Chart: Grouped Gradient Bars + Smooth On-Time Spline */}
          {(() => {
            const modeMeta = {
              Semua: { factor: 1, maxDays: 26, onTimes: [86, 88, 92, 94, 91, 95] },
              Laut: { factor: 1.15, maxDays: 30, onTimes: [84, 86, 90, 93, 89, 94] },
              Udara: { factor: 0.28, maxDays: 8, onTimes: [93, 95, 96, 97, 95, 98] },
              Darat: { factor: 0.18, maxDays: 6, onTimes: [90, 92, 91, 94, 93, 96] },
            }[chartTab] || { factor: 1, maxDays: 26, onTimes: [86, 88, 92, 94, 91, 95] };

            const W = 680;
            const H = 265;
            const padL = 42;
            const padR = 46;
            const padT = 24;
            const padB = 34;
            const plotW = W - padL - padR;
            const plotH = H - padT - padB;
            const baseY = padT + plotH;

            const chartData = monthly_bars.map((b, i) => {
              const planned = Number((b.planned * modeMeta.factor).toFixed(1));
              const actual = Number((b.actual * modeMeta.factor).toFixed(1));
              const onTime = modeMeta.onTimes[i] ?? 92;
              const cx = padL + (plotW / monthly_bars.length) * (i + 0.5);
              return { month: b.month, planned, actual, onTime, cx };
            });

            const yDays = (v) => baseY - (Math.min(v, modeMeta.maxDays) / modeMeta.maxDays) * plotH;
            const yPct = (pct) => {
              const minP = 75;
              const maxP = 100;
              return baseY - ((Math.max(minP, Math.min(maxP, pct)) - minP) / (maxP - minP)) * plotH;
            };

            const splinePts = chartData.map((d) => ({ x: d.cx, y: yPct(d.onTime) }));
            const splinePath = buildSmoothPath(splinePts, 0.22);
            const splineArea = buildSmoothAreaPath(splinePts, baseY, 0.22);
            const yTicks = [0, 0.33, 0.66, 1].map((t) => ({
              y: baseY - t * plotH,
              dayLabel: `${Math.round(t * modeMeta.maxDays)}h`,
              pctLabel: `${Math.round(75 + t * 25)}%`,
            }));

            return (
              <div className="relative w-full" onMouseLeave={() => setHoveredBar(null)}>
                {/* Floating Dark Glass Tooltip */}
                {hoveredBar !== null && chartData[hoveredBar] && (() => {
                  const d = chartData[hoveredBar];
                  const diff = Number((d.actual - d.planned).toFixed(1));
                  const leftPct = (d.cx / W) * 100;
                  return (
                    <div
                      className="dropdown-panel pointer-events-none absolute top-1 z-30 px-3.5 py-2.5 rounded-xl bg-inverse-surface text-inverse-on-surface floating-shadow text-body-sm min-w-[185px] border border-inverse-on-surface/10"
                      style={{ left: `${Math.min(72, Math.max(4, leftPct - 14))}%` }}
                    >
                      <div className="flex items-center justify-between gap-2 pb-1.5 mb-1.5 border-b border-inverse-on-surface/15">
                        <span className="font-semibold text-inverse-on-surface">{d.month} 2025 • {chartTab}</span>
                        <span
                          className={`px-1.5 py-0.5 rounded text-[10px] font-semibold ${
                            diff <= 0 ? 'bg-emerald-500/25 text-emerald-300' : 'bg-amber-500/25 text-amber-300'
                          }`}
                        >
                          {diff > 0 ? `+${diff}h` : `${diff}h`}
                        </span>
                      </div>
                      <div className="space-y-1 tabular-nums text-[12px]">
                        <div className="flex justify-between text-inverse-on-surface/80">
                          <span className="inline-flex items-center gap-1.5"><span className="w-2 h-2 rounded-sm bg-primary-fixed-dim" />Rencana</span>
                          <strong className="text-inverse-on-surface">{d.planned} Hari</strong>
                        </div>
                        <div className="flex justify-between text-inverse-on-surface/80">
                          <span className="inline-flex items-center gap-1.5"><span className="w-2 h-2 rounded-sm bg-primary" />Aktual</span>
                          <strong className="text-inverse-on-surface">{d.actual} Hari</strong>
                        </div>
                        <div className="flex justify-between text-inverse-on-surface/80 pt-1 border-t border-inverse-on-surface/10">
                          <span className="inline-flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-emerald-400" />On-Time</span>
                          <strong className="text-emerald-300">{d.onTime}%</strong>
                        </div>
                      </div>
                    </div>
                  );
                })()}

                <svg className="w-full h-[265px] overflow-visible" viewBox={`0 0 ${W} ${H}`}>
                  <defs>
                    <linearGradient id="repPlanGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="rgb(var(--c-primary-fixed-dim))" stopOpacity="0.95" />
                      <stop offset="100%" stopColor="rgb(var(--c-primary-fixed))" stopOpacity="0.55" />
                    </linearGradient>
                    <linearGradient id="repActGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="rgb(var(--c-primary))" stopOpacity="1" />
                      <stop offset="100%" stopColor="rgb(var(--c-primary-container))" stopOpacity="0.72" />
                    </linearGradient>
                    <linearGradient id="repActDelayGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#f97316" stopOpacity="0.95" />
                      <stop offset="100%" stopColor="#fd8b75" stopOpacity="0.7" />
                    </linearGradient>
                    <linearGradient id="repOnTimeArea" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#10b981" stopOpacity="0.18" />
                      <stop offset="100%" stopColor="#10b981" stopOpacity="0.0" />
                    </linearGradient>
                  </defs>

                  {/* Horizontal Gridlines + Dual Y-Axis Labels */}
                  {yTicks.map((tk, i) => (
                    <g key={i}>
                      <line
                        x1={padL}
                        x2={W - padR}
                        y1={tk.y}
                        y2={tk.y}
                        stroke="currentColor"
                        className={i === 0 ? 'text-outline-variant/60' : 'text-outline-variant/35'}
                        strokeDasharray={i === 0 ? undefined : '4 4'}
                      />
                      <text x={padL - 8} y={tk.y + 4} textAnchor="end" className="fill-on-surface-variant text-[11px] tabular-nums">
                        {tk.dayLabel}
                      </text>
                      <text x={W - padR + 8} y={tk.y + 4} textAnchor="start" className="fill-emerald-600 dark:fill-emerald-400 text-[11px] tabular-nums">
                        {tk.pctLabel}
                      </text>
                    </g>
                  ))}

                  {/* Subtle Emerald Area Under On-Time Curve */}
                  <path d={splineArea} fill="url(#repOnTimeArea)" />

                  {/* Grouped Bars per Month */}
                  {chartData.map((d, idx) => {
                    const isHov = hoveredBar === idx;
                    const pY = yDays(d.planned);
                    const aY = yDays(d.actual);
                    const pH = Math.max(4, baseY - pY);
                    const aH = Math.max(4, baseY - aY);
                    const barW = 22;
                    const gap = 6;
                    const isOver = d.actual > d.planned;
                    return (
                      <g key={d.month} className="cursor-pointer" onMouseEnter={() => setHoveredBar(idx)}>
                        {/* Hover column backdrop */}
                        <rect
                          x={d.cx - 42}
                          y={padT - 4}
                          width="84"
                          height={plotH + 8}
                          rx="12"
                          className={`transition-opacity duration-200 fill-surface-container-low ${isHov ? 'opacity-90' : 'opacity-0'}`}
                        />
                        {/* Planned Bar */}
                        <rect
                          x={d.cx - barW - gap / 2}
                          y={pY}
                          width={barW}
                          height={pH}
                          rx="7"
                          fill="url(#repPlanGrad)"
                          className="transition-all duration-300"
                        />
                        {/* Actual Bar */}
                        <rect
                          x={d.cx + gap / 2}
                          y={aY}
                          width={barW}
                          height={aH}
                          rx="7"
                          fill={isHov && isOver ? 'url(#repActDelayGrad)' : 'url(#repActGrad)'}
                          className="transition-all duration-300"
                        />
                        {/* Clean value captions above bars */}
                        <text
                          x={d.cx - barW / 2 - gap / 2}
                          y={pY - 6}
                          textAnchor="middle"
                          className={`text-[10px] tabular-nums transition-opacity duration-200 ${
                            isHov ? 'fill-on-surface font-semibold opacity-100' : 'fill-on-surface-variant/80 opacity-85'
                          }`}
                        >
                          {d.planned}
                        </text>
                        <text
                          x={d.cx + barW / 2 + gap / 2}
                          y={aY - 6}
                          textAnchor="middle"
                          className={`text-[10px] tabular-nums transition-opacity duration-200 ${
                            isHov ? 'fill-primary font-bold opacity-100' : 'fill-on-surface font-medium opacity-90'
                          }`}
                        >
                          {d.actual}
                        </text>
                        {/* X-axis Month Label */}
                        <text
                          x={d.cx}
                          y={baseY + 22}
                          textAnchor="middle"
                          className={`text-[12px] transition-colors ${
                            isHov ? 'fill-primary font-semibold' : 'fill-on-surface-variant font-medium'
                          }`}
                        >
                          {d.month}
                        </text>
                      </g>
                    );
                  })}

                  {/* Smooth Emerald On-Time Rate Spline */}
                  <path
                    d={splinePath}
                    fill="none"
                    stroke="#10b981"
                    strokeWidth="2.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="pointer-events-none"
                  />

                  {/* Emerald Data Points */}
                  {chartData.map((d, idx) => {
                    const isHov = hoveredBar === idx;
                    const cy = yPct(d.onTime);
                    return (
                      <g key={`dot-${d.month}`} className="pointer-events-none">
                        {isHov && <circle cx={d.cx} cy={cy} r="9" fill="#10b981" fillOpacity="0.22" />}
                        <circle
                          cx={d.cx}
                          cy={cy}
                          r={isHov ? '5.5' : '4'}
                          fill="#10b981"
                          stroke="rgb(var(--c-surface-container-lowest))"
                          strokeWidth="2.5"
                        />
                      </g>
                    );
                  })}
                </svg>
              </div>
            );
          })()}
        </div>

        {/* Right 4 cols: Penyebab Keterlambatan */}
        <div className="col-span-12 lg:col-span-4 bg-surface-container-lowest rounded-xl p-6 ambient-card flex flex-col justify-between">
          <div>
            <h2 className="font-headline-sm text-headline-sm text-on-surface">
              Penyebab Keterlambatan &amp; Exception
            </h2>
            <p className="font-body-sm text-on-surface-variant mt-0.5">
              Distribusi kendala operasional periode berjalan
            </p>
            <div className="mt-6 space-y-5">
              {delay_causes.map((c) => (
                <div key={c.label}>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="font-label-md text-on-surface">{c.label}</span>
                    <span className="font-label-md text-on-surface font-semibold tabular-nums">
                      {c.pct}% <span className="text-on-surface-variant font-normal">({c.count})</span>
                    </span>
                  </div>
                  <div className="w-full h-2.5 rounded-full bg-surface-container-low overflow-hidden">
                    <div className={`h-full rounded-full ${c.color}`} style={{ width: `${c.pct}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-6 pt-4 border-t border-outline-variant/30 flex items-center justify-between">
            <span className="font-body-sm text-on-surface-variant">Fokus utama: Jalur Merah &amp; Pelabuhan</span>
          </div>
        </div>
      </section>

      {/* 5. Tabel Evaluasi Performa Pemasok & Freight Forwarder */}
      <section className="bg-surface-container-lowest rounded-xl p-6 ambient-card">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
          <div>
            <h2 className="font-headline-sm text-headline-sm text-on-surface">
              Evaluasi Performa Pemasok &amp; Freight Forwarder
            </h2>
            <p className="font-body-sm text-on-surface-variant mt-0.5">
              Penilaian mitra logistik berdasarkan ketepatan waktu dan kelengkapan dokumen
            </p>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-outline-variant/40 text-on-surface-variant">
                <th className="py-3 pr-4 font-label-md">Nama Mitra &amp; Peran</th>
                <th className="py-3 px-4 font-label-md">Total Shipment</th>
                <th className="py-3 px-4 font-label-md">On-Time Rate</th>
                <th className="py-3 px-4 font-label-md">Rata-rata Lead Time</th>
                <th className="py-3 px-4 font-label-md">Kelengkapan Dokumen</th>
                <th className="py-3 pl-4 font-label-md text-right">Status Kinerja</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant/25">
              {partners.map((p) => (
                <tr key={p.name} className="hover:bg-surface-container-low/50 transition-colors">
                  <td className="py-4 pr-4">
                    <div className="font-label-lg text-on-surface font-semibold">{p.name}</div>
                    <div className="font-body-sm text-on-surface-variant">{p.role}</div>
                  </td>
                  <td className="py-4 px-4 font-body-md text-on-surface tabular-nums">{p.shipments}</td>
                  <td
                    className={`py-4 px-4 font-label-lg font-semibold tabular-nums ${
                      p.on_time_rate >= 94 ? 'text-tertiary' : p.on_time_rate >= 85 ? 'text-primary' : 'text-secondary'
                    }`}
                  >
                    {String(p.on_time_rate).replace('.', ',')}%
                  </td>
                  <td className="py-4 px-4 font-body-md text-on-surface">{p.avg_lead_time}</td>
                  <td className="py-4 px-4 font-body-md text-on-surface tabular-nums">{p.doc_completeness}</td>
                  <td className="py-4 pl-4 text-right">
                    <span
                      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-label-sm font-medium ${
                        p.rating === 'Sangat Baik'
                          ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-300'
                          : p.rating === 'Baik'
                          ? 'bg-primary-fixed text-on-primary-fixed-variant'
                          : 'bg-amber-100 text-amber-800 dark:bg-amber-500/20 dark:text-amber-300'
                      }`}
                    >
                      <span
                        className={
                          p.rating === 'Sangat Baik'
                            ? 'status-dot status-dot-sm dot-emerald'
                            : p.rating === 'Baik'
                            ? 'status-dot status-dot-sm dot-primary'
                            : 'status-dot status-dot-sm dot-amber'
                        }
                      />
                      {p.rating}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
