---
title: Hermes Agent
description: "A self-managed AI assistant with a terminal interface, local-model connections and optional messaging integrations."
added: 2026-12-12
category: Infrastructure
tags:
- AI agents
- Command line
icon: hermes-agent-mark.svg
mark: HA
iconOriginal: true
repository: https://github.com/NousResearch/hermes-agent
license: MIT
---

Hermes Agent runs on infrastructure you control and can use a local OpenAI-compatible model endpoint, such as Ollama. The assistant can retain context between sessions, so treat its storage as private. Messaging integrations and tool access are optional; remote models and plugged-in services can receive data and may charge for use.

## Quick start

*Checked against upstream documentation on December 12, 2026. We did not install the app or call a model provider for this listing.*

### Official installer

Follow the official installer guide for your operating system. On Linux or macOS, download and inspect the source installer before running it. On Windows follow the official Windows section. Start `hermes` after setup, and use `hermes model` to choose the provider and model you intend to use. See the [upstream setup instructions](https://hermesagent.com/docs/getting-started/installation) and [release notes](https://github.com/NousResearch/hermes-agent/releases/tag/v1.0.2).

## First steps

Use a dedicated non-admin account or a test environment without secrets. Start with terminal chat and no messaging gateway, scheduled jobs or shell access enabled. Review the enabled tools in `hermes tools` before giving it access to real work.

## Documentation

- [Official setup](https://hermesagent.com/docs/getting-started/installation)
- [Model configuration](https://hermesagent.com/docs/user-guide/configuration)
- [Source repository](https://github.com/NousResearch/hermes-agent)
- [Upstream interface screenshot](https://github.com/NousResearch/hermes-agent/blob/07ff4c21706bff404d6de7fc4d7b8bdd932e4e21/apps/desktop/docs/images/classic-landing.png) (opens on GitHub)
