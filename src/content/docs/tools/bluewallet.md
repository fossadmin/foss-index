---
title: "BlueWallet"
description: "A Bitcoin wallet for phones and Mac, with watch-only, multisig and hardware wallet support."
added: 2026-12-27
category: Finance
tags:
- Bitcoin
- Wallet
icon: bluewallet.png
mark: BW
repository: https://github.com/BlueWallet/BlueWallet
license: MIT
funding:
  custom:
    - label: "Donate to BlueWallet"
      url: https://donate.bluewallet.io
screenshot:
  src: bluewallet.webp
  alt: "BlueWallet wallet list and a single wallet with its transaction history"
  width: 845
  height: 806
  credit: "BlueWallet"
  sourceUrl: https://github.com/BlueWallet/BlueWallet/tree/1c25e0629e28433275cd37a5a0de30c316d5267d/fastlane/metadata/android/en-US/images/phoneScreenshots
  license: "MIT"
  captionNote: "The project's own store screenshots, side by side. They show sample data and an older interface than 8.0.5."
---

BlueWallet is a Bitcoin wallet for iPhone, Android and Mac. Keys stay on your device. It can also watch a wallet without holding its keys and sign with hardware wallets.

## Quick start

*Checked against the project's own pages on December 27, 2026.*

Install only from the places listed on [bluewallet.io/download](https://bluewallet.io/download/). The stores check their own packages. **If you sideload the Android APK, verify its signature first.**

### Android

Install from [Google Play](https://play.google.com/store/apps/details?id=io.bluewallet.bluewallet).

To sideload, download the `.apk` and `.apk.sig` from the [official releases](https://github.com/BlueWallet/BlueWallet/releases), then on a computer:

```bash
curl -O https://bluewallet.io/bluewallet-key.txt
gpg --import bluewallet-key.txt
gpg --verify BlueWallet-8.0.5-1904123941.apk.sig BlueWallet-8.0.5-1904123941.apk
```

You need `Good signature from "BlueWallet"` with fingerprint `DDE5 0E03 4057 F337 DCFE 6AD2 7B7D 6FEF 4DE5 A001`. Otherwise do not install it.

### iPhone and Mac

Install from the [App Store](https://itunes.apple.com/app/bluewallet-bitcoin-wallet/id1376878040). The download page also lists the Mac options. There is no official Windows or Linux build.

## First steps

- Create a wallet and back it up before receiving anything. Write the recovery words on paper and keep them offline. Never photograph them, store them in cloud notes or type them into a website. Anyone who asks for them, including someone claiming to be support, is trying to take your coins.
- Turn on the app lock and encrypted storage if the phone is shared.
- By default the app uses servers it is configured with. You can connect it to your own node in settings.
- Keep only spending money on a phone. Larger amounts belong with a hardware wallet or a multisig setup, see the [multisig guide](https://bluewallet.io/docs/multisig-wallet/).
