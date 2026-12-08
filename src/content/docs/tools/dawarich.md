---
title: Dawarich
description: "Self-hosted location history tracker and map, a replacement for Google Timeline, with iOS and Android tracking apps."
added: 2026-12-07
category: Home automation
tags:
- Self-hosted
- Location history
- Docker
icon: dawarich.png
mark: DA
repository: https://github.com/Freika/dawarich
license: AGPL-3.0
managedHosting: true
screenshot:
  src: dawarich.webp
  alt: "Dawarich map page showing a year of recorded routes drawn over a street map of Berlin"
  width: 1280
  height: 719
  credit: "Dawarich contributors"
  sourceUrl: https://github.com/Freika/dawarich/blob/master/screenshots/map.png
  license: AGPL-3.0
  captionNote: "The project's own screenshot from its repository. It shows an older version of the interface (1.8.0 in the corner); the current release is 1.24.0."
---

Dawarich keeps your location history on a server you run. A phone app or
another tracker sends your positions to it, and it draws them on a map, adds
up trips, places and countries visited, and can share your location with
family members you invite. It can also import your history from Google Maps
Timeline, OwnTracks, GPX and GeoJSON files, and it links to Immich and
PhotoPrism for geotagged photos.

**Dawarich also sells a managed version.** The project runs Dawarich Cloud, a
hosted service with paid plans starting at 5 euros a month (Lite) and 10 euros
a month (Pro) as listed on dawarich.app/pricing. Some features are listed only on
the paid Cloud plans, such as the 3D globe view. The server code is AGPL-3.0
and you can run it yourself for free. The Cloud plans are an option, not a
requirement.

**What leaves your server.** The map background is vector tiles, and the
default tile source in the code is `tyles.dwri.xyz`, so your browser requests
map tiles from that host while you look at the map. The code also has an
option to use your own tile URL. Place names come from a reverse-geocoding
service only if you set one up (Photon, Geoapify, Nominatim or LocationIQ);
with none set, nothing is sent for place lookups. If you point it at a public
service, that service sees the coordinates you look up. On a self-hosted
install, the usage-analytics and error-reporting code is switched off unless
you set its keys yourself. We read that in the source and did not watch the
network traffic. Dawarich may offer a "What's New" widget that loads from a
third-party host; on self-hosted installs it asks once and respects your
answer.

**Change the defaults.** The README and docs list a demo login
(`demo@dawarich.app` with the password `safepassword`) and the compose file
ships with a placeholder `SECRET_KEY_BASE` and the database password
`password`. Change all three before you put it on a network. The README also
says not to update automatically and to read the release notes first, because
the project is under active development with breaking changes.

## Quick start

*Researched against Dawarich's README, documentation, source code at release
1.24.0 and Cloud pricing page on December 7, 2026. We have not installed
Dawarich.*

### Docker Compose

You need a server on AMD64 or ARM64 with Docker and Docker Compose and about
2 GB of RAM. The project says Docker is currently the only supported way to
install it.

1. Copy the `docker-compose.yml` from the
   [self-hosting guide](https://dawarich.app/docs/intro) (or `docker/docker-compose.yml` in the repository)
   to a folder on your server.
2. Set your own `SECRET_KEY_BASE` (the docs suggest `openssl rand -hex 64`)
   and a database password, and add the host names you will use to
   `APPLICATION_HOSTS`.
3. Start it: `docker compose up -d`
4. Open `http://localhost:3000` (or your server's address on port 3000) and
   sign in with the demo login, then change it in the account settings.

You should end up with three containers: `dawarich_app`, `dawarich_db`
(PostGIS) and `dawarich_redis`.

### Synology and UGREEN NAS

The docs link community guides by Marius Hosting for both.

## First steps

Install the Dawarich app for [iOS](https://dawarich.app/docs/dawarich-for-ios/)
or [Android](https://dawarich.app/docs/dawarich-for-android/), choose the
self-hosted option and connect it with the server address and the API key from
Account, API access in the web app. Use HTTPS before you send real positions
over the internet, since location history is sensitive. Back up your data
before each update.

## Documentation

- [Self-hosting guide](https://dawarich.app/docs/intro)
- [Environment variables](https://dawarich.app/docs/self-hosting/environment-variables/)
- [Dawarich Cloud pricing](https://dawarich.app/pricing)
- [License](https://github.com/Freika/dawarich/blob/master/LICENSE)
