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
    <div className="min-h-screen flex items-center justify-center bg-bg text-ink px-4">
      <div className="max-w-md w-full rounded-[28px] bg-surface border border-line p-8 text-center">
        <h2 className="text-xl font-extrabold text-ink mb-2">
          Something went wrong
        </h2>
        <p className="text-xs font-mono text-muted mb-6 break-words">
          {error?.message || "Unexpected client error"}
        </p>
        <button
          type="button"
          onClick={() => reset()}
          className="inline-flex items-center gap-2 rounded-full bg-saffron px-5 py-2.5 text-sm font-bold text-bg"
        >
          <RefreshCw className="h-4 w-4" />
          Reload
        </button>
      </div>
    </div>
  );
}
