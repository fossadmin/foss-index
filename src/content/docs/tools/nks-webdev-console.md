---
title: "NKS WebDev Console"
description: "Manage local PHP sites, web servers, databases and HTTPS from a desktop app or terminal."
added: 2026-12-20
category: Development
tags:
- PHP
- Databases
- Development tools
icon: nks-webdev-console.png
mark: "WD"
repository: https://github.com/nks-hub/webdev-console
license: MIT
dripsEligible: false
screenshot:
  src: nks-webdev-console.webp
  alt: "NKS WebDev Console dashboard lists PHP, Apache, databases and other local services by port and version"
  width: 960
  height: 668
  credit: "NKS Hub"
  sourceUrl: https://katalog.nks-hub.cz/katalog-media/xi6zqe6i5y7rf4vjczrae2aqej/960
  captionNote: "NKS Hub’s Czech-language dashboard screenshot, v0.5.6; this page follows v0.5.11."
---

NKS WebDev Console brings PHP, Apache and databases together for local web development. Each site can use a different PHP version and have its own document root. The desktop UI and command line talk to a local daemon, and account sign-in is not needed for the local workflow.

## Quick start

### Desktop release

1. Download the [official v0.5.11 release](https://github.com/nks-hub/webdev-console/releases/tag/v0.5.11). Use the x86-64 AppImage on Linux, the DMG for an Apple silicon Mac, or the x64 installer or portable build on Windows.
2. Start the app. If offered the account screen, choose **Continue without signing in**.
3. Open **Binaries** and install Apache and PHP 8.3 for your platform. The app looks up packages in its public catalog.
4. Create a site with a disposable document root under your home directory and set its PHP version to 8.3. Start Apache from the app. Create a small `index.php` that prints a fixed line, then open the local site shown by the app. If you use a local hostname, review the hosts-file change; HTTPS is optional for this first check.

## First steps

Make one disposable site before importing any work. Keep the Cloudflare tunnel and account sync off until you need them. If a port is already taken by another service, choose a different local port instead of stopping a service you rely on.

## Documentation

- [Official README and CLI quick start](https://github.com/nks-hub/webdev-console#readme)
- [Standalone catalog source](https://github.com/nks-hub/wdc-catalog-api)
- [Bug reports](https://github.com/nks-hub/webdev-console/issues)
