---
title: "Open Wearables"
description: "A self-hosted platform that brings data from Garmin, Oura, Whoop and other wearables into one API."
added: 2026-12-27
category: Home
tags:
- Self-hosted
- Docker
icon: open-wearables.png
mark: OW
repository: https://github.com/the-momentum/open-wearables
license: MIT
screenshot:
  src: open-wearables.webp
  alt: "Open Wearables developer portal dashboard with user, connection and data point counts from sample data"
  width: 1480
  height: 748
  credit: "Open Wearables"
  sourceUrl: https://openwearables.io/platform/developer-portal
  license: "MIT"
  captionNote: "The project's own developer portal image from openwearables.io. It shows sample data."
---

Open Wearables gives an app one API for health data from several wearable makers, with OAuth tokens kept in your own database. It is built for developers. You register your own developer apps with each provider you want to connect.

## Quick start

*Checked against the project's own pages on December 27, 2026.*

### Docker Compose

```sh
git clone https://github.com/the-momentum/open-wearables.git
cd open-wearables
make init
docker compose up -d
```

`make init` creates the `.env` files and a secret key. Without `make`, follow the [quickstart](https://github.com/the-momentum/open-wearables#readme). The developer portal opens at `http://localhost:3000` and the API docs at `http://localhost:8000/docs`.

Change the default admin password before the first start. This setup builds from source and is meant for development; use the [Docker deployment guide](https://openwearables.io/docs/deployment/docker) for production.

## First steps

Sign in to the developer portal, create an API key and add the credentials for a provider. `make seed` adds sample users if you want to look around first.

Anonymous telemetry is on by default. Set `TELEMETRY_ENABLED=false` or `DO_NOT_TRACK=1` to turn it off. Paid Pro and Enterprise offerings are separate and not part of this listing.

## Documentation

- [Source and README](https://github.com/the-momentum/open-wearables)
- [Documentation](https://openwearables.io/docs/quickstart)
- [MIT license](https://github.com/the-momentum/open-wearables/blob/main/LICENSE)
