---
title: Codex Quota Overlay
description: Open-source companion for OpenAI Codex desktop that keeps quota, reset times and usage forecasts beside the conversation title.
added: 2026-11-30
category: Development
tags:
- Windows
- macOS
- AI tooling
mark: CQ
icon: codex-quota-overlay.svg
repository: https://github.com/cpys/codex-quota-overlay
license: MIT
dripsEligible: false
managedHosting: false
screenshot:
  src: codex-quota-overlay.webp
  alt: "Codex desktop window with the Codex Quota Overlay pill beside the conversation title, showing remaining quota, reset time and reset credits"
  width: 1697
  height: 927
  credit: Codex Quota Overlay
  sourceUrl: https://github.com/cpys/codex-quota-overlay/blob/337bab9af5c813175e8f7f6508a675a1a4f78b19/docs/images/preview.png
  license: MIT
  captionNote: "Project-published preview image. The Codex app UI shown is in Chinese; the overlay pill reads: 69% remaining, reset time, one reset credit and its expiry."
---

Codex Quota Overlay is a desktop companion for people who use OpenAI's
Codex desktop app. It keeps the current quota beside the conversation
title and turns the same local data into a Quota Center with pace,
forecast, history and activity views. The click-through overlay appears
only while Codex is active and never takes focus.

**Requires OpenAI Codex desktop (proprietary).** This tool is open
source; the application it accompanies is not. It is listed for readers
who already have to use Codex desktop and want an open-source,
local-only way to see their quota. There is no Linux build because no
Codex Desktop app exists for Linux.

It reads the documented local Codex App Server `account/rateLimits/read`
and `account/usage/read` methods only. It does not capture screenshots,
read conversation content or browser cookies, or consume reset credits.
Trend samples stay in memory unless you opt into persistence, and the
optional anonymous heartbeat is unconfigured unless you turn it on.
Quota data requires a ChatGPT-managed Codex sign-in; API-key-only setups
may not expose it.

## Quick start

*Checked against the project's README on November 29, 2026. Not tested
by us: it needs Windows and the Codex desktop app.*

Version 0.4.0 is distributed for Windows 10/11 x64 only. macOS support
exists in the source tree and CI validation but is not a released build.

### Windows

1. Open the project's [GitHub Releases](https://github.com/cpys/codex-quota-overlay/releases)
   and download `CodexQuotaOverlay-Windows-Setup-<version>-x64.exe`.
2. Run the installer and launch the app. Its icon stays in the
   notification area.
3. With Codex desktop running and signed in, the overlay appears beside
   the conversation title. Open the Quota Center from the tray icon for
   pace, forecast and history.

A portable ZIP (`CodexQuotaOverlay-Windows-Portable-<version>-x64.zip`)
can be extracted to a stable folder instead of installing.

## Why it's listed

Readers are sometimes required to use a proprietary tool. An open-source
companion that adds quota visibility without sending their data anywhere
is still worth discovering, as long as the dependency is stated plainly -
which is why it leads this page.

## Documentation

- [Project README and feature list](https://github.com/cpys/codex-quota-overlay#readme)
- [Releases (Windows installer and portable ZIP)](https://github.com/cpys/codex-quota-overlay/releases)
- [Privacy notes](https://github.com/cpys/codex-quota-overlay/blob/main/PRIVACY.md)
- [Project source](https://github.com/cpys/codex-quota-overlay)
