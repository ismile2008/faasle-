"use client";

import React from "react";
import { RefreshCw } from "lucide-react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-oled text-ink px-4">
      <div className="oled-card max-w-md w-full rounded-[24px] p-8 text-center">
        <h2 className="text-xl font-bold text-ink tracking-tight mb-2">
          Something went wrong
        </h2>
        <p className="text-xs font-mono text-muted mb-6 break-words">
          {error?.message || "Unexpected client error"}
        </p>
        <button
          type="button"
          onClick={() => reset()}
          className="orbit-click inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-oled transition hover:opacity-90"
        >
          <RefreshCw className="h-4 w-4" />
          Reload
        </button>
      </div>
    </div>
  );
}
