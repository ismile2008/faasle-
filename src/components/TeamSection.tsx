"use client";

import React, { useState } from "react";
import { Search } from "lucide-react";
import type { RoleData } from "@/lib/types";
import { EmojiText, RoleEmojiBadge } from "./EmojiText";
import { ProfileCard } from "./ProfileCard";

export function TeamSection({ roles }: { roles: RoleData[] }) {
  const [search, setSearch] = useState("");
  const nonEmptyRoles = roles.filter((r) => Array.isArray(r.members) && r.members.length > 0);

  return (
    <section id="team" className="scroll-mt-24 space-y-8">
      <div className="depth-item flex flex-col sm:flex-row sm:items-end justify-between gap-3 px-1">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-widest text-muted">
            Directory
          </p>
          <h2 className="mt-1 text-2xl sm:text-3xl font-bold tracking-tight text-ink">
            Team & Roles
          </h2>
        </div>

        {nonEmptyRoles.length > 0 && (
          <div className="relative w-full sm:w-64">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search member..."
              aria-label="Search member"
              className="w-full rounded-full bg-surface border border-white/10 pl-9 pr-4 py-2 text-xs text-ink placeholder:text-muted focus:border-white/30 focus:outline-none"
            />
          </div>
        )}
      </div>

      {nonEmptyRoles.length === 0 ? (
        <div className="depth-item oled-card rounded-[22px] p-7 text-center">
          <p className="text-sm text-muted">
            No roles enabled for display yet.
          </p>
        </div>
      ) : (
        <div className="space-y-10">
          {nonEmptyRoles.map((role, idx) => {
            const isTop = idx === 0;
            const roleColor = role.color || "#f43f5e";

            return (
              <div key={role.id} className="space-y-4">
                <div className="depth-item flex items-center gap-3 px-1">
                  <span
                    className="h-2 w-2 shrink-0 rounded-full"
                    style={{ backgroundColor: roleColor }}
                  />
                  <RoleEmojiBadge emoji={role.emoji} name={role.name} size={18} />
                  <h3 className="text-sm font-semibold tracking-wide uppercase text-ink truncate">
                    <EmojiText text={role.name} />
                  </h3>
                  <span className="shrink-0 rounded-full bg-surface border border-white/10 px-2 py-0.5 font-mono text-[11px] text-muted">
                    {role.memberCount}
                  </span>
                  <div className="h-px flex-1 bg-white/10" />
                </div>

                <div
                  className={
                    isTop
                      ? "grid grid-cols-1 md:grid-cols-2 gap-4"
                      : "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
                  }
                >
                  {role.members.map((memberId) => (
                    <ProfileCard
                      key={`${role.id}-${memberId}`}
                      memberId={memberId}
                      roleColor={roleColor}
                      featured={isTop}
                      searchQuery={search}
                    />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
