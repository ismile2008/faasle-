"use client";

import React from "react";

const CUSTOM_EMOJI_RE = /<(a?):([a-zA-Z0-9_]+):(\d+)>/g;

export function EmojiText({
  text,
  className = "",
  emojiClassName = "inline-block h-[1.15em] w-[1.15em] align-[-0.2em] object-contain mx-0.5",
}: {
  text: string;
  className?: string;
  emojiClassName?: string;
}) {
  if (!text) return null;
  const parts: React.ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  const re = new RegExp(CUSTOM_EMOJI_RE.source, "g");

  while ((match = re.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index));
    }
    const animated = match[1] === "a";
    const name = match[2];
    const id = match[3];
    const ext = animated ? "gif" : "webp";
    const src = `https://cdn.discordapp.com/emojis/${id}.${ext}?size=64&quality=lossless`;
    parts.push(
      <img
        key={`${id}-${match.index}`}
        src={src}
        alt={`:${name}:`}
        title={`:${name}:`}
        loading="lazy"
        className={emojiClassName}
      />
    );
    lastIndex = re.lastIndex;
  }

  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }

  return <span className={className}>{parts}</span>;
}

export function RoleEmojiBadge({
  emoji,
  name,
  size = 18,
}: {
  emoji?: string;
  name: string;
  size?: number;
}) {
  if (!emoji) return null;
  const trimmed = emoji.trim();
  if (trimmed.startsWith("https://") || trimmed.startsWith("http://")) {
    return (
      <img
        src={trimmed}
        alt={name}
        width={size}
        height={size}
        loading="lazy"
        className="inline-block shrink-0 rounded-sm object-contain"
        style={{ width: size, height: size }}
      />
    );
  }
  const match = /^<(a?):([a-zA-Z0-9_]+):(\d+)>$/.exec(trimmed);
  if (match) {
    const ext = match[1] === "a" ? "gif" : "webp";
    return (
      <img
        src={`https://cdn.discordapp.com/emojis/${match[3]}.${ext}?size=64&quality=lossless`}
        alt={`:${match[2]}:`}
        width={size}
        height={size}
        loading="lazy"
        className="inline-block shrink-0 object-contain"
        style={{ width: size, height: size }}
      />
    );
  }
  return null;
}
