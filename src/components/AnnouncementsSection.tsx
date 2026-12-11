"use client";

import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Gift, Hash, Megaphone, Trophy, Users } from "lucide-react";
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

export function AnnouncementsSection({
  items,
}: {
  items: AnnouncementItem[];
}) {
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
    <section id="news" className="py-12 scroll-mt-24">
      <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
        <div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-ink">
            Announcements & giveaways
          </h2>
          <p className="mt-1.5 text-sm text-muted">
            Latest server updates and community giveaways straight from Discord.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Filter updates"
          className="inline-flex rounded-full bg-surface border border-line p-1"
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
                className={`rounded-full px-4 py-1.5 text-xs sm:text-sm font-semibold transition-colors ${
                  active
                    ? "bg-saffron text-bg"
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
        <div className="rounded-3xl bg-surface border border-line p-8 text-center">
          <p className="text-sm text-muted">
            No {tab === "all" ? "updates" : `${tab}s`} posted yet.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {filtered.map((item, idx) => {
            const isGiveaway = item.type === "giveaway";
            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, scale: 0.9, y: 50 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  type: "spring",
                  stiffness: 260,
                  damping: 20,
                  delay: (idx % 4) * 0.09,
                }}
                className={`rounded-3xl bg-surface border p-6 flex flex-col justify-between ${
                  isGiveaway
                    ? "border-mint/50 rounded-bl-[40px]"
                    : "border-saffron/45 rounded-tr-[40px]"
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-line">
                    <div className="inline-flex items-center gap-2 text-xs font-mono text-muted">
                      <span
                        className={`inline-flex h-7 w-7 items-center justify-center rounded-lg ${
                          isGiveaway
                            ? "bg-mint text-bg"
                            : "bg-saffron text-bg"
                        }`}
                      >
                        {isGiveaway ? (
                          <Gift className="h-4 w-4" />
                        ) : (
                          <Megaphone className="h-4 w-4" />
                        )}
                      </span>
                      <span className="inline-flex items-center gap-1 text-ink font-semibold">
                        <Hash className="h-3.5 w-3.5 text-muted" />
                        <EmojiText text={item.channel || "updates"} />
                      </span>
                    </div>

                    <span className="font-mono text-xs text-muted">
                      {formatShortDate(item.createdAt)}
                    </span>
                  </div>

                  <div className="mt-4 flex items-center gap-2.5">
                    {item.authorAvatar ? (
                      <img
                        src={item.authorAvatar}
                        alt={item.author}
                        className="h-8 w-8 rounded-full object-cover border border-line"
                      />
                    ) : (
                      <div className="h-8 w-8 rounded-full bg-raised border border-line flex items-center justify-center text-xs font-bold text-saffron">
                        {item.author.slice(0, 1).toUpperCase()}
                      </div>
                    )}
                    <span className="text-sm font-bold text-ink">
                      {item.author}
                    </span>
                  </div>

                  {item.content && (
                    <p className="mt-3 text-sm text-ink/90 leading-relaxed whitespace-pre-line break-words">
                      <EmojiText text={item.content} />
                    </p>
                  )}

                  {isGiveaway && item.giveaway && (
                    <div className="mt-4 rounded-2xl bg-raised border border-line p-4 space-y-2.5">
                      <div className="text-base font-bold text-ink">
                        <EmojiText text={item.giveaway.prize} />
                      </div>

                      <div className="grid grid-cols-2 gap-2 text-xs">
                        <div className="flex items-center gap-1.5 text-muted">
                          <Trophy className="h-3.5 w-3.5 text-saffron shrink-0" />
                          <span>Winners:</span>
                          <span className="text-ink font-semibold truncate">
                            {item.giveaway.winners}
                          </span>
                        </div>

                        <div className="flex items-center gap-1.5 text-muted">
                          <Users className="h-3.5 w-3.5 text-mint shrink-0" />
                          <span>Entries:</span>
                          <span className="font-mono text-ink font-semibold">
                            {item.giveaway.participants}
                          </span>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-line text-xs text-muted">
                        <span>
                          Hosted by{" "}
                          <strong className="text-sky">{item.giveaway.host}</strong>
                        </span>
                        {item.giveaway.endedAt && (
                          <span className="font-mono">
                            Ends {item.giveaway.endedAt}
                          </span>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>
      )}
    </section>
  );
}
