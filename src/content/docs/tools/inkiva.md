---
title: Inkiva
description: "Desktop WYSIWYG Markdown editor for Windows and macOS, a rebranded derivative of MarkText."
added: 2026-12-06
category: Notes
tags:
- Markdown
- Editor
- Desktop
icon: inkiva.png
mark: IK
repository: https://github.com/Bulls1986/Inkiva
license: GPL-3.0
screenshot:
  src: inkiva.webp
  alt: "Inkiva editor window with an outline sidebar and a note titled Inkiva visual baseline with a quote, checklist and table"
  width: 1280
  height: 720
  credit: "Inkiva contributors"
  sourceUrl: https://github.com/Bulls1986/Inkiva/blob/develop/packages/desktop/test/e2e/visual-regression.spec.ts-snapshots/light-main-window-linux.png
  license: GPL-3.0
  captionNote: "A screenshot from the project's own visual-regression tests in its repository (GPL-3.0). It shows the editor with sample text and a Chinese-language menu bar, not our install."
---

Inkiva is a desktop Markdown editor where you write and see formatted text
in the same pane. It has local history snapshots, autosave and recovery, and
checks for updates. Windows x64 and macOS (Intel and Apple Silicon) have
builds. There is no Linux build.

Inkiva is based on MarkText, and the README says so. Its own work is
GPL-3.0, and MarkText's notices are kept in NOTICE.md. The project was
created in September 2026, so it is new. The screenshot above comes from the project's own
test files and shows a Chinese-language interface. The README says packaging and updater are still maturing.

## Quick start

*Researched against Inkiva's README and the v0.7.1 release on December 6,
2026. We have not installed it. Installers are not code-signed as far as we
could tell, so your system may warn you.*

### GitHub Releases

1. Open the [latest release](https://github.com/Bulls1986/Inkiva/releases/latest).
2. Download `inkiva-win-x64-<version>-setup.exe` for Windows,
   `inkiva-mac-arm64-<version>.dmg` for Apple Silicon, or
   `inkiva-mac-x64-<version>.dmg` for Intel Macs.
3. Run the installer, or drag the app to Applications.

### Build from source

You need Node 22.22.2 or newer and pnpm 10 or newer.

1. Clone `https://github.com/Bulls1986/Inkiva.git` and check out `develop`.
2. Run `pnpm install`, then `pnpm run dev`.

## First steps

Open a folder of Markdown files and start typing. The app checks for updates;
we did not inspect what that check sends.

## Documentation

- [README](https://github.com/Bulls1986/Inkiva/tree/develop#readme)
- [License](https://github.com/Bulls1986/Inkiva/blob/develop/LICENSE)
