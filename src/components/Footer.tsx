"use client";

import React from "react";
import type { SiteData } from "@/lib/types";
import { EmojiText } from "./EmojiText";

export function Footer({
  site,
  sseConnected,
}: {
  site: SiteData;
  sseConnected: boolean;
}) {
  return (
    <footer className="border-t border-line py-10 mt-8">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          {site.icon && (
            <img
              src={site.icon}
              alt={site.name || "Server icon"}
              className="h-8 w-8 rounded-lg object-cover border border-line"
            />
          )}
          <div>
            <p className="text-sm font-bold text-ink">
              <EmojiText text={site.name || "Community Server"} />
            </p>
            <div className="mt-0.5 flex items-center gap-2 text-xs font-mono text-muted">
              <span
                className={`h-2 w-2 rounded-full ${
                  sseConnected ? "bg-mint" : "bg-saffron"
                }`}
              />
              <span>{sseConnected ? "Live stream connected" : "Reconnecting stream"}</span>
            </div>
          </div>
        </div>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center gap-5 text-xs font-medium text-muted"
        >
          <a href="#top" className="hover:text-ink transition-colors">
            Top
          </a>
          <a href="#live" className="hover:text-ink transition-colors">
            Live voice
          </a>
          <a href="#news" className="hover:text-ink transition-colors">
            Announcements
          </a>
          <a href="#team" className="hover:text-ink transition-colors">
            Team
          </a>
        </nav>
      </div>
    </footer>
  );
}
