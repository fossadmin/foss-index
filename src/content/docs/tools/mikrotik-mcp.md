---
title: "MikroTik MCP"
description: "An MCP server and local dashboard that lets an AI assistant inspect and manage MikroTik RouterOS devices."
added: 2026-12-27
category: Networking
tags:
- AI agents
icon: mikrotik-mcp.svg
mark: MM
repository: https://github.com/mikrotik-mcp/mikrotik-mcp
license: MIT
screenshot:
  src: mikrotik-mcp.webp
  alt: "MikroTik MCP local dashboard overview with call counts, risk chart and recent errors"
  width: 1400
  height: 933
  credit: "MikroTik MCP"
  sourceUrl: https://github.com/mikrotik-mcp/mikrotik-mcp/blob/master/assets/screenshots/web/dashboard-overview.webp
  license: "MIT"
  captionNote: "The project's own dashboard screenshot."
---

MikroTik MCP connects AI assistants to your routers and has a local dashboard for devices and activity. It needs a MikroTik device running RouterOS, which is proprietary, and a login for it.

## Quick start

*Checked against the project's own pages on December 27, 2026.*

### Claude Code and Codex plugin

Install [Bun](https://bun.sh) first. For Claude Code:

```sh
claude plugin marketplace add mikrotik-mcp/mikrotik-mcp
claude plugin install mikrotik-mcp@mikrotik-mcp
```

For Codex:

```sh
codex plugin marketplace add mikrotik-mcp/mikrotik-mcp
codex plugin add mikrotik-mcp@mikrotik-mcp
```

### Bun

For other MCP clients:

```sh
bun add -g @usex/mikrotik-mcp
mikrotik-mcp --help
```

The [README](https://github.com/mikrotik-mcp/mikrotik-mcp#readme) shows the client configuration.

## First steps

Ask your assistant for the MikroTik dashboard link (normally `http://127.0.0.1:9090`), then choose Devices and add your router. Enter credentials only in the dashboard, and use a limited account while you try it.

What your AI model sees can include router configuration. An update check is on by default; `MIKROTIK_DISABLE_UPDATE_CHECK` turns it off.

## Documentation

- [Source and README](https://github.com/mikrotik-mcp/mikrotik-mcp)
- [MIT license](https://github.com/mikrotik-mcp/mikrotik-mcp/blob/master/LICENSE)
