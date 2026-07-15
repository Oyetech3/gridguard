# GridGuard IoT — Web-Based Electricity Detection System

Software half of the final year project ("Development of a Web-Based Electricity
Detection System"), built with Next.js 16 (App Router), TypeScript, and Tailwind CSS v4,
following the `DESIGN.md` token system. Installable as a PWA with push notifications on
power ON/OFF changes.

## Getting started (local development)

```bash
npm install
cp .env.example .env   # fill in DATABASE_URL at minimum — see Database below
npx prisma db push     # creates tables from schema.prisma
npm run db:seed        # optional: adds a couple of sample events/notifications
npm run dev
```

Then open http://localhost:3000.

## Pages included

- `/` — marketing landing page
- `/login`, `/signup` — auth screens
- `/dashboard` — live system status (simulated client-side until `NEXT_PUBLIC_WS_URL` is set)
- `/dashboard/history` — real outage events, read from the database
- `/dashboard/notifications` — real alerts, read from the database, with working "mark all as read"
- `/dashboard/reports` — System Availability computed from real data; Accuracy/Response
  Time/Reliability are left as "Pending" until you run the field test described in your
  Chapter 3.5 methodology — no fake numbers
- `/dashboard/settings` — profile, security, **working push-notification toggle**,
  working dark-mode toggle, authorized devices, danger zone
- custom 404 (`not-found.tsx`)

Devices page intentionally skipped. CSV/PDF export was removed rather than faked — nothing
in the UI claims to do something it doesn't.

## Database

`prisma/schema.prisma` defines five models:

- **Node** — one row per sensing node (the project scope is one: `NODE_GG_01`)
- **Reading** — every raw ON/OFF sample reported by the ESP32, used for a short-term
  status timeline and as a "last seen" signal that the sensor is alive
- **OutageEvent** — a continuous span of time in one status; a new row opens whenever
  status changes, closing the previous one — this is what the History page reads
- **Notification** — auto-generated whenever an OutageEvent opens (e.g. "Power outage
  detected", "Electricity restored")
- **PushSubscription** — a browser's Web Push subscription, saved when someone enables
  Power Alerts in Settings

Uses Postgres (needed for deployment — Vercel has no persistent disk, so SQLite won't
survive between requests there). Free options: [Neon](https://neon.tech) or
[Supabase](https://supabase.com) — create a project, copy the connection string into
`DATABASE_URL`.

### Feeding it real data

`POST /api/telemetry` is the ingestion point. Point your relay (see below) at it with:

```json
{
  "nodeId": "NODE_GG_01",
  "status": "ONLINE",
  "timestamp": "2026-07-13T14:22:00.000Z"
}
```

The route validates with Zod, stores the reading, and — only when `status` actually
changes — closes the old OutageEvent, opens a new one, writes a Notification, **and sends
a real push notification** to every subscribed browser. History, Notifications, and push
alerts all fill in automatically from this one place.

## Real-time telemetry (ESP32 <-> dashboard)

Two separate pieces, easy to conflate:

- **`server/`** — a small standalone WebSocket relay. This is the actual server the ESP32
  connects to. It translates the hardware's actual payload
  (`{device_id, power_active, status_msg}`) into the app's internal shape, broadcasts to
  browsers, and persists via `/api/telemetry`. **See `server/README.md`** for deployment
  (Oracle Cloud Always Free, walked through step by step) and what to hand your hardware
  engineer.
- **`lib/useElectricitySocket.ts`** — the client-side hook the dashboard pages use. It
  connects *to* the relay; it doesn't run a server itself. Leave `NEXT_PUBLIC_WS_URL`
  unset to fall back to a local simulator.

## Push notifications (PWA)

Real Web Push, not a fake toggle:

1. Generate VAPID keys once: `npx web-push generate-vapid-keys`
2. Put the two keys in your env: `NEXT_PUBLIC_VAPID_PUBLIC_KEY` and `VAPID_PRIVATE_KEY`
   (locally in `.env`, and in Vercel's project settings for production)
3. On `/dashboard/settings`, toggle "Enable Power Alerts" — this asks for notification
   permission, subscribes via the service worker (`public/sw.js`), and saves the
   subscription to the database
4. From then on, whenever `/api/telemetry` detects a real ON/OFF transition, everyone
   subscribed gets a system notification — even with the tab closed, as long as the app
   is installed (Settings → install prompt, or "Add to Home Screen" on mobile)

## Deploying (so it doesn't depend on your laptop)

**1. Database** — create a free Postgres project on [Neon](https://neon.tech), copy the
connection string.

**2. Next.js app → Vercel:**
   - Push this repo to GitHub, import it on [vercel.com](https://vercel.com)
   - Set environment variables: `DATABASE_URL` (from step 1), `NEXT_PUBLIC_VAPID_PUBLIC_KEY`,
     `VAPID_PRIVATE_KEY` (from `npx web-push generate-vapid-keys`)
   - Deploy. Then run `npx prisma db push` once locally with the same `DATABASE_URL` to
     create the tables on the real database (or use `vercel env pull` first to grab it)
   - Note the deployed URL (e.g. `https://gridguard-iot.vercel.app`)

**3. Relay → Oracle Cloud (recommended) or Render** — see `server/README.md` for the full
walkthrough, including why Render's free-tier cold starts aren't great for this and how to
set up Oracle's Always Free tier instead (no sleep, no cost, one-time setup).

**4. Wire them together** — in Vercel's env vars, set `NEXT_PUBLIC_WS_URL` to the deployed
relay's `wss://` URL, redeploy.

**5. Give your hardware engineer** the relay's `wss://` URL — see `server/README.md`.

## Design tokens

All colors, radii, and spacing live in `app/globals.css` as CSS variables, mapped onto
Tailwind's `@theme` so classes like `bg-primary-container`, `text-on-surface-variant`, and
`rounded-xl` resolve to the exact values in `DESIGN.md`. Update the variables there if the
palette changes — no need to touch component files.
