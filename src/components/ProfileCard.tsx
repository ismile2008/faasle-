"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";
import { useMemberProfile } from "@/hooks/useCommunityData";
import { EmojiText, RoleEmojiBadge } from "./EmojiText";

const STATUS_META: Record<string, { color: string; label: string }> = {
  online: { color: "#10b981", label: "Online" },
  idle: { color: "#f59e0b", label: "Idle" },
  dnd: { color: "#f43f5e", label: "DND" },
  offline: { color: "#71717a", label: "Offline" },
};

export function ProfileCard({
  memberId,
  roleColor,
  featured = false,
  searchQuery = "",
}: {
  memberId: string;
  roleColor: string;
  featured?: boolean;
  searchQuery?: string;
}) {
  const { data: member, isLoading } = useMemberProfile(memberId);

  if (isLoading) {
    return (
      <div className="oled-card rounded-[24px] overflow-hidden animate-pulse">
        <div className={featured ? "h-28 bg-raised" : "h-24 bg-raised"} />
        <div className="p-5 space-y-3">
          <div className="h-5 w-36 rounded bg-raised" />
          <div className="h-3.5 w-24 rounded bg-raised" />
          <div className="flex gap-2 pt-2">
            <div className="h-6 w-20 rounded-full bg-raised" />
            <div className="h-6 w-20 rounded-full bg-raised" />
          </div>
        </div>
      </div>
    );
  }

  if (!member) return null;

  if (searchQuery.trim()) {
    const q = searchQuery.trim().toLowerCase();
    const matches =
      member.displayName.toLowerCase().includes(q) ||
      member.username.toLowerCase().includes(q);
    if (!matches) return null;
  }

  const accent = roleColor && roleColor !== "#98a3c2" ? roleColor : "#f43f5e";
  const statusInfo = STATUS_META[member.status] || STATUS_META.offline;
  const visibleRoles = (member.roles || []).slice(0, 6);
  const extraRoles = Math.max(0, (member.roles || []).length - 6);

  return (
    <article className="depth-item oled-card orbit-click rounded-[24px] overflow-hidden flex flex-col justify-between">
      <div>
        {/* Banner */}
        <div
          className={`relative w-full overflow-hidden border-b border-white/10 ${
            featured ? "h-28" : "h-24"
          }`}
          style={{ backgroundColor: "#0e0c0d" }}
        >
          {member.banner ? (
            <img
              src={member.banner}
              alt={`${member.displayName} banner`}
              className="h-full w-full object-cover"
            />
          ) : (
            <div
              className="h-full w-full"
              style={{
                backgroundColor: `${accent}18`,
                backgroundImage: `radial-gradient(${accent}44 1px, transparent 1px)`,
                backgroundSize: "14px 14px",
              }}
            />
          )}
        </div>

        {/* Avatar & Details */}
        <div className="px-5 pb-5">
          <div className="-mt-10 mb-3 flex items-end justify-between gap-2">
            <div className="relative shrink-0">
              <img
                src={member.avatar}
                alt={member.displayName}
                className="h-[74px] w-[74px] rounded-full object-cover bg-raised border-4 border-surface"
              />
              {member.avatarDecoration && (
                <img
                  src={member.avatarDecoration}
                  alt=""
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-2 h-[calc(100%+16px)] w-[calc(100%+16px)] object-contain"
                />
              )}
              <span
                title={statusInfo.label}
                aria-label={statusInfo.label}
                className="absolute bottom-0.5 right-0.5 h-4 w-4 rounded-full border-[3px] border-surface"
                style={{ backgroundColor: statusInfo.color }}
              />
            </div>

            <span
              className="rounded-full bg-oled border border-white/10 px-2.5 py-0.5 font-mono text-[10px]"
              style={{ color: statusInfo.color }}
            >
              {statusInfo.label}
            </span>
          </div>

          <h4 className="text-lg font-bold tracking-tight text-ink truncate">
            {member.displayName}
          </h4>
          <p className="font-mono text-xs text-muted truncate">
            @{member.username}
          </p>

          {member.activity && (
            <p className="mt-3 rounded-xl bg-oled border border-white/10 px-3 py-2 text-xs text-white/85 truncate">
              <EmojiText text={member.activity} />
            </p>
          )}

          {visibleRoles.length > 0 && (
            <div className="mt-3.5 flex flex-wrap gap-1.5">
              {visibleRoles.map((r, idx) => (
                <span
                  key={`${r.name}-${idx}`}
                  className="inline-flex items-center gap-1.5 rounded-full bg-oled border border-white/10 px-2.5 py-1 text-[11px] font-medium text-ink"
                >
                  <span
                    className="h-1.5 w-1.5 rounded-full shrink-0"
                    style={{ backgroundColor: r.color || "#8b8b96" }}
                  />
                  <RoleEmojiBadge emoji={r.emoji} name={r.name} size={13} />
                  <span className="truncate max-w-[130px]">
                    <EmojiText text={r.name} />
                  </span>
                </span>
              ))}
              {extraRoles > 0 && (
                <span className="inline-flex items-center rounded-full bg-oled border border-white/10 px-2.5 py-1 font-mono text-[11px] text-muted">
                  +{extraRoles}
                </span>
              )}
            </div>
          )}
        </div>
      </div>

      <div className="px-5 pb-5 pt-1">
        <a
          href={`https://discord.com/users/${member.id}`}
          target="_blank"
          rel="noopener noreferrer"
          className="orbit-click flex w-full items-center justify-center gap-1.5 rounded-full bg-raised border border-white/10 py-2.5 text-xs font-semibold text-ink hover:border-white/25"
        >
          Open Discord Profile
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      </div>
    </article>
  );
}
