---
title: "ZEUS"
description: "A Lightning wallet that runs a node on your phone or remote-controls your own node."
added: 2026-12-27
category: Finance
tags:
- Bitcoin
- Wallet
- Self-hosted
icon: zeus.png
mark: ZE
repository: https://github.com/ZeusLN/zeus
license: AGPL-3.0-or-later
funding:
  custom:
    - label: "Sponsor ZEUS"
      url: https://zeusln.com/wallet/sponsor
screenshot:
  src: zeus.webp
  alt: "ZEUS keypad screen with request and send buttons"
  width: 900
  height: 1600
  credit: "ZEUS"
  sourceUrl: https://play.google.com/store/apps/details?id=app.zeusln.zeus
  captionNote: "The project's own Google Play image."
---

ZEUS is a Bitcoin and Lightning wallet. It can run its own node inside the app, or connect to a node you already run, such as LND or Core Lightning.

The company sells optional channel services. The Android build uses Google's Firebase for push messages. The company reported an attack on its own servers on August 5, 2026 and says no customer funds were lost ([post-mortem](https://zeusln.com/blog/post-mortem-security-update-august-5th-2026/)).

## Quick start

*Checked against the project's own pages on December 27, 2026.*

### Android

The [download page](https://zeusln.com/download) links Google Play, F-Droid, Zapstore and a direct APK.

If you sideload from [GitHub releases](https://github.com/ZeusLN/zeus/releases), also download `manifest-vX.Y.Z.txt` and its `.sig`, verify the signature with the project's PGP key from the download page, and check your APK's checksum against the manifest.

### iPhone

Install from the [App Store](https://apps.apple.com/us/app/zeus-wallet/id1456038895).

## First steps

- Choose whether to create a wallet on the phone or connect your own node.
- Create the wallet, then write the recovery words on paper and keep them offline. Never photograph them, store them in cloud notes or type them into a website. Anyone who asks for them, including "support", is trying to take your coins.
- Lightning channels need their own backup and have setup costs. Read what the app shows before you open one.
- Try it with a very small amount first, including a restore from your backup, before you keep real money in it.

## Documentation

- [Source and README](https://github.com/ZeusLN/zeus)
- [Download page](https://zeusln.com/download)
- [AGPL-3.0 license](https://github.com/ZeusLN/zeus/blob/master/LICENSE)
