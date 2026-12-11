# Discord Community Website

Single-page Next.js 14 (App Router) community hub powered by your Discord bot's live REST + Server-Sent Events (SSE) API.

## Features

- **Zero hardcoded server data**: Server name, icon, banner, invite link, roles, members, voice activity, announcements, and giveaways load dynamically from `NEXT_PUBLIC_API_URL`.
- **Live SSE updates**: Automatic reconnecting `EventSource` on `/api/stream` with SWR cache synchronization for `stats`, `voice`, `presence`, and `announcement` events.
- **Custom Discord emoji rendering**: Parses `<:name:id>` (`.webp`) and `<a:name:id>` (`.gif`) syntax plus role icon URLs.
- **Flat-colour design**: `#0a0f1e` background, `#121a31` surface, `#1b2542` raised, `#ffb938` saffron, `#4fe0a4` mint, `#ff8fb1` rose, `#7ab8ff` sky, SVG film-grain overlay, Outfit + JetBrains Mono fonts, and spring motion respecting `prefers-reduced-motion`.

## Setup

1. Copy `.env.example` to `.env.local`:
   ```bash
   cp .env.example .env.local
   ```
2. Set `NEXT_PUBLIC_API_URL` to your bot's public HTTP/SSE URL (for example, your Railway service URL).
3. Install and run locally:
   ```bash
   npm install
   npm run dev
   ```
4. Deploy on Vercel:
   - Import the `discord_community_web` folder as a Next.js project on Vercel.
   - Add `NEXT_PUBLIC_API_URL` in Project Settings -> Environment Variables.
   - In your Discord bot's `.env` / Railway variables, set `WEB_ORIGIN` to your Vercel domain (or `*`).
   - Run `/webpanel` in Discord, select roles/channels/invite link, and click **Deploy**.
