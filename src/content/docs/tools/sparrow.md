---
title: "Sparrow Wallet"
description: "A desktop Bitcoin wallet with detailed coin control, multisig and hardware wallet support."
added: 2026-12-27
category: Finance
tags:
- Bitcoin
- Wallet
icon: sparrow.png
mark: SP
repository: https://github.com/sparrowwallet/sparrow
license: Apache-2.0
funding:
  custom:
    - label: "Donate to Sparrow"
      url: https://sparrowwallet.com/donate
screenshot:
  src: sparrow.webp
  alt: "Sparrow 2.5.7 settings for a new test wallet, with choices for hardware, software and watch-only keys"
  width: 1070
  height: 770
  credit: "FOSS Index"
  own: true
  captionNote: "Sparrow 2.5.7 on the test network, offline, December 27, 2026. No funds or recovery words are shown."
---

Sparrow is a Bitcoin wallet for your computer that shows what a transaction is doing: which coins it spends, the fee and the change. It works with hardware wallets, airgapped signers and multisig.

## Quick start

*Checked against the project's own pages on December 27, 2026.*

Download only from [sparrowwallet.com/download](https://sparrowwallet.com/download/), and **verify the release before you open it**.

**Verify the download first**

Download your installer plus `sparrow-2.5.7-manifest.txt` and `sparrow-2.5.7-manifest.txt.asc` into the same folder. Then, on Linux:

```bash
curl https://keybase.io/craigraw/pgp_keys.asc | gpg --import
gpg --verify sparrow-2.5.7-manifest.txt.asc sparrow-2.5.7-manifest.txt
sha256sum --check sparrow-2.5.7-manifest.txt --ignore-missing
```

You need both results: `Good signature from "Craig Raw"` with key fingerprint `D4D0 D320 2FC0 6849 A257 B38D E946 1833 4C67 4B40`, and `OK` next to your file. If either is missing, delete the download. The [download page](https://sparrowwallet.com/download/) covers macOS and Windows.

### Linux

On Ubuntu or Debian, install the verified package:

```bash
sudo apt install ./sparrowwallet_2.5.7-1_amd64.deb
```

The download page also has RPM, ARM64 and standalone archive builds.

### Windows and macOS

After verifying, run the `.msi` on Windows or open the `.dmg` on macOS.

nixpkgs also packages Sparrow as `sparrow` (2.5.7 in unstable on December 27, 2026). That is a community build, not the project's signed download.

## First steps

- Choose your server before loading a real wallet. A public server can see the addresses you look up. Your own Bitcoin Core or Electrum server keeps that to yourself. See the [quick start guide](https://sparrowwallet.com/docs/quick-start.html).
- Create the wallet with **File > New Wallet**, then pick a hardware, software or watch-only key. Write the recovery words on paper and keep them offline. Never photograph them, store them in cloud notes or type them into a website. Anyone who asks for them, including someone claiming to be support, is trying to take your coins.
- Send a small amount first and check the receiving address on your signing device if you use one.
- Read the project's [best practices](https://sparrowwallet.com/docs/best-practices.html).
