---
title: OpenDesign
description: "Local-first design workspace where your own coding agent turns a brief and a design system into prototypes, with desktop apps and an MCP server."
added: 2026-12-06
category: Creative
tags:
- AI
- Design
- Desktop
icon: open-design.svg
mark: OD
repository: https://github.com/nexu-io/open-design
license: Apache-2.0
managedHosting: true
screenshot:
  src: open-design.webp
  alt: "OpenDesign home screen with a prototype prompt box, example prompts and a sidebar of recent projects"
  width: 1280
  height: 806
  credit: "OpenDesign contributors"
  sourceUrl: https://github.com/nexu-io/open-design/blob/main/docs/screenshots/product-tour/home-workspace-2026-09-30-220844.png
  license: Apache-2.0
  captionNote: "The project's own product-tour screenshot in its repository."
---

OpenDesign (the repository is named open-design) is a design workspace
that does not ship its own AI agent. You start with a brief; a coding agent
you already have, such as Claude Code, Codex, Cursor or Hermes, does the
work, guided by a `DESIGN.md` brand file and one of 150 or so bundled design
systems. It produces prototypes and other files, and also runs as an MCP
server so other agents can read your projects.

Before you install: **it needs a model or agent you supply.** You use a
coding-agent CLI on your PATH or paste an API key into its proxy (Anthropic,
OpenAI, Azure, Google, Ollama), so it is not independent of an outside AI
service unless you run a local one. **Some telemetry is always on.** The
README says product analytics and session replay need your consent, but
scrubbed safety and reliability telemetry is always on. **The publisher sells
OpenDesign Cloud and paid credit plans** next to the free app. Linux has no
prebuilt app yet.

The project is about seven months old and very active. Its LICENSE file is
Apache-2.0.

## Quick start

*Researched against OpenDesign's README, license and telemetry notes on
December 6, 2026. We have not installed it, and we did not test what the
always-on telemetry sends.*

### Desktop app

1. Download the macOS (Apple silicon or Intel) or Windows x64 installer from
   [GitHub Releases](https://github.com/nexu-io/open-design/releases).
2. Install and open it. It finds coding-agent CLIs already on your PATH.
3. Type a brief on the home screen. When asked about analytics or session
   replay, decide there; they are consent-gated.

### Run from source (Linux)

You need Node 24 and pnpm 10.33.

1. `git clone https://github.com/nexu-io/open-design.git` and `cd open-design`
2. `corepack enable && pnpm install`
3. `pnpm tools-dev run web` and open the URL it prints.

## First steps

Try one small prototype with a model you already pay for, and check what it
cost before you rely on it. Keep API keys in the app's settings and out of
chat and Git.

## Documentation

- [README](https://github.com/nexu-io/open-design#readme)
- [Telemetry notes](https://github.com/nexu-io/open-design/tree/main/docs/telemetry)
- [License](https://github.com/nexu-io/open-design/blob/main/LICENSE)
