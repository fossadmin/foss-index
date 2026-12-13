---
title: Telemetry Tracker
description: Self-hosted error tracking, event and session analytics with a dashboard, API keys, alert rules and SDKs for JavaScript, Node and React Native.
added: 2026-12-09
category: Monitoring
tags:
- Self-hosted
- Docker
- Error tracking
- Open core
icon: telemetry-tracker.svg
mark: TT
repository: https://github.com/Telemetry-Tracker/telemetry-tracker
license: MIT
managedHosting: true
screenshot:
  src: telemetry-tracker.webp
  alt: "Telemetry Tracker dashboard overview with error, event and session counts, an events chart, top error types and recent releases"
  width: 1024
  height: 682
  credit: Telemetry Tracker
  own: false
  sourceUrl: https://github.com/Telemetry-Tracker/telemetry-tracker/blob/HEAD/apps/dashboard/public/screenshot-dashboard-light.png
  captionNote: "The project's own marketing screenshot of its dashboard, not our install. It uses sample data and shows hosted-service panels, such as a Pro plan card, and menu items marked Coming soon."
---

Telemetry Tracker collects errors, custom events and sessions from your apps and
shows them in a web dashboard. It is a small self-hosted alternative to tools
like Sentry. The README lists error grouping, events, sessions, performance and
Web Vitals, releases, source maps, API keys, organizations and projects, and
alert rules that notify by in-app message, email, webhook, Slack, Discord,
Microsoft Teams or Telegram. SDKs exist for plain JavaScript, Vue, Next.js,
Node and NestJS, Nuxt and React Native.

**There is a hosted service too.** The same project is sold as a cloud service
at telemetry-tracker.com with free, Pro and Business plans billed in euros
through Stripe, and the code in this repository includes the billing and
affiliate code for it. The name and logo are trademarks of Tacko, and
[TRADEMARK.md](https://github.com/Telemetry-Tracker/telemetry-tracker/blob/HEAD/TRADEMARK.md)
says you may not sell a multi-tenant hosted service under the Telemetry Tracker
name without written permission. The code itself is MIT. Self-hosting needs no
account with the publisher.

**What it sends out.** The project says the self-hosted stack makes no outbound
calls of its own. Email (Resend), Stripe, Sentry, Google Analytics and webhook
alerts connect out only when you configure them, and the dashboard images are
built with Next.js telemetry turned off. We did not check this on a running
install. One exception the project names: the Vite source-map plugin uploads to
the hosted API unless you set `baseApiUrl`.

**How it is written.** The repository's contributor list includes coding-agent
accounts (cursoragent and cursor[bot]) next to the main maintainer, and the
contributing guide describes AI code review with Cursor Bugbot. Treat it as a
young project: the repository was created in March 2026, the release recorded here is
[v1.22.42](https://github.com/Telemetry-Tracker/telemetry-tracker/releases/tag/v1.22.42)
(December 11, 2026).

## Quick start

*Researched against upstream documentation on December 9, 2026. We did not install or run Telemetry Tracker for this listing, so every step below comes from the project's own documentation, not from our own test.*

### Docker Compose

You need Docker with Compose v2.20 or newer and about 5 GB of free disk for the
build. The images are built locally from source; the project publishes no
prebuilt images yet. Its own measured cold start was about four minutes on an
8 vCPU server, and the three containers used about 261 MiB of memory at idle.

1. Get the code and open the self-host folder:
   `git clone https://github.com/Telemetry-Tracker/telemetry-tracker.git`, then
   `cd telemetry-tracker/selfhost`
2. Copy the settings file: `cp .env.example .env`
3. Fill in `POSTGRES_PASSWORD`, `CHECKIN_ENCRYPTION_KEY` and
   `DASHBOARD_API_SECRET`, each with `openssl rand -hex 32`. The stack refuses
   to start until all three are set. Keep `CHECKIN_ENCRYPTION_KEY` with your
   database backups.
4. Start it: `docker compose up -d`
5. Open `http://localhost:3000` and register. The first account can always sign
   up; after that signup is invite-only unless you set
   `TELEMETRY_ALLOW_REGISTRATION=true`.
6. Create an organization, a project and an API key (it starts with `tt_live_`,
   copy it once), then point an SDK at `http://localhost:3001` with that key.

The dashboard and API listen on `127.0.0.1` only. Put a TLS reverse proxy in
front, or set `BIND_ADDRESS=0.0.0.0` to listen on every interface over plain
HTTP. Postgres is not published outside the Compose network. Scheduled alert
rules and check-ins need an extra worker: `docker compose --profile jobs up -d`.
To upgrade, run `git pull && docker compose up -d --build`; database migrations
run when the API starts.

## First steps

- Add the SDK for your stack, for example `pnpm add @telemetry-tracker/core`,
  and call `init` with your `ingestUrl`, app name and API key. The SDK has no
  default server, so it sends only where you point it.
- Check the Events or Errors page for your first events.
- Set up an alert rule and a destination if you want to be notified.
- Back up the Postgres volume and your `.env` before you update.

## Documentation

- [Self-hosting guide](https://github.com/Telemetry-Tracker/telemetry-tracker/blob/HEAD/DEPLOYMENT.md)
- [SDK guides](https://github.com/Telemetry-Tracker/telemetry-tracker/tree/HEAD/docs)
- [Contributing](https://github.com/Telemetry-Tracker/telemetry-tracker/blob/HEAD/CONTRIBUTING.md)
- [License](https://github.com/Telemetry-Tracker/telemetry-tracker/blob/HEAD/LICENSE)
