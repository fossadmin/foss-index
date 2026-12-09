---
title: Traccar
description: "Self-hosted GPS tracking server for vehicles, people and assets, with a web map and apps for Android and iOS."
added: 2026-12-06
category: Home automation
tags:
- Self-hosted
- GPS tracking
- Docker
icon: traccar.svg
mark: TR
repository: https://github.com/traccar/traccar
license: Apache-2.0
managedHosting: true
screenshot:
  src: traccar.webp
  alt: "Traccar web app with a device list on the left and a street map showing a tracked device"
  width: 1024
  height: 768
  credit: "Traccar contributors"
  sourceUrl: https://github.com/traccar/traccar/blob/master/.github/screenshot.png
  license: Apache-2.0
  captionNote: "The project's own screenshot from its repository."
---

Traccar is a GPS tracking server. Trackers, car units and the phone apps
report positions to it, and it keeps the history, draws the routes on a map
and sends alerts such as leaving an area or going over a speed limit. It
supports a very wide range of tracker protocols and runs on a small server
at home.

**Traccar also sells managed hosting.** The project offers a hosted service
on top of the open source server: a shared account at $9.95 a month and a
dedicated server at $49.95 a month (traccar.org/pricing). The server code is
Apache-2.0 and you can run all of it yourself for free. The hosted plans are
an option, not a requirement.

## Quick start

*Researched against Traccar's documentation and GitHub release on December 6,
2026. We have not installed Traccar.*

### Docker

You need Docker. This is the command from the Traccar Docker guide:

1. Run it:
   `docker run --name traccar --hostname traccar --detach --restart unless-stopped --publish 80:8082 --publish 5000-5300:5000-5300 --publish 5000-5300:5000-5300/udp traccar/traccar:latest`
2. Open `http://localhost` (port 80 maps to the web app on 8082) and register
   the first account. The first account created becomes the administrator.
3. Point your trackers at the server on one of the ports in the 5000 to 5300
   range that matches the tracker's protocol.

The guide notes that publishing a large port range can be slow with Docker's
default userland proxy; read that note on the Docker page if the container is
slow to start.

### Linux or Windows package

The download page (traccar.org/download) offers zip packages for Linux x64,
Linux ARM and Windows x64. All packages include the server and the web app.
Follow the installation guide for your system.

## First steps

Register the administrator account, add a device with its unique identifier
and point the tracker or the Traccar Client phone app at your server. The
phone app turns a smartphone into a tracker. Put the server behind HTTPS
before you send real positions across the internet, since location history
is sensitive.

## Documentation

- [Docker installation](https://www.traccar.org/docker/)
- [Download](https://www.traccar.org/download/)
- [Managed hosting versus self-hosting](https://www.traccar.org/managed-vs-self-hosted/)
- [License](https://github.com/traccar/traccar/blob/master/LICENSE.txt)
