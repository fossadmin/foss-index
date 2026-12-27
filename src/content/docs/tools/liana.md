---
title: "Liana"
description: "A desktop Bitcoin wallet with timelocked recovery keys, for inheritance and backup plans."
added: 2026-12-27
category: Finance
tags:
- Bitcoin
- Wallet
icon: liana.svg
mark: LI
repository: https://github.com/wizardsardine/liana
license: BSD-3-Clause
screenshot:
  src: liana.webp
  alt: "Liana welcome screen offering to create a new wallet or add an existing one"
  width: 1024
  height: 768
  credit: "FOSS Index"
  own: true
  captionNote: "Liana 16.0 first launch, December 27, 2026."
---

Liana lets you set a second way to spend your coins that only opens after a set time, for example a relative's key or a spare. Your main key works at any time. The free wallet connects to a Bitcoin node or Electrum server; Wizardsardine sells a separate hosted business service.

## Quick start

*Checked against the project's own pages on December 27, 2026.*

Get the installer from the project's [official releases](https://github.com/wizardsardine/liana/releases) and **verify it before you open it**.

**Verify the download first**

Download the installer, `liana-16.0-shasums.txt` and `liana-16.0-shasums.txt.asc` into one folder. Then, on Linux:

```bash
gpg --keyserver hkps://keys.openpgp.org --recv-keys 5B63F3B97699C7EEF3B040B19B7F629A53E77B83
gpg --verify liana-16.0-shasums.txt.asc liana-16.0-shasums.txt
sha256sum --check liana-16.0-shasums.txt --ignore-missing
```

You need `Good signature from "Edouard Paris"` with primary key fingerprint `5B63 F3B9 7699 C7EE F3B0 40B1 9B7F 629A 53E7 7B83`, and `OK` next to your file.

### Linux

```bash
tar xzf liana-16.0-x86_64-linux-gnu.tar.gz
./liana-16.0-x86_64-linux-gnu/liana-gui
```

A `.deb` package is on the same release page.

### Windows and macOS

After verifying, run the `.exe` on Windows or open the `.dmg` on macOS.

nixpkgs also packages Liana as `liana` (16.0 in unstable on December 27, 2026). That is a community build, not the project's signed download.

## First steps

- Plan the policy before you start: which keys can spend now, which recover later and after how long. The [usage guide](https://github.com/wizardsardine/liana/blob/master/doc/USAGE.md) walks through it.
- Back up the wallet descriptor as well as each key's recovery words. You need both to recover. Write the recovery words on paper and keep them offline. Never photograph them, store them in cloud notes or type them into a website. Anyone who asks for them, including someone claiming to be support, is trying to take your coins.
- Coins have to be refreshed before the timelock runs out if you do not want the recovery path to open. The app shows when.
- Test the whole plan, including recovery, with test coins first.
