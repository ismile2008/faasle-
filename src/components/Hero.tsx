"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowUpRight, Check, Copy } from "lucide-react";
import type { SiteData } from "@/lib/types";
import { EmojiText } from "./EmojiText";

function CountUp({ value }: { value: number }) {
  const [display, setDisplay] = useState(value);
  const ran = useRef(false);

  useEffect(() => {
    if (ran.current) {
      setDisplay(value);
      return;
    }
    ran.current = true;
    const start = performance.now();
    const duration = 700;
    let raf = 0;

    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      setDisplay(Math.round(value * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
      else setDisplay(value);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value]);

  return <span className="font-mono tabular-nums">{display.toLocaleString()}</span>;
}

export function Hero({ site }: { site: SiteData }) {
  const [copied, setCopied] = useState(false);

  const online = site.onlineMembers ?? 0;
  const total = site.totalMembers ?? 0;
  const boosts = site.boosts ?? 0;
  const tier = site.tier ?? 0;
  const channels = site.channelCount ?? 0;
  const onlinePct = total > 0 ? Math.round((online / total) * 100) : 0;
  const nextGoal = tier < 1 ? 2 : tier < 2 ? 7 : 14;
  const boostPct = Math.min(100, Math.round((boosts / nextGoal) * 100));

  const invite = site.inviteUrl || "";
  const shortInvite = invite.replace(/^https?:\/\//i, "");

  const handleCopy = async () => {
    if (!invite) return;
    try {
      await navigator.clipboard.writeText(invite);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore
    }
  };

  return (
    <section id="top" className="depth-item oled-card rounded-[28px] overflow-hidden">
      {/* Banner */}
      <div className="relative h-36 sm:h-52 w-full bg-[#070709] border-b border-white/5 overflow-hidden">
        {site.banner ? (
          <img
            src={site.banner}
            alt={`${site.name || "Server"} banner`}
            className="h-full w-full object-cover"
          />
        ) : (
          <div
            className="absolute inset-0 opacity-35"
            style={{
              backgroundImage:
                "radial-gradient(rgba(255,255,255,0.16) 1px, transparent 1px)",
              backgroundSize: "20px 20px",
            }}
          />
        )}
        <div
          className="absolute inset-x-0 bottom-0 h-24 pointer-events-none"
          style={{ background: "linear-gradient(to top, #0b0b0e, transparent)" }}
        />
      </div>

      <div className="px-5 sm:px-8 pb-7">
        {/* Icon + Online Pill */}
        <div className="-mt-11 mb-4 flex items-end justify-between gap-3">
          <div className="relative shrink-0">
            {site.icon ? (
              <img
                src={site.icon}
                alt={site.name || "Server icon"}
                className="h-[76px] w-[76px] rounded-[22px] object-cover border-4 border-surface bg-raised shadow-2xl"
              />
            ) : (
              <div className="h-[76px] w-[76px] rounded-[22px] border-4 border-surface bg-raised flex items-center justify-center text-2xl font-bold text-ink shadow-2xl">
                {(site.name || "S").slice(0, 1).toUpperCase()}
              </div>
            )}
            <span className="absolute -bottom-0.5 -right-0.5 h-4 w-4 rounded-full border-[3px] border-surface bg-live" />
          </div>

          <div className="inline-flex items-center gap-2 rounded-full bg-raised border border-white/10 px-3 py-1 font-mono text-[11px] text-live">
            <span className="h-1.5 w-1.5 rounded-full bg-live" />
            {online.toLocaleString()} online
          </div>
        </div>

        {/* Server Title */}
        <h1 className="text-2xl sm:text-4xl font-bold tracking-[-0.03em] text-ink leading-[1.12] break-words">
          <EmojiText text={site.name || "Discord Server"} />
        </h1>

        {(site.tagline || site.description) && (
          <p className="mt-2.5 text-sm sm:text-base text-muted leading-relaxed max-w-2xl">
            <EmojiText text={site.tagline || site.description || ""} />
          </p>
        )}

        {/* Action Buttons */}
        <div className="mt-6 flex flex-wrap items-center gap-2.5">
          {invite ? (
            <a
              href={invite}
              target="_blank"
              rel="noopener noreferrer"
              className="orbit-click inline-flex items-center gap-1.5 rounded-full bg-ink px-6 py-3 text-sm font-semibold text-oled hover:bg-white/90"
            >
              Join Server
              <ArrowUpRight className="h-4 w-4" />
            </a>
          ) : (
            <a
              href="#join"
              className="orbit-click inline-flex items-center gap-1.5 rounded-full bg-ink px-6 py-3 text-sm font-semibold text-oled hover:bg-white/90"
            >
              Join Server
            </a>
          )}

          {invite && (
            <button
              type="button"
              onClick={handleCopy}
              className="orbit-click inline-flex items-center gap-2 rounded-full bg-raised border border-white/10 px-5 py-3 text-xs sm:text-sm font-mono text-ink hover:border-white/25 max-w-full"
            >
              <span className="truncate max-w-[190px] sm:max-w-[260px]">
                {shortInvite}
              </span>
              {copied ? (
                <Check className="h-3.5 w-3.5 text-live shrink-0" />
              ) : (
                <Copy className="h-3.5 w-3.5 text-muted shrink-0" />
              )}
            </button>
          )}

          <a
            href="#team"
            className="orbit-click inline-flex items-center gap-1.5 rounded-full bg-transparent border border-white/10 px-4 py-3 text-xs sm:text-sm font-medium text-muted hover:text-ink hover:border-white/25"
          >
            Team
            <ArrowDown className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Hairline OLED Telemetry Grid */}
        <div className="mt-7 grid grid-cols-2 sm:grid-cols-3 gap-2.5">
          <div className="orbit-click rounded-2xl bg-oled border border-white/10 p-4">
            <div className="flex items-center justify-between text-[11px] font-mono text-muted">
              <span>ONLINE</span>
              <span className="h-2 w-2 rounded-full bg-live" />
            </div>
            <p className="mt-2 text-2xl sm:text-3xl font-semibold tracking-tight text-ink">
              <CountUp value={online} />
            </p>
            <p className="mt-0.5 text-[11px] text-muted">{onlinePct}% active now</p>
          </div>

          <div className="orbit-click rounded-2xl bg-oled border border-white/10 p-4">
            <div className="flex items-center justify-between text-[11px] font-mono text-muted">
              <span>MEMBERS</span>
              <span className="text-white/30">TOTAL</span>
            </div>
            <p className="mt-2 text-2xl sm:text-3xl font-semibold tracking-tight text-ink">
              <CountUp value={total} />
            </p>
            <p className="mt-0.5 text-[11px] text-muted">Server roster</p>
          </div>

          <div className="orbit-click col-span-2 sm:col-span-1 rounded-2xl bg-oled border border-white/10 p-4 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono text-muted">
              <span>BOOSTS</span>
              <span className="text-accent font-semibold">LVL {tier}</span>
            </div>
            <div className="mt-2">
              <div className="flex items-baseline gap-2">
                <span className="text-2xl sm:text-3xl font-semibold tracking-tight text-ink">
                  <CountUp value={boosts} />
                </span>
                <span className="text-xs text-muted">· {channels} ch</span>
              </div>
              <div className="mt-2 h-1 w-full rounded-full bg-raised overflow-hidden">
                <div
                  className="h-full rounded-full bg-accent transition-all duration-500"
                  style={{ width: `${boostPct}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
