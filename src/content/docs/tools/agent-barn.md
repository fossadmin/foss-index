---
title: Agent Barn
description: "Self-hosted control plane that runs AI agents in Slack, Teams, Telegram and Discord, with per-agent costs and audit trails."
added: 2026-12-06
category: Infrastructure
tags:
- Self-hosted
- AI agents
- Kubernetes
icon: agent-barn.png
mark: AB
repository: https://github.com/aai-labs/agent-barn
license: Apache-2.0
managedHosting: true
screenshot:
  src: agent-barn.webp
  alt: "Agent Barn workflow run view showing two completed steps and a final summary"
  width: 1280
  height: 800
  credit: "Agent Barn contributors"
  sourceUrl: https://github.com/aai-labs/agent-barn/blob/main/docs/features/agent-workflows/evidence/af-389/05-completed.png
  license: Apache-2.0
  captionNote: "The project's own screenshot, which it says uses synthetic test data."
---

Agent Barn runs AI agents for a team. You connect agents to Slack,
Microsoft Teams, Telegram or Discord, give each a role, a model and tool
access, and watch activity and cost per agent. It is built for Kubernetes
(OpenClaw and Hermes agents), and the local quick start runs a small k3d
cluster in Docker.

Four things to know first:

- **Analytics are on by default.** Installs send usage events to Agent
  Barn's PostHog project in the EU: things like agents being created or
  started, sign-ins, and hourly message counts, tied to random IDs and a name
  for your install (your web host). The README says no prompts, message
  content, credentials or emails are sent.
- **To turn it off,** set `ANALYTICS_ENABLED=false` in `.env` (local) or
  `.env.deploy` (Kubernetes) and restart. We read the code: with the switch
  off, both the event sender and the hourly message-count job return before
  sending anything. We did not run it to watch the network.
- **The publisher sells managed plans** and pilots at agentbarn.dev/pricing.
  The self-hosted version is the open one; it is not a trial.
- **It needs a third-party model service.** Agent model calls go through
  OpenRouter, so you need an OpenRouter API key and account. It is not
  independent of an outside service.

## Quick start

*Researched against Agent Barn's README and code on December 6, 2026. We have
not installed it; this is a large stack.*

### Docker Compose (local)

You need Git, Docker with Compose v2.24 or newer, bash, kubectl, uv, OpenSSL
and curl, and free ports 3000, 5432, 7070 and 8000 to 8004.

1. Clone `https://github.com/aai-labs/agent-barn.git` and `cd agent-barn`.
2. Copy `.env.spec` to `.env` and fill it in as the README's table says. Make
   your own database password, signing key, admin password and the three
   generated keys. Keep `.env` out of Git and never paste its values into chat.
3. Add `ANALYTICS_ENABLED=false` to `.env` if you want analytics off.
4. Run `./run.sh` and wait for it to finish.
5. Open `http://localhost:3000`, sign in with the admin account from `.env`,
   and add your OpenRouter key under Platform Admin settings if it is not in `.env`.

## First steps

Hire a first agent from a template and connect one chat app. Keep the stack
on localhost until you have read the README's deployment section.

## Documentation

- [README](https://github.com/aai-labs/agent-barn#readme)
- [Usage analytics](https://github.com/aai-labs/agent-barn/blob/main/docs/features/product-analytics.md)
- [License](https://github.com/aai-labs/agent-barn/blob/main/LICENSE)
