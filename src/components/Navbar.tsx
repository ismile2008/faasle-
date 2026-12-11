"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import type { SiteData } from "@/lib/types";
import { EmojiText } from "./EmojiText";

export function Navbar({ site }: { site: SiteData }) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [hostLabel, setHostLabel] = useState("");

  useEffect(() => {
    if (typeof window !== "undefined" && window.location.host) {
      setHostLabel(window.location.host);
    }
  }, []);

  const navLinks = [
    { href: "#voice", label: "Voice" },
    { href: "#updates", label: "Updates" },
    { href: "#team", label: "Team" },
  ];

  return (
    <>
      <header className="fixed top-3 inset-x-0 z-40 px-3 sm:px-6 pointer-events-none">
        <nav
          aria-label="Primary navigation"
          className="pointer-events-auto mx-auto flex max-w-4xl items-center justify-between gap-2 rounded-full bg-surface/90 border border-white/10 px-2.5 py-1.5 backdrop-blur-md shadow-[0_12px_40px_rgba(0,0,0,0.9)]"
        >
          <div className="flex items-center gap-2 min-w-0 flex-1">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation menu"
              className="orbit-click md:hidden inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-raised border border-white/10 text-ink"
            >
              <Menu className="h-4 w-4" />
            </button>

            <a
              href="#top"
              className="flex items-center gap-2.5 min-w-0 flex-1 pl-0.5"
            >
              <div className="relative h-8 w-8 shrink-0">
                {site.icon ? (
                  <img
                    src={site.icon}
                    alt={site.name || "Server icon"}
                    className="h-8 w-8 rounded-full object-cover border border-white/15"
                  />
                ) : (
                  <div className="h-8 w-8 rounded-full bg-raised border border-white/15 flex items-center justify-center font-bold text-xs text-ink">
                    {(site.name || "S").slice(0, 1).toUpperCase()}
                  </div>
                )}
                <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-surface bg-live" />
              </div>

              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold tracking-tight text-ink leading-tight">
                  <EmojiText text={site.name || ""} />
                </p>
                {hostLabel && (
                  <p className="truncate font-mono text-[10px] text-muted leading-tight">
                    {hostLabel}
                  </p>
                )}
              </div>
            </a>
          </div>

          <div className="hidden md:flex items-center gap-1 text-xs font-medium text-muted">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="orbit-click rounded-full px-3.5 py-1.5 hover:text-ink hover:bg-raised transition-colors"
              >
                {item.label}
              </a>
            ))}
          </div>

          {site.inviteUrl ? (
            <a
              href={site.inviteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="orbit-click inline-flex shrink-0 items-center gap-1 rounded-full bg-ink px-4 py-2 text-xs font-semibold text-oled hover:bg-white/90"
            >
              Join
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          ) : (
            <a
              href="#join"
              className="orbit-click inline-flex shrink-0 items-center gap-1 rounded-full bg-ink px-4 py-2 text-xs font-semibold text-oled hover:bg-white/90"
            >
              Join
            </a>
          )}
        </nav>
      </header>

      <AnimatePresence>
        {drawerOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/85 flex justify-start"
            onClick={() => setDrawerOpen(false)}
          >
            <motion.aside
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              transition={{ type: "spring", stiffness: 320, damping: 32 }}
              onClick={(e) => e.stopPropagation()}
              className="w-72 max-w-[82vw] h-full bg-surface border-r border-white/10 p-5 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 pb-4 border-b border-white/10">
                  <span className="truncate font-bold text-ink text-base">
                    <EmojiText text={site.name || ""} />
                  </span>
                  <button
                    type="button"
                    onClick={() => setDrawerOpen(false)}
                    aria-label="Close navigation menu"
                    className="orbit-click h-8 w-8 rounded-full bg-raised border border-white/10 flex items-center justify-center text-muted hover:text-ink"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <div className="mt-5 space-y-1.5 text-sm font-medium">
                  <a
                    href="#top"
                    onClick={() => setDrawerOpen(false)}
                    className="orbit-click block rounded-xl bg-raised/70 border border-white/5 px-4 py-3 text-ink"
                  >
                    Overview
                  </a>
                  {navLinks.map((item) => (
                    <a
                      key={item.href}
                      href={item.href}
                      onClick={() => setDrawerOpen(false)}
                      className="orbit-click block rounded-xl bg-raised/70 border border-white/5 px-4 py-3 text-ink"
                    >
                      {item.label}
                    </a>
                  ))}
                </div>
              </div>

              {site.inviteUrl && (
                <a
                  href={site.inviteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setDrawerOpen(false)}
                  className="orbit-click flex items-center justify-center gap-1.5 rounded-full bg-ink py-3 text-sm font-semibold text-oled"
                >
                  Join Discord
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              )}
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
