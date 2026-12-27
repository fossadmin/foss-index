---
title: "Network Doctor"
description: "A terminal tool that works out why a site or network connection is failing and says what to try."
added: 2026-12-27
category: Networking
tags:
- Command line
icon: network-doctor.svg
mark: ND
iconOriginal: true
repository: https://github.com/heymaikol/network-doctor
license: Apache-2.0
funding:
  githubSponsors: https://github.com/sponsors/heymaikol
screenshot:
  src: network-doctor.webp
  alt: "Network Doctor reporting that website names are not being found, with a suggested first step and a list of checks"
  width: 1100
  height: 640
  credit: "Network Doctor"
  sourceUrl: https://github.com/heymaikol/network-doctor/blob/main/assets/hero-poster.png
  license: "Apache-2.0"
  captionNote: "The project's recorded example using a domain that does not exist on purpose."
---

Network Doctor checks your connection step by step, from the network interface through DNS to the web request, and explains the first thing that fails in plain language.

## Quick start

*Checked against the project's own pages on December 27, 2026.*

### Linux packages

Download the `.deb`, `.rpm` or `.apk` for your processor from the [latest release](https://github.com/heymaikol/network-doctor/releases/latest), [verify it](https://github.com/heymaikol/network-doctor/blob/main/docs/installation.md#verify-your-download), then install. For Debian or Ubuntu:

```sh
sudo apt install ./FILENAME
netdoc --version
```

### Homebrew

On macOS or Linux:

```sh
brew install network-doctor
netdoc --version
```

### Windows

```powershell
scoop bucket add heymaikol https://github.com/heymaikol/scoop-bucket
scoop install network-doctor
```

A ZIP is also on the releases page.

## First steps

Run `netdoc` for a general diagnosis, or `netdoc example.com` for one site. Read the summary, then the "Try first" line.

A normal run contacts your target and public test services. For local checks only, run `netdoc --no-reference-egress --public-dns=` with no site name. Only run it on networks that allow diagnostics.

## Documentation

- [Source and README](https://github.com/heymaikol/network-doctor)
- [Installation guide](https://github.com/heymaikol/network-doctor/blob/main/docs/installation.md)
- [Apache 2.0 license](https://github.com/heymaikol/network-doctor/blob/main/LICENSE)
