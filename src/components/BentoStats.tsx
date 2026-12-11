"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import type { SiteData, VoiceChannel } from "@/lib/types";
import { EmojiText } from "./EmojiText";

function CountUpNumber({ value }: { value: number }) {
  const [display, setDisplay] = useState(value);
  const animatedOnce = useRef(false);

  useEffect(() => {
    if (animatedOnce.current) {
      setDisplay(value);
      return;
    }
    animatedOnce.current = true;
    const duration = 1200;
    const start = performance.now();
    let raf = 0;

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(value * eased));
      if (progress < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setDisplay(value);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value]);

  return <span className="font-mono tabular-nums">{display.toLocaleString()}</span>;
}

function formatElapsed(joinedAt: string, nowMs: number): string {
  const startMs = Date.parse(joinedAt);
  if (Number.isNaN(startMs)) return "00:00";
  const sec = Math.max(0, Math.floor((nowMs - startMs) / 1000));
  const h = Math.floor(sec / 3600);
  const m = Math.floor((sec % 3600) / 60);
  if (h > 23) return `${Math.floor(h / 24)}d ${h % 24}h ${m}m`;
  return [h, m, sec % 60].map((n) => String(n).padStart(2, "0")).join(":");
}

export function BentoStats({
  site,
  voice,
}: {
  site: SiteData;
  voice: VoiceChannel[];
}) {
  const [nowMs, setNowMs] = useState(() => Date.now());

  useEffect(() => {
    const id = setInterval(() => setNowMs(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  const online = site.onlineMembers ?? 0;
  const total = site.totalMembers ?? 0;
  const boosts = site.boosts ?? 0;
  const tier = site.tier ?? 0;
  const channels = site.channelCount ?? 0;

  const onlinePct = total > 0 ? Math.round((online / total) * 100) : 0;
  const nextGoal = tier < 1 ? 2 : tier < 2 ? 7 : 14;
  const boostPct = Math.min(100, Math.round((boosts / nextGoal) * 100));

  const reveal = (idx: number) => ({
    initial: { opacity: 0, scale: 0.9, y: 50 },
    whileInView: { opacity: 1, scale: 1, y: 0 },
    viewport: { once: true, amount: 0.2 },
    transition: {
      type: "spring" as const,
      stiffness: 240,
      damping: 19,
      delay: idx * 0.09,
    },
  });

  return (
    <section aria-label="Server statistics" className="mt-5">
      <div className="grid grid-cols-6 gap-3.5">
        {/* Tile 1: Online now - Mint */}
        <motion.div
          {...reveal(0)}
          className="col-span-6 md:col-span-3 min-h-[185px] bg-mint text-bg p-6 rounded-[30px] rounded-bl-[80px] flex flex-col justify-between"
        >
          <p className="font-medium flex items-center gap-2 text-sm">
            <span className="inline-block h-2.5 w-2.5 rounded-full bg-bg animate-pulse" />
            Online now
          </p>
          <div>
            <div className="text-[clamp(46px,7vw,82px)] font-extrabold tracking-[-0.04em] leading-none">
              <CountUpNumber value={online} />
            </div>
            <p className="mt-2 text-sm font-medium">
              about {onlinePct}% of the server is active
            </p>
          </div>
        </motion.div>

        {/* Tile 2: Total members - Saffron */}
        <motion.div
          {...reveal(1)}
          className="col-span-6 md:col-span-3 min-h-[185px] bg-saffron text-bg p-6 rounded-[30px] rounded-tr-[80px] flex flex-col justify-between"
        >
          <p className="font-medium text-sm">Total members</p>
          <div>
            <div className="text-[clamp(46px,7vw,82px)] font-extrabold tracking-[-0.04em] leading-none">
              <CountUpNumber value={total} />
            </div>
            <p className="mt-2 text-sm font-medium">and growing every day</p>
          </div>
        </motion.div>

        {/* Tile 3: Boosts + Level + Channels - Rose */}
        <motion.div
          {...reveal(2)}
          className="col-span-6 md:col-span-2 min-h-[185px] bg-rose text-bg p-6 rounded-[30px] flex flex-col justify-between"
        >
          <p className="font-medium text-sm">Boosts</p>
          <div>
            <div className="text-[clamp(46px,7vw,78px)] font-extrabold tracking-[-0.04em] leading-none">
              <CountUpNumber value={boosts} />
            </div>
            <p className="mt-2 text-sm font-medium">
              Level {tier} · {channels} channels
            </p>
            <div className="mt-3.5 h-3 w-full rounded-full bg-bg/20 overflow-hidden">
              <div
                className="h-full rounded-full bg-bg transition-all duration-500"
                style={{ width: `${boostPct}%` }}
              />
            </div>
          </div>
        </motion.div>

        {/* Tile 4: Voice channels live summary - Surface */}
        <motion.div
          {...reveal(3)}
          className="col-span-6 md:col-span-4 min-h-[185px] bg-surface border border-line text-ink p-6 rounded-[30px]"
        >
          <p className="font-extrabold text-[22px] leading-tight">
            Voice channels live
          </p>
          {voice.length === 0 ? (
            <p className="mt-4 text-sm text-muted">
              No active voice channels right now.
            </p>
          ) : (
            <div className="mt-2.5 space-y-2.5">
              {voice.slice(0, 3).map((vc) => {
                const earliest = vc.members[0]?.joinedAt || "";
                return (
                  <div
                    key={vc.channelId}
                    className="flex items-center justify-between gap-2.5 rounded-[18px] bg-raised px-3.5 py-2.5 text-sm"
                  >
                    <span className="truncate">
                      <strong className="text-ink">
                        <EmojiText text={vc.name} />
                      </strong>{" "}
                      <span className="text-muted">
                        · {vc.members.map((m) => m.name).join(", ")}
                      </span>
                    </span>
                    <span className="font-mono font-bold text-mint tabular-nums shrink-0">
                      {earliest ? formatElapsed(earliest, nowMs) : "00:00"}
                    </span>
                  </div>
                );
              })}
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
