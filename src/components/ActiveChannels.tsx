"use client";

import React from "react";
import { Hash } from "lucide-react";
import type { ActiveChannel } from "@/lib/types";
import { EmojiText } from "./EmojiText";

function formatRelativeTime(iso: string): string {
  if (!iso) return "No recent activity";
  const ts = Date.parse(iso);
  if (Number.isNaN(ts)) return iso;
  const diffSec = Math.max(0, Math.floor((Date.now() - ts) / 1000));
  if (diffSec < 60) return "Just now";
  if (diffSec < 3600) return `${Math.floor(diffSec / 60)}m ago`;
  if (diffSec < 86400) return `${Math.floor(diffSec / 3600)}h ago`;
  return `${Math.floor(diffSec / 86400)}d ago`;
}

export function ActiveChannels({ channels }: { channels: ActiveChannel[] }) {
  if (!channels || channels.length === 0) return null;

  return (
    <section aria-label="Active text channels" className="space-y-4">
      <div className="depth-item px-1">
        <p className="font-mono text-[11px] uppercase tracking-widest text-muted">
          Text Channels
        </p>
        <h2 className="mt-1 text-2xl sm:text-3xl font-bold tracking-tight text-ink">
          Active Rooms
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {channels.map((ch) => (
          <div
            key={ch.id}
            className="depth-item oled-card orbit-click rounded-2xl px-4 py-3.5 flex items-center justify-between gap-3"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="h-9 w-9 shrink-0 rounded-xl bg-oled border border-white/10 flex items-center justify-center text-muted">
                <Hash className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-ink">
                  <EmojiText text={ch.name} />
                </p>
                <p className="text-[11px] font-mono text-muted">
                  {formatRelativeTime(ch.lastMessageAt)}
                </p>
              </div>
            </div>

            {ch.activeNow ? (
              <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-live/10 border border-live/30 px-2.5 py-0.5 text-[10px] font-mono text-live">
                <span className="h-1.5 w-1.5 rounded-full bg-live" />
                Active
              </span>
            ) : (
              <span className="inline-flex shrink-0 items-center rounded-full bg-oled border border-white/10 px-2.5 py-0.5 text-[10px] font-mono text-muted">
                Quiet
              </span>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
