---
title: "Termexo"
description: "A desktop workbench for running several coding agents in terminals and keeping track of their tasks."
added: 2026-12-27
category: Development
tags:
- AI agents
icon: termexo.png
mark: TX
repository: https://github.com/gemron/Termexo
license: MIT
screenshot:
  src: termexo.webp
  alt: "Termexo Remote Hosts panel listing a Linux host with buttons to install a coding agent"
  width: 830
  height: 416
  credit: "Termexo"
  sourceUrl: https://github.com/gemron/Termexo/blob/main/website/assets/remote-hosts-v0.22.0-en.png
  license: "MIT"
  captionNote: "The project's own English screenshot of remote hosts in version 0.22.0. Newer releases may look different."
---

Termexo runs coding agents such as Claude Code, Codex and OpenCode in terminals side by side and shows the status of their tasks. It does not include a model subscription, so you bring your own agent CLIs and model access.

## Quick start

*Checked against the project's own pages on December 27, 2026.*

### Download installer

Get the latest stable build from the [releases page](https://github.com/gemron/Termexo/releases/latest): EXE or MSI for Windows, DMG for Apple silicon or Intel Macs, or a Debian package for Linux (x64 or ARM64).

The project says Windows code signing is still awaiting approval, and Mac builds are ad-hoc signed and not notarized, so macOS may require you to allow the app under Privacy & Security.

### npm and Node.js

With Node.js 18.18 or newer:

```sh
npx termexo@latest
```

The [npm installation guide](https://github.com/gemron/Termexo/blob/main/packages/termexo/README.md) lists the Linux system libraries you need first.

## First steps

Create a workspace for a project folder, then start a terminal with an agent you have installed and signed in to. MCP control is off by default.

By default the app checks for updates and fetches a model list from models.dev.

## Documentation

- [Source and README](https://github.com/gemron/Termexo)
- [MIT license](https://github.com/gemron/Termexo/blob/main/LICENSE)
