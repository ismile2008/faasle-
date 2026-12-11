"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { useMemberProfile } from "@/hooks/useCommunityData";
import { EmojiText, RoleEmojiBadge } from "./EmojiText";

const STATUS_META: Record<string, { color: string; label: string }> = {
  online: { color: "#4fe0a4", label: "Online" },
  idle: { color: "#ffb938", label: "Idle" },
  dnd: { color: "#ff8fb1", label: "Do Not Disturb" },
  offline: { color: "#98a3c2", label: "Offline" },
};

export function ProfileCard({
  memberId,
  roleColor,
  index,
  featured = false,
  searchQuery = "",
}: {
  memberId: string;
  roleColor: string;
  index: number;
  featured?: boolean;
  searchQuery?: string;
}) {
  const { data: member, isLoading } = useMemberProfile(memberId);
  const [hovered, setHovered] = useState(false);
  const [spot, setSpot] = useState<{ x: number; y: number }>({ x: 50, y: 50 });

  if (isLoading) {
    return (
      <div className="rounded-3xl bg-surface border border-line overflow-hidden animate-pulse">
        <div className={featured ? "h-32 bg-raised" : "h-24 bg-raised"} />
        <div className="p-6 space-y-3">
          <div className="h-6 w-40 rounded bg-raised" />
          <div className="h-4 w-28 rounded bg-raised" />
          <div className="flex gap-2 pt-2">
            <div className="h-6 w-20 rounded-full bg-raised" />
            <div className="h-6 w-24 rounded-full bg-raised" />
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

  const accent = roleColor || "#98a3c2";
  const statusInfo = STATUS_META[member.status] || STATUS_META.offline;
  const primaryRole = member.roles[0];
  const visibleRoles = member.roles.slice(0, 6);
  const extraRoles = Math.max(0, member.roles.length - 6);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setSpot({ x, y });
  };

  return (
    <motion.article
      initial={{ opacity: 0, scale: 0.9, y: 50 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      whileHover={{ y: -10, scale: 1.03 }}
      whileTap={{ y: -6, scale: 1.01 }}
      transition={{
        type: "spring",
        stiffness: 260,
        damping: 20,
        delay: (index % 3) * 0.09,
      }}
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      onPointerMove={handlePointerMove}
      style={{
        borderColor: hovered ? accent : "#2b3760",
        boxShadow: hovered ? `0 0 0 5px ${accent}33` : "0 0 0 0px transparent",
      }}
      className="group relative flex flex-col justify-between overflow-hidden rounded-[26px] rounded-tr-[40px] bg-surface border-2 transition-[border-color,box-shadow] duration-200"
    >
      {/* Cursor-following spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 transition-opacity duration-200"
        style={{
          opacity: hovered ? 1 : 0,
          background: `radial-gradient(220px circle at ${spot.x}% ${spot.y}%, ${accent}22, transparent 70%)`,
        }}
      />

      <div className="relative z-20">
        {/* Banner */}
        <div
          className={`relative w-full overflow-hidden border-b border-line ${
            featured ? "h-32 sm:h-36" : "h-24 sm:h-28"
          }`}
          style={{ backgroundColor: accent }}
        >
          {member.banner ? (
            <img
              src={member.banner}
              alt={`${member.displayName} banner`}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="h-full w-full dot-pattern" />
          )}
        </div>

        {/* Avatar + Identity */}
        <div className="px-5 sm:px-6 pb-5">
          <div className="-mt-11 mb-3 flex items-end justify-between gap-3">
            <div className="relative shrink-0">
              <img
                src={member.avatar}
                alt={member.displayName}
                className="rounded-full object-cover bg-raised border-4 border-surface"
                style={{ width: featured ? 92 : 80, height: featured ? 92 : 80 }}
              />
              {member.avatarDecoration && (
                <img
                  src={member.avatarDecoration}
                  alt=""
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-2.5 h-[calc(100%+20px)] w-[calc(100%+20px)] object-contain"
                />
              )}
              <span
                title={statusInfo.label}
                aria-label={statusInfo.label}
                className="absolute bottom-0 right-0 h-5 w-5 rounded-full border-4 border-surface"
                style={{ backgroundColor: statusInfo.color }}
              />
            </div>

            <span
              className="rounded-full px-2.5 py-1 text-[11px] font-mono font-semibold border"
              style={{
                color: statusInfo.color,
                borderColor: `${statusInfo.color}44`,
                backgroundColor: "#1b2542",
              }}
            >
              {statusInfo.label}
            </span>
          </div>

          <h4 className="text-xl font-extrabold text-ink tracking-tight truncate">
            {member.displayName}
          </h4>
          <p className="font-mono text-xs text-muted truncate">
            @{member.username}
          </p>

          {primaryRole && (
            <div className="mt-3 flex justify-center">
              <span
                className="inline-flex items-center gap-1.5 rounded-full bg-raised border px-3.5 py-1 text-xs font-bold"
                style={{
                  borderColor: primaryRole.color || accent,
                  color: primaryRole.color || accent,
                }}
              >
                <RoleEmojiBadge emoji={primaryRole.emoji} name={primaryRole.name} size={14} />
                <EmojiText text={primaryRole.name} />
              </span>
            </div>
          )}

          {member.activity && (
            <p className="mt-3 rounded-xl bg-raised border border-line px-3 py-1.5 text-xs text-ink/90 truncate">
              <EmojiText text={member.activity} />
            </p>
          )}

          {member.bio && (
            <p className="mt-2.5 text-xs text-muted leading-relaxed line-clamp-2">
              {member.bio}
            </p>
          )}

          {/* Role chips */}
          {visibleRoles.length > 0 && (
            <div className="mt-4">
              <div className="mb-2 flex items-center gap-2">
                <span className="text-[11px] font-mono uppercase tracking-wider text-muted">
                  Roles
                </span>
                <span className="rounded-full bg-raised border border-line px-2 py-0.5 text-[10px] font-mono text-ink">
                  {member.roles.length}
                </span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {visibleRoles.map((r, rIdx) => (
                  <motion.span
                    key={`${r.name}-${rIdx}`}
                    initial={false}
                    animate={hovered ? { scale: 1.04, y: -1 } : { scale: 1, y: 0 }}
                    transition={{
                      type: "spring",
                      stiffness: 340,
                      damping: 20,
                      delay: hovered ? rIdx * 0.035 : 0,
                    }}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-raised border border-line px-2.5 py-1 text-[11px] font-medium text-ink"
                  >
                    <span
                      className="h-2 w-2 rounded-full shrink-0"
                      style={{ backgroundColor: r.color || "#98a3c2" }}
                    />
                    <RoleEmojiBadge emoji={r.emoji} name={r.name} size={14} />
                    <span className="truncate max-w-[140px]">
                      <EmojiText text={r.name} />
                    </span>
                  </motion.span>
                ))}
                {extraRoles > 0 && (
                  <span className="inline-flex items-center rounded-lg bg-raised border border-line px-2.5 py-1 text-[11px] font-mono text-muted">
                    +{extraRoles}
                  </span>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="relative z-20 px-5 sm:px-6 pb-5 pt-1">
        <a
          href={`https://discord.com/users/${member.id}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-raised border border-line px-4 py-2.5 text-xs font-bold text-ink hover:border-saffron hover:text-saffron transition-colors"
        >
          Open Discord profile
          <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </div>
    </motion.article>
  );
}
