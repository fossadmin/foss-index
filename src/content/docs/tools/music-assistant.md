---
title: Music Assistant
description: "Self-hosted music library and player manager that plays your files and streaming accounts on speakers around the house."
added: 2026-12-06
category: Home automation
tags:
- Self-hosted
- Music
- Docker
icon: music-assistant.svg
mark: MA
repository: https://github.com/music-assistant/server
license: Apache-2.0
screenshot:
  src: music-assistant.webp
  alt: "Music Assistant home screen with recommendation rows of albums and artists"
  width: 1280
  height: 662
  credit: "Music Assistant contributors"
  sourceUrl: https://github.com/music-assistant/music-assistant.io/blob/main/public/assets/screenshots/homescreen.png
  license: Apache-2.0
  captionNote: "The project's own documentation screenshot (its docs repository is Apache-2.0)."
---

Music Assistant brings your local music files and your streaming
accounts into one library, then plays them on the speakers you already
have: Chromecast, AirPlay, Sonos, DLNA, Snapcast and others, with synced
groups. It is built by the Open Home Foundation and fits best next to Home
Assistant, but it also runs on its own.

**Some streaming sources need your own paid account.** Services such as
Spotify or Tidal need a subscription of yours. The server's README also says
the service credentials bundled in the code are only licensed for official
builds, and that third-party packages are unsupported. Local files and
internet radio work without any account.

## Quick start

*Researched against Music Assistant's documentation and GitHub release on
December 6, 2026. We have not installed it.*

### Docker

You need a 64-bit host with at least 2 GB of RAM on the same network as your
players, because discovery uses the local network.

1. Use the official image `ghcr.io/music-assistant/server`.
2. Run it with host networking and a data volume mounted at `/data`. The
   [installation page](https://www.music-assistant.io/installation/) has a
   ready Compose file.
3. Open the web interface on port 8095 and add providers (music sources)
   and players in the settings.

### Home Assistant app

If you already run Home Assistant, install Music Assistant as a Home
Assistant app from the same installation page. That is the other supported
route.

## First steps

Add one music provider, such as a local folder or a streaming account, let
it sync, then pick a player from the speaker menu and play something.

## Documentation

- [Installation](https://www.music-assistant.io/installation/)
- [Server repository](https://github.com/music-assistant/server)
- [License](https://github.com/music-assistant/server/blob/dev/LICENSE)
