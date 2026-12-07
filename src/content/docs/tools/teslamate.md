---
title: TeslaMate
description: "Self-hosted data logger for your Tesla with Grafana dashboards for drives, charging, efficiency and battery health."
added: 2026-12-06
category: Home automation
tags:
- Self-hosted
- Cars
- Docker
icon: teslamate.svg
mark: TM
repository: https://github.com/teslamate-org/teslamate
license: AGPL-3.0-or-later
screenshot:
  src: teslamate.webp
  alt: "TeslaMate Grafana overview dashboard with battery level, range, odometer, firmware and state timeline panels"
  width: 1280
  height: 720
  credit: "TeslaMate contributors"
  sourceUrl: https://github.com/teslamate-org/teslamate/blob/main/website/static/screenshots/overview.png
  license: AGPL-3.0
  captionNote: "The project's own docs screenshot of its Grafana overview dashboard."
---

TeslaMate runs next to your Tesla account and logs what the car does:
every drive, charge and idle period, with maps, efficiency, battery
degradation and vampire drain in Grafana dashboards. The data stays in a
database you run. It is for Tesla owners who want their own history instead
of the figures the app shows.

**It needs your Tesla account.** TeslaMate talks to Tesla's servers with an
API token you sign in for, so it is not independent of the carmaker's
service. It also has no login of its own: the web interface and the
Mosquitto broker in the standard setup have no authentication, so keep it on
a home network or behind a reverse proxy you control. The project's README
warns about fake forks and app store clones; use the official repository.

## Quick start

*Researched against TeslaMate's documentation and GitHub release on
December 6, 2026. We have not installed TeslaMate.*

### Docker Compose

You need Docker and Docker Compose.

1. Create a folder and save the `docker-compose.yml` from the
   [Docker installation guide](https://docs.teslamate.org/docs/installation/docker/).
2. In that file, set your own `ENCRYPTION_KEY` (it encrypts your Tesla
   tokens) and your own database passwords instead of the examples.
3. Start it with `docker compose up -d`.
4. Open `http://your-server:4000` to sign in with your Tesla account, and
   `http://your-server:3000` for Grafana.

## First steps

Sign in at port 4000, then open the Grafana dashboards on port 3000. Data
starts building from the moment it is connected, so the dashboards fill up
over days. Do not expose ports 4000, 3000 or 1883 to the internet as they
are.

## Documentation

- [Docker installation guide](https://docs.teslamate.org/docs/installation/docker/)
- [TeslaMate documentation](https://docs.teslamate.org/)
- [License](https://github.com/teslamate-org/teslamate/blob/main/LICENSE)
