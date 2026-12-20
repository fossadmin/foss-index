---
title: "EdgeDepth Terminal"
description: "Browser-based crypto order-book and trade analysis with live market data and local replay."
added: 2026-12-20
category: Finance
tags:
- Self-hosted
- Docker
- Analytics
icon: edgedepth-terminal.png
mark: ED
repository: https://github.com/edgedepthhq/edgedepth-terminal
license: AGPL-3.0
managedHosting: true
screenshot:
  src: edgedepth-terminal.webp
  alt: "TUT/USDT replay with a depth heatmap, trade bubbles, order-book ladder and cumulative volume delta chart"
  width: 1600
  height: 1000
  credit: "EdgeDepth Terminal"
  sourceUrl: https://github.com/edgedepthhq/edgedepth-terminal/blob/b4522414e58f9cf61b02d157dd62a348c61ff8f7/assets/oss-realtime-20261018.png
  captionNote: "Upstream capture from October 18, 2026, shipped with v0.6.0. It shows a real TUT/USDT recording paused during local replay. No separate screenshot license is stated at the source."
---

EdgeDepth Terminal shows the order book alongside executed trades, with a heatmap, trade bubbles and volume charts. Replay works locally with a compatible `.edpack` you host or have cached; for live data, a separate open-source community gateway connects to Binance's public feed. Neither route needs a paid EdgeDepth account. This is for analysis and replay, not order execution.

## Quick start

### Docker Compose

1. Install Git and Docker with Compose. Upstream tested Compose on Linux and Windows; use a current Chrome or Firefox browser. Review the published `docker-compose.yml` before starting: it publishes both terminal and gateway ports on the host.
2. Follow the [official setup guide](https://github.com/edgedepthhq/edgedepth-terminal/blob/v0.6.0/docs/SETUP.md):

   ```bash
   git clone https://github.com/edgedepthhq/edgedepth-terminal.git
   cd edgedepth-terminal
   docker compose up
   ```

3. Open [localhost:8080](http://localhost:8080). Compose starts both the terminal and the [MIT-licensed community gateway](https://github.com/edgedepthhq/edgedepth-gateway). The gateway reaches Binance's public futures feed from your machine; exchange access varies by region. Server-derived analytics such as VPIN are not included with the local gateway.

## First steps

Open **Replay → Replay Library**, choose a recording and use the playhead to compare trades with resting depth. The library fetches files from `replays.edgedepth.com`; playback happens in the terminal, but fetching an uncached recording needs a network connection. For bring-your-own replay, follow the [pack guide](https://github.com/edgedepthhq/edgedepth-terminal/blob/v0.6.0/docs/EDPACK.md) to point the terminal at a compatible pack you host. There is no public pack exporter. The upstream CSV/Parquet adapter or a custom feed can show your data without making a replay pack.

## Documentation

- [Setup, pinning and troubleshooting](https://github.com/edgedepthhq/edgedepth-terminal/blob/v0.6.0/docs/SETUP.md)
- [Replay pack format and hosting](https://github.com/edgedepthhq/edgedepth-terminal/blob/v0.6.0/docs/EDPACK.md)
- [Live and bring-your-own data sources](https://github.com/edgedepthhq/edgedepth-terminal/blob/v0.6.0/docs/DATA_SOURCES.md)
