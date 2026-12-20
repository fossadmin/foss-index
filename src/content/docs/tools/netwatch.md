---
title: "NetWatch"
description: "Track local, internet and VPN latency on Windows and save time-stamped reports for troubleshooting."
added: 2026-12-20
category: Networking
tags:
- Networking
- Monitoring
- VPN
- Command line
icon: netwatch.png
mark: "NW"
repository: https://github.com/nks-hub/netwatch
license: MIT
dripsEligible: false
screenshot:
  src: netwatch.webp
  alt: "NetWatch terminal dashboard showing latency for four targets, download and upload bars, and a traceroute status"
  width: 960
  height: 318
  credit: "NKS Hub"
  sourceUrl: https://katalog.nks-hub.cz/katalog-media/ny33nrjl2hnu7diy6fdjqvx6lm/960
  captionNote: "NKS Hub’s published screenshot; measurements are from the project’s example."
---

NetWatch puts gateway, internet, DNS-server and configured VPN reachability measurements in one Windows console. It records samples locally and can turn them into an HTML report. It helps separate symptoms across links; a single test does not establish the cause of an outage.

## Quick start

### Portable Windows executable

1. Get `netwatch.exe` and its configuration asset from [v1.0.0](https://github.com/nks-hub/netwatch/releases/tag/v1.0.0) on Windows 10 or 11. Keep the files in a folder you can write to.
2. Open PowerShell in that folder, run the executable and watch the live dashboard. Press `Ctrl+C` to finish and write the summary.

```powershell
.\netwatch.exe
.\netwatch.exe -report
```

The second command builds a local HTML report from existing logs; it does not start another monitoring session.

## First steps

Start with the targets you actually want to check. Review the [configuration options](https://github.com/nks-hub/netwatch#configuration) before turning on long-running measurements on a metered link. Open `logs\report.html` after generating it and review for private addresses or Wi-Fi names before sharing.

## Documentation

- [Configuration and log output](https://github.com/nks-hub/netwatch#readme)
- [Release and download](https://github.com/nks-hub/netwatch/releases/tag/v1.0.0)
- [Issue tracker](https://github.com/nks-hub/netwatch/issues)
