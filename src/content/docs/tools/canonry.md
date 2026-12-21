---
title: "Canonry"
description: "Track AI mentions and citations, then compare them with server logs and visits from AI products."
added: 2026-12-20
category: Analytics
tags:
- Self-hosted
- AI
- Analytics
icon: canonry.png
mark: CA
repository: https://github.com/canonry/canonry
license: MIT
dripsEligible: false
screenshot:
  src: canonry.webp
  alt: "Canonry's site map panel with section counts and a graph of linked and unlinked pages"
  width: 1340
  height: 1100
  credit: "Canonry"
  sourceUrl: https://raw.githubusercontent.com/Canonry/canonry/v7.200.0/docs/images/readme/site-health.png
  captionNote: "Publisher's site-readiness example from the v7.200.0 repository."
---

Canonry is a self-hosted tool that tracks where selected AI models mention your brand or cite your pages. Import access logs or connect a supported source to see which pages AI crawlers and assistants fetch and which visits come from AI products. Compare citations and traffic by page over the same period; a crawl, a citation and a visit are different signals. Agent Readiness is a separate check for crawlability and site structure that does not need a model provider. The self-hosted app uses SQLite.

## Quick start

### Node.js and npm

Use a supported Node version from the [package manifest](https://github.com/Canonry/canonry/blob/v7.200.0/packages/canonry/package.json), such as Node 24.22.1 or later in the 24 series. Install the recorded npm release and bootstrap locally.

```sh
npm install -g @canonry/canonry@7.200.0
cnry bootstrap
cnry serve
```

Keep the bootstrap key private. Open `http://127.0.0.1:4100/setup`; follow the [deployment guide](https://docs.canonry.ai/deployment/) before exposing the service on a network.

## First steps

Create a project for a website you control. Run a small Agent Readiness scan first; it doesn't need a provider key. Add a local model in Settings only if you want to try mention tracking, and leave provider integrations you don't need disconnected.

## Documentation

- [Official setup and operating notes](https://docs.canonry.ai/deployment/)
- [Compare crawls, citations and referrals](https://docs.canonry.ai/guides/crawlers-citations-referrals/)
- [Recorded v7.200.0 release](https://github.com/Canonry/canonry/releases/tag/v7.200.0)
- [Source and license](https://github.com/Canonry/canonry)
