import React from 'react';

export function TablePageSkeleton() {
  return (
    <div className="space-y-6 animate-pulse">
      <div className="flex items-center justify-between">
        <div className="space-y-2">
          <div className="h-7 w-64 rounded-lg bg-surface-container-high" />
          <div className="h-4 w-96 max-w-full rounded-lg bg-surface-container-high/70" />
        </div>
        <div className="h-10 w-36 rounded-full bg-surface-container-high" />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="h-32 rounded-xl bg-surface-container-high/80" />
        ))}
      </div>
      <div className="h-16 rounded-xl bg-surface-container-high/60" />
      <div className="rounded-xl bg-surface-container-lowest ambient-card p-5 space-y-3">
        {[1, 2, 3, 4, 5].map((r) => (
          <div key={r} className="h-12 rounded-lg bg-surface-container-low" />
        ))}
      </div>
    </div>
  );
}

export function DetailPageSkeleton() {
  return (
    <div className="space-y-6 animate-pulse">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-2">
          <div className="h-4 w-44 rounded bg-surface-container-high/70" />
          <div className="h-8 w-72 rounded-lg bg-surface-container-high" />
        </div>
        <div className="flex gap-2">
          <div className="h-10 w-28 rounded-full bg-surface-container-high" />
          <div className="h-10 w-40 rounded-full bg-surface-container-high" />
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
        <div className="md:col-span-8 h-64 rounded-xl bg-surface-container-high/80" />
        <div className="md:col-span-4 h-64 rounded-xl bg-surface-container-high" />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 h-96 rounded-xl bg-surface-container-high/70" />
        <div className="lg:col-span-5 h-96 rounded-xl bg-surface-container-high/70" />
      </div>
    </div>
  );
}

export function ReportsSkeleton() {
  return (
    <div className="space-y-6 animate-pulse">
      <div className="flex justify-between items-center">
        <div className="space-y-2">
          <div className="h-7 w-72 rounded-lg bg-surface-container-high" />
          <div className="h-4 w-96 max-w-full rounded bg-surface-container-high/70" />
        </div>
        <div className="h-10 w-36 rounded-full bg-surface-container-high" />
      </div>
      <div className="h-14 rounded-xl bg-surface-container-high/60" />
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="h-36 rounded-xl bg-surface-container-high/80" />
        ))}
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-8 h-72 rounded-xl bg-surface-container-high/70" />
        <div className="lg:col-span-4 h-72 rounded-xl bg-surface-container-high/70" />
      </div>
    </div>
  );
}
