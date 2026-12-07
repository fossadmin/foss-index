---
title: Nod
description: "Open source personal AI agent from n8n that works across your email, calendar, chat and the web, and asks before it acts for you. Research preview."
added: 2026-12-06
category: Productivity
tags:
- AI
- Desktop
- Automation
icon: nod.svg
mark: ND
repository: https://github.com/n8n-io/nod
license: Apache-2.0
screenshot:
  src: nod.webp
  alt: "Nod chat drafting a Slack reply from a pricing sheet and asking for approval before sending, on a patterned background"
  width: 1280
  height: 766
  credit: "Nod contributors"
  sourceUrl: https://github.com/n8n-io/nod/blob/main/docs/src/assets/readme/approval.webp
  license: Apache-2.0
  captionNote: "A promotional image from the project's README showing an approval step. It is a designed mockup with sample text, not a plain capture of the app."
---

Nod is a personal AI agent from n8n. It runs on your computer, connects to
things like Gmail, Calendar, Slack and Notion, works on real websites, and
asks before it does anything you did not ask for. Typical jobs are chasing an
invoice, writing a call brief each morning or cancelling a trial. You can talk
to it in the app, on Telegram or on WhatsApp.

**It is a research preview.** The project says so, and says its safety check
is a model's judgement, so it can make mistakes. Pick a strong model. The
repository was created in September 2026, which is under our 90-day guide.

Before you install: **usage sharing is on by default** for new owners. It
sends feature use, task types and failures to n8n, and survey answers as you
type them. You can turn it off in Settings, Privacy & data. A separate switch
shares conversation traces; per its docs you choose it during setup. **It needs
a model.** You bring a provider (OpenAI, Anthropic, Google, OpenRouter and
others, billed to you) or a local model such as Ollama. Your requests go to
the service you connect. n8n also sells its own products, and setup offers an
optional email list for them.

## Quick start

*Researched against Nod's README and docs on December 6, 2026. We have not
installed Nod, and did not check that the privacy switch stops all sending.*

### macOS app

You need macOS 14 or later, about 1.8 GB of download space, and a model
connection or a local model.

1. Download the Apple silicon or Intel DMG from the
   [latest release](https://github.com/n8n-io/nod/releases/latest).
2. Open the DMG, drag Nod to Applications, open it, and choose Open when macOS
   warns about an app from the internet.
3. Choose Get started and follow the onboarding. Read the choices about
   conversation traces and usage sharing before you accept.
4. Connect a model under Settings, Models, then connect one app at a time and
   check what Nod asks to do before you approve it.

### Windows and Linux (preview)

A Windows 11 installer and a Linux x64 build are published as previews. See
the [install guide](https://nod.n8n.io/docs/get-started/install-desktop/).

### Run from source

You need Node.js 24.21 or later, pnpm and Docker on macOS or Linux.

1. `git clone https://github.com/n8n-io/nod.git` and `cd nod`
2. `corepack enable`
3. `pnpm start`

## First steps

Start with a read-only task, such as a summary of today's calendar, before you
let it send or change anything. Set a monthly spending limit if you use a paid
model.

## Documentation

- [Install guide](https://nod.n8n.io/docs/get-started/install-desktop/)
- [Privacy and data](https://nod.n8n.io/docs/trust/privacy/)
- [License](https://github.com/n8n-io/nod/blob/main/LICENSE)
