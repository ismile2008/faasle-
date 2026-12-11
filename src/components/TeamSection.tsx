"use client";

import React, { useState } from "react";
import { Search } from "lucide-react";
import type { RoleData } from "@/lib/types";
import { EmojiText, RoleEmojiBadge } from "./EmojiText";
import { ProfileCard } from "./ProfileCard";

export function TeamSection({ roles }: { roles: RoleData[] }) {
  const [search, setSearch] = useState("");

  const nonEmptyRoles = roles.filter((r) => r.members && r.members.length > 0);

  return (
    <section id="team" className="py-12 scroll-mt-24">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
        <div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-ink">
            Team & community roles
          </h2>
          <p className="mt-1.5 text-sm text-muted">
            Ordered by Discord role hierarchy, updated live.
          </p>
        </div>

        {nonEmptyRoles.length > 0 && (
          <div className="relative w-full sm:w-72">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search member by name..."
              aria-label="Search member by name"
              className="w-full rounded-2xl bg-surface border border-line pl-10 pr-4 py-2.5 text-sm text-ink placeholder:text-muted focus:border-saffron focus:outline-none"
            />
          </div>
        )}
      </div>

      {nonEmptyRoles.length === 0 ? (
        <div className="rounded-3xl bg-surface border border-line p-8 text-center">
          <p className="text-sm text-muted">
            No roles have been enabled for display yet.
          </p>
        </div>
      ) : (
        <div className="space-y-12">
          {nonEmptyRoles.map((role, roleIdx) => {
            const isTopRole = roleIdx === 0;
            const roleColor = role.color || "#98a3c2";

            return (
              <div key={role.id}>
                {/* Section Header: role emoji + name + colour + member count + line */}
                <div className="flex items-center gap-3 mb-6">
                  <span
                    className="h-3.5 w-3.5 shrink-0 rounded-full"
                    style={{ backgroundColor: roleColor }}
                  />
                  <RoleEmojiBadge emoji={role.emoji} name={role.name} size={22} />
                  <h3
                    className={`font-extrabold tracking-tight truncate ${
                      isTopRole ? "text-2xl sm:text-3xl" : "text-xl sm:text-2xl"
                    }`}
                    style={{ color: roleColor }}
                  >
                    <EmojiText text={role.name} />
                  </h3>
                  <span className="shrink-0 rounded-full bg-surface border border-line px-2.5 py-0.5 text-xs font-mono text-muted">
                    {role.memberCount}
                  </span>
                  <div className="h-px flex-1 bg-line" />
                </div>

                <div
                  className={
                    isTopRole
                      ? "grid grid-cols-1 md:grid-cols-2 gap-6"
                      : "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
                  }
                >
                  {role.members.map((memberId, mIdx) => (
                    <ProfileCard
                      key={`${role.id}-${memberId}`}
                      memberId={memberId}
                      roleColor={roleColor}
                      index={mIdx}
                      featured={isTopRole}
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
