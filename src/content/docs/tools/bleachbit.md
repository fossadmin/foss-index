---
title: BleachBit
description: Open-source system cleaner for Windows and Linux - junk files, browser traces and secure deletion, with a preview of every file before anything is removed.
added: 2026-11-30
category: Security
tags:
- Privacy
- Desktop
icon: bleachbit.svg
mark: BB
repository: https://github.com/bleachbit/bleachbit
license: GPL-3.0
funding:
  githubSponsors: https://github.com/sponsors/az0
  custom:
  - label: Contribute page
    url: https://www.bleachbit.org/contribute
managedHosting: false
screenshot:
  src: bleachbit.webp
  alt: "BleachBit 5.1.1 on Windows 11 showing the cleaner tree with per-item sizes and a preview listing the exact files and registry keys selected for deletion"
  width: 968
  height: 566
  credit: BleachBit project
  sourceUrl: https://docs.bleachbit.org/images/bleachbit_5_1_1_main_window_windows_11.png
  license: "GPL-3.0"
  version: "5.1.1"
  captionNote: "The project's official screenshot of BleachBit 5.1.1 on Windows 11 - its newest published screenshot; the current release is v6.0.6. The preview-before-delete workflow shown is the point."
---

BleachBit cleans junk files and private traces from Windows and Linux
machines: browser caches, cookies and history, temporary files, logs,
thumbnails and the leftovers of thousands of applications, each
described by an open CleanerML definition. Everything is a checkbox
with a size next to it, and the Preview button lists every file and
registry key it would touch before you delete anything.

Beyond tidying, it can shred individual files and wipe free disk space
so deleted data is harder to recover, and a full command-line
interface covers scripting and fleet cleanup. Windows users can pick
the installer or a portable zip that runs without installation.

**No snake oil.** GPL-3.0-or-later, no ads, no bundled offers, no
account, and no cloud component - the project states all features work
offline. It has been in active development for over 18 years, with the
current release (v6.0.6) out in October 2026 and dozens of languages
translated on Weblate. The usual caution for any cleaner applies: what
you delete is gone, so preview first and start with the safe items.

## Quick start

*Checked against the project's site, README and documentation on
November 29, 2026. Not installed or run by us - it is a desktop GUI
application.*

### Windows

1. Download the installer (or the portable zip) from
   [bleachbit.org/download](https://www.bleachbit.org/download) and run
   it.
2. Tick the items to clean - start with caches and temporary files -
   and click **Preview** to see the exact list with sizes.
3. Review the list, untick anything you want to keep, then click
   **Clean**.

### Linux

Most distributions carry it: `sudo apt install bleachbit` (Debian and
Ubuntu), `sudo dnf install bleachbit` (Fedora) or the equivalent for
your distro. Running from source also works: `make install-deps`,
`make -C po local`, then `python3 bleachbit.py`. Run
`bleachbit --help` (or `python3 bleachbit.py --help` from source) for
the command-line interface.

## Why it's listed

System cleaners are a category full of bundled offers and scare
tactics. BleachBit is the honest counterexample: open source, free of
upsells, preview-first by design, and useful to everyone from privacy
users clearing browser traces to admins scripting cleanup over SSH.
It is a tool we reach for ourselves.

## Documentation

- [Project site and download](https://www.bleachbit.org/)
- [Documentation](https://docs.bleachbit.org/)
- [Source repository](https://github.com/bleachbit/bleachbit)
- [Help and support](https://www.bleachbit.org/help)
