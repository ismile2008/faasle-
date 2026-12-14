"use client";

import React, { useState } from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import type { SiteData } from "@/lib/types";
import { EmojiText } from "./EmojiText";

export function Footer({
  site,
  sseConnected,
}: {
  site: SiteData;
  sseConnected: boolean;
}) {
  const [copied, setCopied] = useState(false);
  const inviteUrl = site.inviteUrl || "#";
  const online = Number(site.onlineMembers || 0).toLocaleString();
  const total = Number(site.totalMembers || 0).toLocaleString();

  const handleCopy = async () => {
    if (!site.inviteUrl) return;
    try {
      await navigator.clipboard.writeText(site.inviteUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore clipboard restrictions
    }
  };

  return (
    <div id="join" className="scroll-mt-24 space-y-4">
      {/* Flagship OLED Bottom Join Server Block */}
      <section className="depth-item oled-card profile-card-hd orbit-click rounded-[28px] overflow-hidden relative p-6 sm:p-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-48 w-[420px] rounded-full blur-3xl opacity-30"
          style={{
            background: "radial-gradient(circle, #f43f5e 0%, transparent 72%)",
          }}
        />

        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="flex items-start sm:items-center gap-4 min-w-0">
            {site.icon ? (
              <div className="relative shrink-0">
                <img
                  src={site.icon}
                  alt={site.name || "Server"}
                  className="hd-media h-14 w-14 sm:h-16 sm:w-16 rounded-2xl object-cover border border-white/15 bg-raised shadow-[0_10px_30px_rgba(0,0,0,0.85)]"
                />
                <span className="absolute -bottom-1 -right-1 h-4 w-4 rounded-full border-[3px] border-[#0c0c10] bg-live" />
              </div>
            ) : (
              <div className="relative shrink-0 h-14 w-14 rounded-2xl bg-raised border border-white/15 flex items-center justify-center text-lg font-bold text-white">
                {(site.name || "S").slice(0, 1).toUpperCase()}
                <span className="absolute -bottom-1 -right-1 h-4 w-4 rounded-full border-[3px] border-[#0c0c10] bg-live" />
              </div>
            )}

            <div className="min-w-0">
              <div className="inline-flex items-center gap-2 rounded-full bg-oled/90 border border-white/12 px-2.5 py-0.5 font-mono text-[10px] text-white/75">
                <span className="h-1.5 w-1.5 rounded-full bg-live" />
                <span>{online} online</span>
                <span className="text-white/30">·</span>
                <span>{total} members</span>
              </div>
              <h2 className="mt-2 text-xl sm:text-2xl font-extrabold tracking-tight text-white truncate">
                Join <EmojiText text={site.name || "Server"} />
              </h2>
              {site.inviteUrl && (
                <p className="mt-0.5 font-mono text-xs text-white/55 truncate">
                  {site.inviteUrl.replace(/^https?:\/\//, "")}
                </p>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            {site.inviteUrl && (
              <a
                href={inviteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="orbit-click inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-xs sm:text-sm font-bold text-black shadow-[0_8px_28px_rgba(255,255,255,0.18)] hover:bg-white/90"
              >
                Join Discord
                <ArrowUpRight className="h-4 w-4" />
              </a>
            )}
            {site.inviteUrl && (
              <button
                type="button"
                onClick={handleCopy}
                className="orbit-click inline-flex items-center justify-center gap-1.5 rounded-full bg-[#15151b] border border-white/15 px-4 py-3 text-xs font-semibold text-white hover:border-white/30"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-live" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 text-white/70" />
                    Copy Invite
                  </>
                )}
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Minimal Live Telemetry Footer Bar */}
      <footer className="depth-item oled-card rounded-2xl px-5 py-4 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted">
        <div className="flex items-center gap-2.5 min-w-0">
          <span
            className={`h-2 w-2 shrink-0 rounded-full ${
              sseConnected ? "bg-live" : "bg-accent"
            }`}
          />
          <span className="truncate font-mono">
            <EmojiText text={site.name || "Server"} /> ·{" "}
            {sseConnected ? "Live" : "Reconnecting"}
          </span>
        </div>

        <nav aria-label="Footer navigation" className="flex items-center gap-5">
          <a href="#top" className="hover:text-ink transition-colors">
            Top
          </a>
          <a href="#voice" className="hover:text-ink transition-colors">
            Voice
          </a>
          <a href="#updates" className="hover:text-ink transition-colors">
            Updates
          </a>
          <a href="#team" className="hover:text-ink transition-colors">
            Team
          </a>
        </nav>
      </footer>
    </div>
  );
}
