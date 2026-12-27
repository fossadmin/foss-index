---
title: "Electrum"
description: "A long-running Bitcoin wallet for desktop and Android that does not download the full blockchain."
added: 2026-12-27
category: Finance
tags:
- Bitcoin
- Wallet
icon: electrum.png
mark: EL
repository: https://github.com/spesmilo/electrum
license: MIT
screenshot:
  src: electrum.webp
  alt: "Electrum 4.9.0 on its Receive tab, offline with a test wallet"
  width: 840
  height: 401
  credit: "FOSS Index"
  own: true
  captionNote: "Electrum 4.9.0 on the test network, offline, December 27, 2026. No funds or recovery words are shown."
---

Electrum is a Bitcoin wallet that has been developed since 2011. It asks Electrum servers for your history, so you do not need to download the blockchain, and it supports hardware wallets, multisig and Lightning.

## Quick start

*Checked against the project's own pages on December 27, 2026.*

**Download Electrum only from [electrum.org](https://electrum.org/#download) and verify the signature before you open it.** Fake Electrum downloads are a known way to lose coins.

**Distribution packages can be far behind.** Version 4.9.0 (December 15, 2026) is a [security release](https://github.com/spesmilo/electrum/blob/4.9.0/RELEASE-NOTES). nixpkgs unstable still had 4.8.4 on December 27. Use the project's own download, and update when a new version comes out.

**Verify the download first**

On Linux, download the AppImage and its `.asc` signature file from electrum.org, then:

```bash
curl -O https://raw.githubusercontent.com/spesmilo/electrum/master/pubkeys/ThomasV.asc
gpg --import ThomasV.asc
gpg --verify electrum-4.9.0-x86_64.AppImage.asc electrum-4.9.0-x86_64.AppImage
```

You need `Good signature from "Thomas Voegtlin"` with primary key fingerprint `6694 D8DE 7BE8 EE56 31BE D950 2BD5 824B 7F94 70E6`. The file is also signed by other builders, so you will see `No public key` lines for keys you have not imported. A `BAD signature` line, or no good signature, means delete the download.

### Linux

```bash
chmod +x electrum-4.9.0-x86_64.AppImage
./electrum-4.9.0-x86_64.AppImage
```

### Windows and macOS

Download the installer or disk image and its signature from [electrum.org](https://electrum.org/#download), check the signature the same way, then install it.

### Android

Use the Google Play or F-Droid links on [electrum.org](https://electrum.org/#download), or the signed APK there.

## First steps

- Read the terms screen: the project gives no private support, so anyone messaging you as "Electrum support" is an impostor.
- Say yes when it offers to tell you about new versions, then update only from electrum.org.
- Create a wallet. Write the recovery words on paper and keep them offline. Never photograph them, store them in cloud notes or type them into a website. Anyone who asks for them, including someone claiming to be support, is trying to take your coins.
- Public servers can see the addresses you look up. You can point Electrum at your own server instead.
- The [documentation](https://electrum.readthedocs.io/) covers hardware wallets and cold storage.
