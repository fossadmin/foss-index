---
title: "Busabase"
description: "A local database and document workspace that people and AI agents share, with review before changes merge."
added: 2026-12-27
category: Productivity
tags:
- Self-hosted
- Docker
- Local-first
- AI agents
icon: busabase.svg
mark: BB
repository: https://github.com/busabase/busabase
license: MIT
funding:
  githubSponsors: https://github.com/sponsors/busabase
screenshot:
  src: busabase.webp
  alt: "Busabase table of posts with titles, cover images and body text in the local workspace"
  width: 1332
  height: 896
  credit: "Busabase"
  sourceUrl: https://github.com/busabase/busabase/blob/main/apps/busabase/public/assets/readme/busabase-base-table.webp
  license: "MIT"
  captionNote: "The project's own screenshot with its demo data."
---

Busabase keeps tables and documents on your computer and lets coding agents read and propose changes to them. This listing covers the local open-source edition. Busabase Cloud is a separate hosted product.

## Quick start

*Checked against the project's own pages on December 27, 2026.*

### Docker

```sh
docker run --rm -p 127.0.0.1:15419:15419 -v ~/.busabase/data:/data busabase/busabase
```

Then open `http://localhost:15419/dashboard/local`.

### npm and Node.js

```sh
npx -y busabase@latest server
```

Then open `http://localhost:15419/dashboard/local`. It starts with an embedded database and a demo workspace.

## First steps

Look through the demo workspace, then point an agent at the setup skill it serves at `http://localhost:15419/SETUP_SKILL.md`. Read it before you let an agent follow it, and keep merge approval with yourself until you trust the workflow.

## Documentation

- [Source and README](https://github.com/busabase/busabase)
- [MIT license](https://github.com/busabase/busabase/blob/main/LICENSE)
