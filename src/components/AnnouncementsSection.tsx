"use client";

import React, { useMemo, useState } from "react";
import type { AnnouncementItem } from "@/lib/types";
import { EmojiText } from "./EmojiText";

type FilterTab = "all" | "announcement" | "giveaway";

function formatShortDate(iso: string): string {
  const ts = Date.parse(iso);
  if (Number.isNaN(ts)) return iso;
  return new Intl.DateTimeFormat("en-US", {
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(ts));
}

export function AnnouncementsSection({ items }: { items: AnnouncementItem[] }) {
  const [tab, setTab] = useState<FilterTab>("all");

  const filtered = useMemo(() => {
    if (tab === "all") return items;
    return items.filter((item) => item.type === tab);
  }, [items, tab]);

  const tabs: { id: FilterTab; label: string }[] = [
    { id: "all", label: "All" },
    { id: "announcement", label: "Announcements" },
    { id: "giveaway", label: "Giveaways" },
  ];

  return (
    <section id="updates" className="scroll-mt-24 space-y-4">
      <div className="depth-item flex flex-wrap items-end justify-between gap-3 px-1">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-widest text-muted">
            Server Feed
          </p>
          <h2 className="mt-1 text-2xl sm:text-3xl font-bold tracking-tight text-ink">
            Announcements & Giveaways
          </h2>
        </div>

        <div
          role="tablist"
          aria-label="Filter updates"
          className="inline-flex rounded-full bg-surface border border-white/10 p-1 text-xs font-medium"
        >
          {tabs.map((t) => {
            const active = tab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setTab(t.id)}
                className={`orbit-click rounded-full px-3.5 py-1.5 transition-colors ${
                  active
                    ? "bg-ink text-oled font-semibold"
                    : "text-muted hover:text-ink"
                }`}
              >
                {t.label}
              </button>
            );
          })}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="depth-item oled-card rounded-[22px] p-7 text-center">
          <p className="text-sm text-muted">
            No {tab === "all" ? "updates" : `${tab}s`} posted yet.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map((item) => {
            const isGiveaway = item.type === "giveaway";
            return (
              <article
                key={item.id}
                className="depth-item oled-card orbit-click rounded-[22px] p-5 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs font-mono text-muted pb-3 border-b border-white/10">
                    <span
                      className={`truncate font-medium ${
                        isGiveaway ? "text-live" : "text-ink"
                      }`}
                    >
                      # <EmojiText text={item.channel || "updates"} />
                    </span>
                    <span className="shrink-0">{formatShortDate(item.createdAt)}</span>
                  </div>

                  <div className="mt-3.5 flex items-center gap-2.5">
                    {item.authorAvatar ? (
                      <img
                        src={item.authorAvatar}
                        alt={item.author}
                        className="h-7 w-7 rounded-full object-cover border border-white/10"
                      />
                    ) : (
                      <div className="h-7 w-7 rounded-full bg-raised border border-white/10 flex items-center justify-center text-xs font-semibold text-ink">
                        {item.author.slice(0, 1).toUpperCase()}
                      </div>
                    )}
                    <span className="text-sm font-semibold text-ink truncate">
                      {item.author}
                    </span>
                  </div>

                  {item.content && (
                    <p className="mt-2.5 text-sm text-white/80 leading-relaxed whitespace-pre-line break-words">
                      <EmojiText text={item.content} />
                    </p>
                  )}

                  {isGiveaway && item.giveaway && (
                    <div className="mt-3.5 rounded-2xl bg-oled border border-white/10 p-4 space-y-2 text-xs">
                      <p className="text-sm font-semibold text-ink">
                        <EmojiText text={item.giveaway.prize} />
                      </p>
                      <div className="grid grid-cols-2 gap-2 pt-1 text-muted">
                        <span className="truncate">
                          Winner:{" "}
                          <strong className="text-ink">
                            {item.giveaway.winners}
                          </strong>
                        </span>
                        <span>
                          Entries:{" "}
                          <strong className="font-mono text-live">
                            {item.giveaway.participants}
                          </strong>
                        </span>
                      </div>
                      <div className="pt-2 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-muted">
                        <span>
                          Host:{" "}
                          <strong className="text-ink">
                            {item.giveaway.host}
                          </strong>
                        </span>
                        {item.giveaway.endedAt && (
                          <span className="font-mono">
                            {item.giveaway.endedAt}
                          </span>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
