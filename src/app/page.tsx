"use client";

import React, { useEffect, useMemo } from "react";
import { useCommunityData } from "@/hooks/useCommunityData";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { LiveVoice } from "@/components/LiveVoice";
import { AnnouncementsSection } from "@/components/AnnouncementsSection";
import { ActiveChannels } from "@/components/ActiveChannels";
import { TeamSection } from "@/components/TeamSection";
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

  useEffect(() => {
    if (site.data?.deployed && site.data.name) {
      document.title =
        site.data.name.replace(/<a?:[a-zA-Z0-9_]+:\d+>/g, "").trim() ||
        "Community Hub";
    }
  }, [site.data?.deployed, site.data?.name]);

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
        message="Run /webpanel in Discord and click Deploy to publish your server."
        onRetry={() => site.mutate()}
      />
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar site={site.data} />

      <main className="mx-auto w-full max-w-4xl flex-1 px-3.5 sm:px-6 pt-20 pb-14 space-y-12">
        <Hero site={site.data} />
        <LiveVoice voice={voiceList} />
        <AnnouncementsSection items={announcementsList} />
        <ActiveChannels channels={channelsList} />
        <TeamSection roles={rolesList} />
        <Footer site={site.data} sseConnected={sseConnected} />
      </main>
    </div>
  );
}
