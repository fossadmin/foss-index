---
title: Frigate
description: "Self-hosted network video recorder with local AI object detection for IP cameras."
added: 2026-12-06
category: Home automation
tags:
- Self-hosted
- Cameras
- Docker
icon: frigate.svg
mark: FR
repository: https://github.com/blakeblackshear/frigate
license: MIT
screenshot:
  src: frigate.webp
  alt: "Frigate mobile web interface showing live camera tiles for a backyard and a front door"
  width: 1078
  height: 1890
  credit: "Frigate contributors"
  sourceUrl: https://github.com/blakeblackshear/frigate/blob/dev/docs/static/img/home-ui.png
  license: MIT
  captionNote: "The project's own documentation screenshot of the home view."
---

Frigate is a network video recorder for IP cameras with object detection
that runs on your own hardware. It watches camera streams, detects people,
cars and animals locally, records clips around events and lets you search
and review them. It integrates with Home Assistant over MQTT. A Coral or
other accelerator helps with many cameras, but is not required for a few.

**Frigate+ is an optional paid service.** The project sells Frigate+, a
subscription for models trained on user-submitted images. You do not need it
to run Frigate. The "Frigate" name and logo are trademarks of Frigate, Inc.
and are not covered by the MIT license, which applies to the code.

**Check the outbound settings.** In the configuration we read, anonymous
usage analytics are off by default and nothing is sent until you turn them
on. The version check is on by default: Frigate makes an outbound request to
see if a newer version exists. You can turn it off with
`telemetry: version_check: false`.

## Quick start

*Researched against Frigate's documentation, configuration source and GitHub
release on December 6, 2026. We have not installed Frigate.*

### Docker Compose

Docker Compose is the recommended route in the official docs. You need a
machine that can decode your camera streams.

1. Create a `docker-compose.yml` from the example in the
   [installation guide](https://docs.frigate.video/frigate/installation/).
   Mount a `/config` volume and a storage path for recordings, and set
   `shm_size` for your camera count as the guide explains.
2. Write a `config/config.yml` with your camera stream URLs.
3. Start it with `docker compose up -d`.
4. Open `https://your-server:8971`. This is the authenticated interface.
   Port 5000 is unauthenticated and meant only for other containers; do not
   expose it.

## First steps

Add one camera, check the live view, then set the objects you care about and
a retention time. Frigate is heavy on CPU and disk; start with one camera and
watch the load.

## Documentation

- [Installation](https://docs.frigate.video/frigate/installation/)
- [Configuration reference](https://docs.frigate.video/configuration/advanced/reference/)
- [License](https://github.com/blakeblackshear/frigate/blob/dev/LICENSE)
