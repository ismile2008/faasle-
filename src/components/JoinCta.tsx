"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Check, Copy } from "lucide-react";
import type { SiteData } from "@/lib/types";
import { EmojiText } from "./EmojiText";

export function JoinCta({ site }: { site: SiteData }) {
  const [copied, setCopied] = useState(false);
  const invite = site.inviteUrl || "";

  const handleCopy = async () => {
    if (!invite) return;
    try {
      await navigator.clipboard.writeText(invite);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore
    }
  };

  return (
    <section id="join" className="pt-20 pb-10 scroll-mt-24">
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 50 }}
        whileInView={{ opacity: 1, scale: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ type: "spring", stiffness: 240, damping: 19 }}
        className="rounded-[44px] rounded-bl-[120px] bg-saffron text-bg px-8 py-14 sm:px-12"
      >
        <h2 className="text-[clamp(40px,8vw,84px)] font-extrabold tracking-[-0.04em] leading-[0.95]">
          Come sit with us.
        </h2>
        <p className="mt-3 text-lg sm:text-xl font-medium">
          {(site.totalMembers ?? 0).toLocaleString()} members in{" "}
          <EmojiText text={site.name || "the server"} />. Your seat is open.
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          {invite ? (
            <>
              <a
                href={invite}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-bg px-7 py-3.5 text-base font-extrabold text-saffron transition-transform hover:scale-[1.06] active:scale-95"
              >
                Join on Discord
              </a>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-2 rounded-full bg-bg/15 px-6 py-3.5 text-sm font-bold text-bg hover:bg-bg/25 transition-colors"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" />
                    Copy invite
                  </>
                )}
              </button>
            </>
          ) : (
            <span className="rounded-full bg-bg/15 px-6 py-3 text-sm font-semibold text-bg">
              Invite link not configured yet
            </span>
          )}
        </div>
      </motion.div>
    </section>
  );
}
