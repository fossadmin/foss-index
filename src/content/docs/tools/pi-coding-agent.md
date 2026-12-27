---
title: Pi coding agent
description: "A terminal coding agent with extensions and selectable local or hosted models."
added: 2026-12-12
category: Utilities
tags:
- Development
- AI agents
- Command line
icon: pi-light.svg
iconDark: pi-dark.svg
iconLink: https://pi.dev/
repository: https://github.com/earendil-works/pi
license: MIT
---

Pi is a terminal coding agent for working in a project folder. It supports extensions, themes and prompt templates, but does not need an extension for ordinary use. It can use a local model through a compatible endpoint or connect to a hosted provider. Only load extensions you trust: they run code in the agent process.

## Quick start

*Checked against upstream documentation on December 12, 2026. We did not install the app or call a model provider for this listing.*

### Release download or npm

Use the official release archive for your operating system. Alternatively, with Node.js 22.19 or newer, upstream documents `npm install -g --ignore-scripts @earendil-works/pi-coding-agent`. Start `pi` in a small test project. See the [upstream setup instructions](https://github.com/earendil-works/pi/tree/main/packages/coding-agent) and [release notes](https://github.com/earendil-works/pi/releases/tag/v1.10.0).

## First steps

Choose a model with `/model`. For a local compatible endpoint, follow the models guide; use `/login` only for a provider you intend to connect. Start in a disposable checkout without secrets and review any proposed changes before keeping them.

## Documentation

- [Official setup](https://github.com/earendil-works/pi/tree/main/packages/coding-agent)
- [Model configuration](https://github.com/earendil-works/pi/blob/main/packages/coding-agent/docs/models.md)
- [Source repository](https://github.com/earendil-works/pi)
- [Upstream interface screenshot](https://github.com/earendil-works/pi/blob/cd45ff1aa1503fd238f47768104e7c5d9e7eb3f5/packages/coding-agent/docs/images/interactive-mode.png) (opens on GitHub)
