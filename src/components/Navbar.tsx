"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ExternalLink, Menu, X } from "lucide-react";
import type { SiteData } from "@/lib/types";
import { EmojiText } from "./EmojiText";

export function Navbar({ site }: { site: SiteData }) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  const navLinks = [
    { href: "#live", label: "Live" },
    { href: "#news", label: "News" },
    { href: "#team", label: "Team" },
  ];

  return (
    <>
      <header className="sticky top-2.5 z-30 mx-auto max-w-[1120px] px-5 pt-2.5">
        <nav
          aria-label="Primary navigation"
          className="flex items-center gap-1.5 rounded-full bg-surface border border-line py-2 pl-4 pr-2"
        >
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            aria-label="Open navigation menu"
            className="sm:hidden inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-raised text-ink"
          >
            <Menu className="h-4 w-4" />
          </button>

          <a
            href="#top"
            className="flex items-center gap-2.5 min-w-0 flex-1 font-extrabold text-lg text-ink"
          >
            {site.icon && (
              <img
                src={site.icon}
                alt={site.name || "Server icon"}
                className="h-7 w-7 shrink-0 rounded-full object-cover"
              />
            )}
            <span className="truncate">
              <EmojiText text={site.name || ""} />
            </span>
          </a>

          <div className="hidden sm:flex items-center gap-1">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-full px-3.5 py-2 text-sm font-medium text-muted hover:bg-raised hover:text-ink transition-colors"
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
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-saffron px-6 py-2.5 text-sm font-extrabold text-bg transition-transform hover:scale-[1.06] active:scale-95"
            >
              Join
            </a>
          ) : (
            <a
              href="#join"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-saffron px-6 py-2.5 text-sm font-extrabold text-bg transition-transform hover:scale-[1.06] active:scale-95"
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
            className="fixed inset-0 z-50 bg-bg/85 flex justify-start"
            onClick={() => setDrawerOpen(false)}
          >
            <motion.aside
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              transition={{ type: "spring", stiffness: 320, damping: 30 }}
              onClick={(e) => e.stopPropagation()}
              className="w-72 max-w-[85vw] h-full bg-surface border-r border-line p-5 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 pb-4 border-b border-line">
                  <span className="truncate font-extrabold text-ink text-lg">
                    <EmojiText text={site.name || ""} />
                  </span>
                  <button
                    type="button"
                    onClick={() => setDrawerOpen(false)}
                    aria-label="Close navigation menu"
                    className="h-9 w-9 rounded-full bg-raised flex items-center justify-center text-ink"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
                <div className="mt-5 space-y-2">
                  {navLinks.map((item) => (
                    <a
                      key={item.href}
                      href={item.href}
                      onClick={() => setDrawerOpen(false)}
                      className="block rounded-2xl bg-raised px-4 py-3 text-sm font-semibold text-ink"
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
                  className="flex items-center justify-center gap-2 rounded-full bg-saffron px-5 py-3 text-sm font-extrabold text-bg"
                >
                  Join Discord <ExternalLink className="h-4 w-4" />
                </a>
              )}
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
