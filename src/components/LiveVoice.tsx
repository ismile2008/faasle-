"use client";

import React, { useEffect, useState } from "react";
import { ChevronDown, HeadphoneOff, MicOff } from "lucide-react";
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
  const toggle = (cid: string) =>
    setExpanded((prev) => ({ ...prev, [cid]: !prev[cid] }));

  return (
    <section id="voice" className="scroll-mt-24 space-y-4">
      <div className="depth-item flex flex-wrap items-end justify-between gap-3 px-1">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-widest text-live">
            Live Voice
          </p>
          <h2 className="mt-1 text-2xl sm:text-3xl font-bold tracking-tight text-ink">
            Active Channels
          </h2>
        </div>

        <span className="rounded-full bg-surface border border-white/10 px-3 py-1 font-mono text-xs text-muted">
          <strong className="text-ink">{voice.length}</strong> VCs ·{" "}
          <strong className="text-live">{totalUsers}</strong> in voice
        </span>
      </div>

      {voice.length === 0 ? (
        <div className="depth-item oled-card rounded-[22px] p-7 text-center">
          <p className="text-sm text-muted">
            No active voice channels right now.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {voice.map((vc) => {
            const isOpen = expanded[vc.channelId] ?? vc.members.length <= 4;
            const visible = isOpen ? vc.members : vc.members.slice(0, 3);
            const hidden = vc.members.length - visible.length;
            const firstJoined = vc.members[0]?.joinedAt || "";

            return (
              <div
                key={vc.channelId}
                className="depth-item oled-card orbit-click rounded-[22px] p-5"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="h-10 w-10 shrink-0 rounded-xl bg-oled border border-white/10 flex items-center justify-center">
                      <div className="eq-bars">
                        <span />
                        <span />
                        <span />
                      </div>
                    </div>
                    <div className="min-w-0">
                      <h3 className="truncate font-semibold text-base text-ink">
                        <EmojiText text={vc.name} />
                      </h3>
                      <p className="font-mono text-[11px] text-muted">
                        {vc.members.length} connected
                        {firstJoined && (
                          <>
                            {" · "}
                            <span className="text-live tabular-nums">
                              {formatElapsed(firstJoined, nowMs)}
                            </span>
                          </>
                        )}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <span className="rounded-full bg-live/10 border border-live/30 px-2.5 py-0.5 font-mono text-[11px] text-live">
                      {vc.members.length}
                    </span>
                    <button
                      type="button"
                      onClick={() => toggle(vc.channelId)}
                      aria-expanded={isOpen}
                      aria-label={`Toggle members in ${vc.name}`}
                      className="orbit-click h-8 w-8 rounded-full bg-oled border border-white/10 flex items-center justify-center text-muted hover:text-ink"
                    >
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-200 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  {visible.map((m) => (
                    <div
                      key={m.id}
                      className="inline-flex items-center gap-2 rounded-full bg-oled border border-white/10 pl-1.5 pr-3 py-1"
                    >
                      <img
                        src={m.avatar}
                        alt={m.name}
                        className="h-5 w-5 rounded-full object-cover"
                      />
                      <span className="text-xs font-medium text-ink max-w-[115px] truncate">
                        {m.name}
                      </span>
                      <span className="font-mono text-[11px] text-live tabular-nums">
                        {formatElapsed(m.joinedAt, nowMs)}
                      </span>
                      {m.muted && (
                        <MicOff
                          className="h-3 w-3 text-accent shrink-0"
                          aria-label="Muted"
                        />
                      )}
                      {m.deafened && (
                        <HeadphoneOff
                          className="h-3 w-3 text-muted shrink-0"
                          aria-label="Deafened"
                        />
                      )}
                    </div>
                  ))}

                  {!isOpen && hidden > 0 && (
                    <button
                      type="button"
                      onClick={() => toggle(vc.channelId)}
                      className="orbit-click inline-flex items-center rounded-full bg-oled border border-white/10 px-3 py-1 font-mono text-[11px] text-muted hover:text-ink"
                    >
                      +{hidden} more
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
