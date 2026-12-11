"use client";

import { useEffect, useState } from "react";
import useSWR, { useSWRConfig } from "swr";
import { API_BASE, fetcher } from "@/lib/api";
import type {
  ActiveChannel,
  AnnouncementItem,
  MemberProfile,
  RoleData,
  SiteData,
  VoiceChannel,
} from "@/lib/types";

export function useCommunityData() {
  const { mutate } = useSWRConfig();
  const [sseConnected, setSseConnected] = useState(false);

  const swrOpts = {
    revalidateOnFocus: true,
    dedupingInterval: 5000,
    errorRetryCount: 3,
  };

  const site = useSWR<SiteData>("/api/site", fetcher, swrOpts);
  const roles = useSWR<RoleData[]>(
    site.data?.deployed ? "/api/roles" : null,
    fetcher,
    swrOpts
  );
  const voice = useSWR<VoiceChannel[]>(
    site.data?.deployed ? "/api/voice" : null,
    fetcher,
    swrOpts
  );
  const channels = useSWR<ActiveChannel[]>(
    site.data?.deployed ? "/api/channels" : null,
    fetcher,
    swrOpts
  );
  const announcements = useSWR<AnnouncementItem[]>(
    site.data?.deployed ? "/api/announcements" : null,
    fetcher,
    swrOpts
  );

  // Automatic reconnecting SSE stream
  useEffect(() => {
    if (!API_BASE) return;
    let es: EventSource | null = null;
    let retryTimer: ReturnType<typeof setTimeout> | null = null;
    let closed = false;

    const connect = () => {
      if (closed) return;
      es = new EventSource(`${API_BASE}/api/stream`);

      es.onopen = () => setSseConnected(true);

      es.addEventListener("stats", (evt) => {
        try {
          const data = JSON.parse((evt as MessageEvent).data) as SiteData;
          mutate("/api/site", data, false);
        } catch {
          // ignore malformed payload
        }
      });

      es.addEventListener("voice", (evt) => {
        try {
          const data = JSON.parse((evt as MessageEvent).data) as VoiceChannel[];
          mutate("/api/voice", data, false);
        } catch {
          // ignore
        }
      });

      es.addEventListener("presence", (evt) => {
        try {
          const member = JSON.parse((evt as MessageEvent).data) as MemberProfile;
          if (member?.id) {
            mutate(`/api/members/${member.id}`, member, false);
          }
        } catch {
          // ignore
        }
      });

      es.addEventListener("announcement", (evt) => {
        try {
          const item = JSON.parse((evt as MessageEvent).data) as AnnouncementItem;
          mutate(
            "/api/announcements",
            (prev: AnnouncementItem[] | undefined) => {
              const list = prev ? [...prev] : [];
              const filtered = list.filter((x) => x.id !== item.id);
              return [item, ...filtered].slice(0, 30);
            },
            false
          );
          mutate("/api/channels");
        } catch {
          // ignore
        }
      });

      es.onerror = () => {
        setSseConnected(false);
        es?.close();
        if (!closed) {
          retryTimer = setTimeout(connect, 3500);
        }
      };
    };

    connect();
    return () => {
      closed = true;
      setSseConnected(false);
      es?.close();
      if (retryTimer) clearTimeout(retryTimer);
    };
  }, [mutate]);

  return {
    site,
    roles,
    voice,
    channels,
    announcements,
    sseConnected,
  };
}

export function useMemberProfile(memberId: string | null) {
  return useSWR<MemberProfile>(
    memberId ? `/api/members/${memberId}` : null,
    fetcher,
    {
      revalidateOnFocus: false,
      dedupingInterval: 15000,
    }
  );
}
