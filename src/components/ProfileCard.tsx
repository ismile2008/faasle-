"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";
import { useMemberProfile } from "@/hooks/useCommunityData";
import { EmojiText, RoleEmojiBadge } from "./EmojiText";

const STATUS_META: Record<string, { color: string; label: string }> = {
  online: { color: "#10b981", label: "Online" },
  idle: { color: "#f59e0b", label: "Idle" },
  dnd: { color: "#f43f5e", label: "Do Not Disturb" },
  offline: { color: "#71717a", label: "Offline" },
};

export function ProfileCard({
  memberId,
  roleColor,
  roleName,
  roleEmoji,
  searchQuery = "",
}: {
  memberId: string;
  roleColor: string;
  roleName?: string;
  roleEmoji?: string;
  featured?: boolean;
  searchQuery?: string;
}) {
  const { data: member, isLoading } = useMemberProfile(memberId);

  if (isLoading) {
    return (
      <div className="oled-card profile-card-hd rounded-[26px] overflow-hidden animate-pulse">
        <div className="h-36 bg-raised" />
        <div className="p-5 space-y-4">
          <div className="-mt-14 h-[88px] w-[88px] rounded-full bg-raised border-4 border-[#0b0b0e]" />
          <div className="h-6 w-40 rounded bg-raised" />
          <div className="h-4 w-28 rounded bg-raised" />
          <div className="h-9 w-48 mx-auto rounded-full bg-raised" />
          <div className="flex flex-wrap gap-2 pt-2">
            <div className="h-7 w-24 rounded-lg bg-raised" />
            <div className="h-7 w-28 rounded-lg bg-raised" />
            <div className="h-7 w-20 rounded-lg bg-raised" />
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

  const accent =
    (roleColor && roleColor !== "#98a3c2" ? roleColor : null) ||
    member.accentColor ||
    "#f43f5e";
  const statusInfo = STATUS_META[member.status] || STATUS_META.offline;
  const allRoles = member.roles || [];
  const primaryRole =
    roleName
      ? { name: roleName, color: accent, emoji: roleEmoji }
      : allRoles[0] || null;

  return (
    <article className="depth-item oled-card profile-card-hd orbit-click rounded-[26px] overflow-hidden flex flex-col justify-between">
      <div>
        {/* Crisp High-Resolution Member Banner */}
        <div
          className="relative h-36 sm:h-40 w-full overflow-hidden border-b border-white/10"
          style={{
            backgroundColor: member.accentColor || "#0f0f14",
          }}
        >
          {member.banner ? (
            <>
              <img
                src={member.banner}
                alt={`${member.displayName} banner`}
                className="hd-media h-full w-full object-cover"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#0d0d12]/80 to-transparent" />
            </>
          ) : (
            <div
              className="h-full w-full"
              style={{
                background: `radial-gradient(circle at 25% 20%, ${accent}40, transparent 62%), linear-gradient(135deg, ${accent}22 0%, #09090d 100%)`,
              }}
            />
          )}
        </div>

        {/* Avatar + Decoration + Name */}
        <div className="px-5 pb-5">
          <div className="-mt-12 mb-3.5 flex items-end justify-between gap-2">
            <div className="relative shrink-0">
              <img
                src={member.avatar}
                alt={member.displayName}
                className="hd-media h-[88px] w-[88px] rounded-full object-cover bg-raised border-[4px] border-[#0d0d12] shadow-[0_8px_28px_rgba(0,0,0,0.85)]"
              />
              {member.avatarDecoration && (
                <img
                  src={member.avatarDecoration}
                  alt=""
                  aria-hidden="true"
                  className="hd-media pointer-events-none absolute -inset-[11px] h-[calc(100%+22px)] w-[calc(100%+22px)] object-contain z-10"
                />
              )}
              <span
                title={statusInfo.label}
                aria-label={statusInfo.label}
                className="absolute bottom-1 right-1 z-20 h-5 w-5 rounded-full border-[3.5px] border-[#0d0d12]"
                style={{ backgroundColor: statusInfo.color }}
              />
            </div>

            <span
              className="rounded-full bg-oled/90 border border-white/15 px-3 py-1 font-mono text-[10px] font-semibold tracking-wide"
              style={{ color: statusInfo.color }}
            >
              {statusInfo.label}
            </span>
          </div>

          <h4 className="text-xl font-extrabold tracking-tight text-white truncate">
            {member.displayName}
          </h4>
          <p className="mt-0.5 font-mono text-xs text-white/55 truncate">
            @{member.username}
          </p>

          {/* Centered Featured Role Pill (matches reference layout) */}
          {primaryRole && (
            <div className="mt-4 flex justify-center">
              <div
                className="inline-flex max-w-full items-center gap-2 rounded-full bg-oled/95 px-4 py-1.5 text-xs font-semibold text-white shadow-[0_4px_20px_rgba(0,0,0,0.6)]"
                style={{
                  border: `1px solid ${primaryRole.color || accent}66`,
                }}
              >
                <RoleEmojiBadge
                  emoji={primaryRole.emoji}
                  name={primaryRole.name}
                  size={16}
                />
                <span
                  className="truncate"
                  style={{ color: primaryRole.color || "#ffffff" }}
                >
                  <EmojiText text={primaryRole.name} />
                </span>
              </div>
            </div>
          )}

          {member.activity && (
            <p className="mt-3.5 rounded-xl bg-oled/90 border border-white/10 px-3.5 py-2 text-xs text-white/85 truncate">
              <EmojiText text={member.activity} />
            </p>
          )}

          {/* ALL Roles with Smooth Inner Vertical Scroll */}
          {allRoles.length > 0 && (
            <div className="mt-4">
              <div className="mb-2.5 flex items-center gap-2">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-white/55">
                  Roles
                </span>
                <span className="rounded-full bg-white/10 px-2 py-0.5 font-mono text-[10px] font-semibold text-white/85">
                  {allRoles.length}
                </span>
              </div>

              <div className="role-scroll max-h-[210px] overflow-y-auto pr-1.5">
                <div className="flex flex-wrap gap-1.5">
                  {allRoles.map((r, idx) => (
                    <span
                      key={`${r.name}-${idx}`}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#141419] border border-white/12 px-2.5 py-1.5 text-[12px] font-medium text-white/95"
                    >
                      <span
                        className="h-2.5 w-2.5 rounded-full shrink-0"
                        style={{ backgroundColor: r.color || "#8b8b96" }}
                      />
                      <RoleEmojiBadge emoji={r.emoji} name={r.name} size={15} />
                      <span className="truncate max-w-[175px]">
                        <EmojiText text={r.name} />
                      </span>
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Bottom Discord Profile Action */}
      <div className="px-5 pb-5 pt-1">
        <a
          href={`https://discord.com/users/${member.id}`}
          target="_blank"
          rel="noopener noreferrer"
          className="orbit-click inline-flex items-center gap-2 rounded-xl bg-[#15151b] border border-white/15 px-4 py-2.5 text-xs font-semibold text-white hover:border-white/30 hover:bg-[#1b1b23]"
        >
          <svg
            className="h-4 w-4 text-white/90"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.061 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
          </svg>
          Discord Profile
          <ArrowUpRight className="h-3.5 w-3.5 text-white/70" />
        </a>
      </div>
    </article>
  );
}
