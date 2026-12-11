"use client";

import React from "react";
import { motion } from "framer-motion";
import { Hash } from "lucide-react";
import type { ActiveChannel } from "@/lib/types";
import { EmojiText } from "./EmojiText";

function formatRelativeTime(iso: string): string {
  if (!iso) return "No recent messages";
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
    <section aria-label="Active text channels" className="py-8">
      <div className="mb-5">
        <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-ink">
          Active text channels
        </h2>
        <p className="mt-1 text-sm text-muted">
          Busy rooms and latest message activity.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
        {channels.map((ch, idx) => (
          <motion.div
            key={ch.id}
            initial={{ opacity: 0, scale: 0.9, y: 40 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              type: "spring",
              stiffness: 260,
              damping: 20,
              delay: (idx % 6) * 0.09,
            }}
            className="flex items-center justify-between gap-3 rounded-2xl bg-surface border border-line px-4 py-3.5"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="h-9 w-9 shrink-0 rounded-xl bg-raised border border-line flex items-center justify-center text-sky">
                <Hash className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <p className="truncate text-sm font-bold text-ink">
                  <EmojiText text={ch.name} />
                </p>
                <p className="text-xs font-mono text-muted">
                  {formatRelativeTime(ch.lastMessageAt)}
                </p>
              </div>
            </div>

            {ch.activeNow ? (
              <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-mint/15 border border-mint/40 px-2.5 py-1 text-[11px] font-mono text-mint">
                <span className="h-1.5 w-1.5 rounded-full bg-mint" />
                Active
              </span>
            ) : (
              <span className="inline-flex shrink-0 items-center rounded-full bg-raised border border-line px-2.5 py-1 text-[11px] font-mono text-muted">
                Quiet
              </span>
            )}
          </motion.div>
        ))}
      </div>
    </section>
  );
}
