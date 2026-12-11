"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, HeadphoneOff, MicOff, Volume2 } from "lucide-react";
import type { VoiceChannel } from "@/lib/types";
import { EmojiText } from "./EmojiText";

function formatElapsed(joinedAt: string, nowMs: number): string {
  const startMs = Date.parse(joinedAt);
  if (Number.isNaN(startMs)) return "00:00";
  const sec = Math.max(0, Math.floor((nowMs - startMs) / 1000));
  const d = Math.floor(sec / 86400);
  const h = Math.floor((sec % 86400) / 3600);
  const m = Math.floor((sec % 3600) / 60);
  const s = sec % 60;
  const pad = (n: number) => String(n).padStart(2, "0");
  if (d > 0) return `${d}d ${pad(h)}:${pad(m)}:${pad(s)}`;
  if (h > 0) return `${pad(h)}:${pad(m)}:${pad(s)}`;
  return `${pad(m)}:${pad(s)}`;
}

export function LiveVoice({ voice }: { voice: VoiceChannel[] }) {
  const [nowMs, setNowMs] = useState(() => Date.now());
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const id = setInterval(() => setNowMs(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  const totalUsers = voice.reduce((sum, vc) => sum + vc.members.length, 0);

  const toggle = (channelId: string) => {
    setExpanded((prev) => ({ ...prev, [channelId]: !prev[channelId] }));
  };

  return (
    <section id="live" className="py-12 scroll-mt-24">
      <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-mono text-mint mb-2">
            <span className="h-2 w-2 rounded-full bg-mint" />
            Live voice activity
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-ink">
            Active voice channels
          </h2>
        </div>

        <div className="inline-flex items-center gap-3 rounded-full bg-surface border border-line px-4 py-2 text-xs font-mono text-muted">
          <span>
            <strong className="text-saffron">{voice.length}</strong> active VCs
          </span>
          <span className="text-line">·</span>
          <span>
            <strong className="text-mint">{totalUsers}</strong> in voice
          </span>
        </div>
      </div>

      {voice.length === 0 ? (
        <div className="rounded-3xl bg-surface border border-line p-8 text-center">
          <p className="text-sm text-muted">
            No one is in a voice channel right now. Join one on Discord and it will appear here live.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {voice.map((vc, idx) => {
            const isOpen = expanded[vc.channelId] ?? vc.members.length <= 4;
            const visibleMembers = isOpen ? vc.members : vc.members.slice(0, 3);
            const hiddenCount = vc.members.length - visibleMembers.length;

            return (
              <motion.div
                key={vc.channelId}
                initial={{ opacity: 0, scale: 0.9, y: 50 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  type: "spring",
                  stiffness: 260,
                  damping: 20,
                  delay: idx * 0.09,
                }}
                className="rounded-2xl rounded-tr-[32px] bg-surface border border-line p-5"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="h-11 w-11 shrink-0 rounded-xl bg-raised border border-line flex items-center justify-center text-mint">
                      <Volume2 className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="truncate font-bold text-base text-ink">
                        <EmojiText text={vc.name} />
                      </h3>
                      <p className="text-xs text-muted">
                        {vc.members.length}{" "}
                        {vc.members.length === 1 ? "member connected" : "members connected"}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-raised border border-line px-2.5 py-1 text-xs font-mono text-mint">
                      <span className="h-1.5 w-1.5 rounded-full bg-mint" />
                      {vc.members.length}
                    </span>
                    <button
                      type="button"
                      onClick={() => toggle(vc.channelId)}
                      aria-expanded={isOpen}
                      aria-label={`Toggle members for ${vc.name}`}
                      className="h-9 w-9 rounded-xl bg-raised border border-line flex items-center justify-center text-muted hover:text-ink hover:border-saffron transition-colors"
                    >
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-200 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                  </div>
                </div>

                <AnimatePresence initial={false}>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {visibleMembers.map((m) => (
                      <motion.div
                        key={m.id}
                        layout
                        initial={{ opacity: 0, scale: 0.94 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.94 }}
                        className="inline-flex items-center gap-2 rounded-full bg-raised border border-line pl-1.5 pr-3 py-1"
                      >
                        <img
                          src={m.avatar}
                          alt={m.name}
                          className="h-6 w-6 rounded-full object-cover"
                        />
                        <span className="text-xs font-semibold text-ink max-w-[120px] truncate">
                          {m.name}
                        </span>
                        <span className="font-mono text-[11px] text-mint tabular-nums">
                          {formatElapsed(m.joinedAt, nowMs)}
                        </span>
                        {m.muted && (
                          <MicOff
                            className="h-3.5 w-3.5 text-rose shrink-0"
                            aria-label="Muted"
                          />
                        )}
                        {m.deafened && (
                          <HeadphoneOff
                            className="h-3.5 w-3.5 text-saffron shrink-0"
                            aria-label="Deafened"
                          />
                        )}
                      </motion.div>
                    ))}

                    {!isOpen && hiddenCount > 0 && (
                      <button
                        type="button"
                        onClick={() => toggle(vc.channelId)}
                        className="inline-flex items-center rounded-full bg-raised border border-line px-3 py-1 text-xs font-mono text-sky hover:border-sky transition-colors"
                      >
                        +{hiddenCount} more
                      </button>
                    )}
                  </div>
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      )}
    </section>
  );
}
