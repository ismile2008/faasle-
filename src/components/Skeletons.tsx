"use client";

import { AlertTriangle, RefreshCw } from "lucide-react";

export function PageSkeleton() {
  return (
    <div className="mx-auto max-w-4xl px-3.5 sm:px-6 pt-20 pb-16 space-y-10 animate-pulse">
      <div className="oled-card rounded-[28px] overflow-hidden">
        <div className="h-40 bg-raised" />
        <div className="p-6 space-y-4">
          <div className="h-8 w-52 rounded-lg bg-raised" />
          <div className="h-4 w-72 max-w-full rounded bg-raised" />
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-4">
            <div className="h-24 rounded-2xl bg-raised" />
            <div className="h-24 rounded-2xl bg-raised" />
            <div className="col-span-2 sm:col-span-1 h-24 rounded-2xl bg-raised" />
          </div>
        </div>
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
    <div className="min-h-screen flex items-center justify-center bg-oled px-4">
      <div className="oled-card max-w-md w-full rounded-[24px] p-8 text-center">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-raised border border-white/10 text-accent">
          <AlertTriangle className="h-6 w-6" />
        </div>
        <h1 className="text-xl font-bold text-ink mb-2">{title}</h1>
        <p className="text-sm text-muted leading-relaxed mb-6">{message}</p>
        {onRetry && (
          <button
            type="button"
            onClick={onRetry}
            className="orbit-click inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-oled"
          >
            <RefreshCw className="h-4 w-4" />
            Retry
          </button>
        )}
      </div>
    </div>
  );
}
