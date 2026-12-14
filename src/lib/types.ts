export interface SiteData {
  deployed: boolean;
  error?: string;
  name?: string;
  icon?: string | null;
  banner?: string | null;
  tagline?: string;
  themeColor?: string;
  description?: string;
  inviteUrl?: string;
  boosts?: number;
  tier?: number;
  channelCount?: number;
  totalMembers?: number;
  onlineMembers?: number;
}

export interface RoleData {
  id: string;
  name: string;
  color: string;
  emoji?: string;
  position: number;
  memberCount: number;
  members: string[];
}

export interface MemberRole {
  name: string;
  color: string;
  emoji?: string;
}

export type PresenceStatus = "online" | "idle" | "dnd" | "offline";

export interface MemberProfile {
  id: string;
  displayName: string;
  username: string;
  avatar: string;
  avatarDecoration?: string | null;
  banner?: string | null;
  accentColor?: string | null;
  status: PresenceStatus;
  activity: string;
  bio?: string;
  roles: MemberRole[];
}

export interface VoiceMember {
  id: string;
  name: string;
  avatar: string;
  joinedAt: string;
  muted: boolean;
  deafened: boolean;
}

export interface VoiceChannel {
  channelId: string;
  name: string;
  members: VoiceMember[];
}

export interface ActiveChannel {
  id: string;
  name: string;
  activeNow: boolean;
  lastMessageAt: string;
}

export interface GiveawayInfo {
  prize: string;
  winners: string;
  participants: number;
  host: string;
  endedAt: string;
}

export interface AnnouncementItem {
  id: string;
  type: "announcement" | "giveaway";
  channel: string;
  author: string;
  authorAvatar?: string | null;
  content: string;
  createdAt: string;
  giveaway?: GiveawayInfo;
}
