---
title: "Proxy Workbench"
description: "A VPN and proxy app that finds and tests free servers run by strangers, for desktop and Android."
added: 2026-12-27
category: Networking
tags:
- VPN
- Privacy
icon: proxy-workbench.png
mark: PW
repository: https://github.com/DavidVoitenko/proxy-workbench
license: AGPL-3.0
funding:
  githubSponsors: https://github.com/sponsors/DavidVoitenko
screenshot:
  src: proxy-workbench.webp
  alt: "Three phone screens showing Proxy Workbench off, finding a server and connected"
  width: 1600
  height: 987
  credit: "Proxy Workbench"
  sourceUrl: https://github.com/DavidVoitenko/proxy-workbench/blob/main/docs/assets/readme/en/vpn.webp
  license: "AGPL-3.0"
  captionNote: "The project's own images of its Android app."
---

Proxy Workbench finds public proxies and VPN servers, checks which ones work and connects through them. It can also use a proxy or server you bought or rent.

**Safety warning:** in VPN mode with free servers, your traffic goes through strangers' machines. Their owners can see which sites you open and can read or change anything that is not HTTPS. Do not send passwords or payment details that way.

## Quick start

*Checked against the project's own pages on December 27, 2026.*

### Download

Get the build for Windows, macOS, Linux or Android from the [latest release](https://github.com/DavidVoitenko/proxy-workbench/releases/latest). The builds are not code signed, so your system may warn you. GitHub attests the files, and you can check one with:

```sh
gh attestation verify FILE --repo DavidVoitenko/proxy-workbench
```

## First steps

Read [the privacy notes](https://github.com/DavidVoitenko/proxy-workbench/blob/main/docs/privacy.md) first. Then open the app and press Connect, or use Check to test proxies for one site.

The project says it collects no usage statistics or crash reports. It checks for updates daily; `PROXY_WORKBENCH_UPDATES=off` turns that off.

## Documentation

- [Source and README](https://github.com/DavidVoitenko/proxy-workbench)
- [Privacy notes](https://github.com/DavidVoitenko/proxy-workbench/blob/main/docs/privacy.md)
- [AGPL-3.0 license](https://github.com/DavidVoitenko/proxy-workbench/blob/main/LICENSE)
