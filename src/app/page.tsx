"use client";

import React, { useEffect, useMemo } from "react";
import useSWR from "swr";
import { fetcher } from "@/lib/api";
import type { MemberProfile } from "@/lib/types";
import { useCommunityData } from "@/hooks/useCommunityData";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { BentoStats } from "@/components/BentoStats";
import { LiveVoice } from "@/components/LiveVoice";
import { AnnouncementsSection } from "@/components/AnnouncementsSection";
import { ActiveChannels } from "@/components/ActiveChannels";
import { TeamSection } from "@/components/TeamSection";
import { JoinCta } from "@/components/JoinCta";
import { Footer } from "@/components/Footer";
import { EmptyApiState, PageSkeleton } from "@/components/Skeletons";

export default function HomePage() {
  const { site, roles, voice, channels, announcements, sseConnected } =
    useCommunityData();

  const rolesList = useMemo(
    () => (Array.isArray(roles.data) ? roles.data : []),
    [roles.data]
  );
  const voiceList = useMemo(
    () => (Array.isArray(voice.data) ? voice.data : []),
    [voice.data]
  );
  const channelsList = useMemo(
    () => (Array.isArray(channels.data) ? channels.data : []),
    [channels.data]
  );
  const announcementsList = useMemo(
    () => (Array.isArray(announcements.data) ? announcements.data : []),
    [announcements.data]
  );

  // Dynamically update document title & theme accent when live guild data arrives
  useEffect(() => {
    if (site.data?.deployed && site.data.name) {
      document.title =
        site.data.name.replace(/<a?:[a-zA-Z0-9_]+:\d+>/g, "").trim() ||
        "Community Hub";
    }
    if (site.data?.themeColor && /^#[0-9a-fA-F]{6}$/.test(site.data.themeColor)) {
      document.documentElement.style.setProperty(
        "--theme-accent",
        site.data.themeColor
      );
    }
  }, [site.data?.deployed, site.data?.name, site.data?.themeColor]);

  // Pick up to 3 member IDs from enabled roles for the Hero floating cards
  const previewIds = useMemo(() => {
    const seen = new Set<string>();
    const ids: string[] = [];
    for (const r of rolesList) {
      const members = Array.isArray(r?.members) ? r.members : [];
      for (const id of members) {
        if (!seen.has(id)) {
          seen.add(id);
          ids.push(id);
          if (ids.length >= 3) return ids;
        }
      }
    }
    return ids;
  }, [rolesList]);

  const m0 = useSWR<MemberProfile>(
    previewIds[0] ? `/api/members/${previewIds[0]}` : null,
    fetcher
  );
  const m1 = useSWR<MemberProfile>(
    previewIds[1] ? `/api/members/${previewIds[1]}` : null,
    fetcher
  );
  const m2 = useSWR<MemberProfile>(
    previewIds[2] ? `/api/members/${previewIds[2]}` : null,
    fetcher
  );

  const floatingMembers = useMemo(
    () =>
      [m0.data, m1.data, m2.data].filter(
        (m): m is MemberProfile => Boolean(m && m.id)
      ),
    [m0.data, m1.data, m2.data]
  );

  if (site.isLoading) {
    return <PageSkeleton />;
  }

  if (site.error) {
    return (
      <EmptyApiState
        title="Community API unreachable"
        message="Could not connect to the live Discord bot API. Check NEXT_PUBLIC_API_URL and confirm the bot web server is running."
        onRetry={() => site.mutate()}
      />
    );
  }

  if (!site.data || !site.data.deployed) {
    return (
      <EmptyApiState
        title="Website not deployed yet"
        message="The server owner has not deployed the web configuration yet. Run /webpanel in Discord and click Deploy."
        onRetry={() => site.mutate()}
      />
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar site={site.data} />

      <main className="mx-auto w-full max-w-[1120px] flex-1 px-5">
        <Hero site={site.data} floatingMembers={floatingMembers} />
        <BentoStats site={site.data} voice={voiceList} />
        <LiveVoice voice={voiceList} />
        <AnnouncementsSection items={announcementsList} />
        <ActiveChannels channels={channelsList} />
        <TeamSection roles={rolesList} />
        <JoinCta site={site.data} />
      </main>

      <Footer site={site.data} sseConnected={sseConnected} />
    </div>
  );
}
