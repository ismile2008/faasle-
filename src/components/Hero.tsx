"use client";

import React from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import type { MemberProfile, SiteData } from "@/lib/types";
import { EmojiText } from "./EmojiText";

const STATUS_COLOR: Record<string, string> = {
  online: "#4fe0a4",
  idle: "#ffb938",
  dnd: "#ff8fb1",
  offline: "#98a3c2",
};

export function Hero({
  site,
  floatingMembers,
}: {
  site: SiteData;
  floatingMembers: MemberProfile[];
}) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 130, damping: 18 });
  const smoothY = useSpring(mouseY, { stiffness: 130, damping: 18 });

  const l0x = useTransform(smoothX, [-1, 1], [-22, 22]);
  const l0y = useTransform(smoothY, [-1, 1], [-14, 14]);
  const l1x = useTransform(smoothX, [-1, 1], [30, -30]);
  const l1y = useTransform(smoothY, [-1, 1], [-18, 18]);
  const l2x = useTransform(smoothX, [-1, 1], [-36, 36]);
  const l2y = useTransform(smoothY, [-1, 1], [22, -22]);

  const layers = [
    { x: l0x, y: l0y, pos: "top-[10px] left-[4%]" },
    { x: l1x, y: l1y, pos: "top-[120px] right-0" },
    { x: l2x, y: l2y, pos: "bottom-[10px] left-[14%]" },
  ];

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const nx = (e.clientX / window.innerWidth) * 2 - 1;
    const ny = (e.clientY / window.innerHeight) * 2 - 1;
    mouseX.set(nx);
    mouseY.set(ny);
  };

  const preview = floatingMembers.slice(0, 3);

  return (
    <section
      id="top"
      onMouseMove={handleMouseMove}
      className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-8 items-center pt-16 pb-8"
    >
      <div>
        <h1 className="text-[clamp(48px,8.5vw,96px)] leading-[0.92] font-extrabold tracking-[-0.045em] text-ink mb-5">
          <EmojiText text={site.name || "Community"} />
        </h1>

        <p className="text-muted text-lg sm:text-[19px] max-w-[480px] mb-7 leading-relaxed">
          <EmojiText
            text={
              site.tagline ||
              site.description ||
              "See who is online, in voice, and active in the server right now."
            }
          />
        </p>

        <div className="flex flex-wrap items-center gap-3">
          {site.inviteUrl ? (
            <a
              href={site.inviteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-saffron px-6 py-3 text-base font-extrabold text-bg transition-transform hover:scale-[1.06] active:scale-95"
            >
              Join the server
            </a>
          ) : (
            <a
              href="#join"
              className="inline-flex items-center gap-2 rounded-full bg-saffron px-6 py-3 text-base font-extrabold text-bg transition-transform hover:scale-[1.06] active:scale-95"
            >
              Join the server
            </a>
          )}
          <a
            href="#team"
            className="inline-flex items-center gap-2 rounded-full bg-raised px-6 py-3 text-base font-extrabold text-ink transition-transform hover:scale-[1.06] active:scale-95"
          >
            Meet the team
          </a>
        </div>
      </div>

      <div className="relative h-[330px] hidden sm:block">
        {preview.map((member, idx) => {
          const cfg = layers[idx % layers.length];
          const dotColor = STATUS_COLOR[member.status] || STATUS_COLOR.offline;
          const ringColor = member.roles?.[0]?.color || "#ffb938";

          return (
            <motion.div
              key={member.id}
              style={{ x: cfg.x, y: cfg.y }}
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{
                type: "spring",
                stiffness: 240,
                damping: 20,
                delay: idx * 0.09,
              }}
              className={`absolute ${cfg.pos} flex items-center gap-3 rounded-[22px] bg-surface border border-line py-3 pl-3 pr-5 font-bold shadow-[0_14px_30px_rgba(0,0,0,0.3)]`}
            >
              <div className="relative shrink-0">
                <img
                  src={member.avatar}
                  alt={member.displayName}
                  className="h-11 w-11 rounded-full object-cover border-2"
                  style={{ borderColor: ringColor }}
                />
                <span
                  className="absolute -right-0.5 -bottom-0.5 h-3.5 w-3.5 rounded-full border-[3px] border-surface"
                  style={{ backgroundColor: dotColor }}
                />
              </div>
              <div className="min-w-0">
                <div className="truncate max-w-[160px] text-sm text-ink">
                  {member.displayName}
                </div>
                <small className="block truncate max-w-[170px] font-normal text-xs text-muted">
                  {member.activity || member.roles?.[0]?.name || "Active"}
                </small>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
