---
title: OpenCode
description: "An AI coding agent for reading and working on projects from a terminal or desktop app, with your choice of model provider."
added: 2026-12-12
category: Utilities
tags:
- Development
- AI agents
- Command line
icon: opencode-light.svg
iconDark: opencode-dark.svg
iconLink: https://opencode.ai/
repository: https://github.com/anomalyco/opencode
license: MIT
---

OpenCode works in a local project folder. It can explain code and suggest edits, and you can limit what it is allowed to do. It supports a local model through Ollama or an OpenAI-compatible endpoint, as well as remote providers. Remote providers can receive prompts and project context and may require a paid account.

## Quick start

*Checked against upstream documentation on December 12, 2026. We did not install the app or call a model provider for this listing.*

### Official downloads

Download the CLI archive for your operating system from the official release page, or use the official desktop download. Put the CLI on your PATH and start `opencode` in a small test project. See the [upstream setup instructions](https://opencode.ai/docs/) and [release notes](https://github.com/anomalyco/opencode/releases/tag/v2.5.1).

## First steps

For a local model, start Ollama first and select an available model in OpenCode. Before you point it at real work, review its permissions and try a read-only explanation task in a disposable checkout. Review diffs before using any suggested edit.

## Documentation

- [Official setup](https://opencode.ai/docs/)
- [Model configuration](https://opencode.ai/docs/providers/)
- [Source repository](https://github.com/anomalyco/opencode)
- [Upstream interface screenshot](https://github.com/anomalyco/opencode/blob/e3bcfbce2aae1ea83b0ce95cdc381eaa6d6fc0db/services/site/public/v1/docs/assets/lander/screenshot.png) (opens on GitHub)
