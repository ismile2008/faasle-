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
    <footer id="join" className="depth-item oled-card rounded-2xl p-5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted">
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
  );
}
