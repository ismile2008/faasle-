"use client";

import { AlertTriangle, RefreshCw } from "lucide-react";

export function PageSkeleton() {
  return (
    <div className="mx-auto max-w-6xl px-4 pt-28 pb-20 sm:px-6 space-y-12 animate-pulse">
      {/* Hero Skeleton */}
      <div className="rounded-[32px] rounded-tr-[56px] bg-surface border border-line p-8 sm:p-12">
        <div className="flex items-center gap-4 mb-6">
          <div className="h-16 w-16 rounded-2xl bg-raised" />
          <div className="space-y-2.5 flex-1">
            <div className="h-9 w-64 max-w-full rounded-xl bg-raised" />
            <div className="h-4 w-48 max-w-full rounded-lg bg-raised" />
          </div>
        </div>
        <div className="h-5 w-full max-w-xl rounded-lg bg-raised mb-8" />
        <div className="flex gap-3">
          <div className="h-12 w-36 rounded-2xl bg-raised" />
          <div className="h-12 w-40 rounded-2xl bg-raised" />
        </div>
      </div>

      {/* Bento Skeleton */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[0, 1, 2, 3].map((i) => (
          <div
            key={i}
            className="h-36 rounded-2xl rounded-bl-[32px] bg-surface border border-line p-6 flex flex-col justify-between"
          >
            <div className="h-4 w-28 rounded bg-raised" />
            <div className="h-10 w-24 rounded-lg bg-raised" />
          </div>
        ))}
      </div>

      {/* Team Skeleton */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="h-72 rounded-3xl bg-surface border border-line overflow-hidden"
          >
            <div className="h-24 bg-raised" />
            <div className="p-6 space-y-3">
              <div className="h-6 w-40 rounded bg-raised" />
              <div className="h-4 w-28 rounded bg-raised" />
              <div className="flex gap-2 pt-3">
                <div className="h-6 w-20 rounded-full bg-raised" />
                <div className="h-6 w-24 rounded-full bg-raised" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function EmptyApiState({
  title,
  message,
  onRetry,
}: {
  title: string;
  message: string;
  onRetry?: () => void;
}) {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="max-w-md w-full rounded-[28px] rounded-tr-[48px] bg-surface border border-line p-8 text-center">
        <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-raised border border-line text-saffron">
          <AlertTriangle className="h-7 w-7" />
        </div>
        <h1 className="text-2xl font-bold text-ink mb-2">{title}</h1>
        <p className="text-sm text-muted leading-relaxed mb-6">{message}</p>
        {onRetry && (
          <button
            type="button"
            onClick={onRetry}
            className="inline-flex items-center gap-2 rounded-2xl bg-saffron px-5 py-3 text-sm font-semibold text-bg transition-transform active:scale-95"
          >
            <RefreshCw className="h-4 w-4" />
            Retry connection
          </button>
        )}
      </div>
    </div>
  );
}
