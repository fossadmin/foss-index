---
title: "Nunchuk"
description: "A Bitcoin multisig wallet for phones and computers that works with hardware signers."
added: 2026-12-27
category: Finance
tags:
- Bitcoin
- Wallet
- Self-hosted
icon: nunchuk.png
mark: NK
repository: https://github.com/nunchuk-io/nunchuk-android
license: GPL-3.0
screenshot:
  src: nunchuk.webp
  alt: "Nunchuk screen for creating hot, cold, multisig and group wallets"
  width: 696
  height: 1600
  credit: "Nunchuk"
  sourceUrl: https://play.google.com/store/apps/details?id=io.nunchuk.android
  captionNote: "The project's own Google Play image."
---

Nunchuk is a Bitcoin wallet built around multisig: a payment needs signatures from more than one key, which can live on hardware signers or other devices. Assisted and inheritance plans are paid extras.

By default it connects to Nunchuk's servers; you can set your own Electrum server. The Android code turns Firebase Analytics off but includes Firebase Crashlytics crash reporting, and we found no switch for it. The source we checked is for Android, desktop and the core library; we did not find source for the iPhone app.

## Quick start

*Checked against the project's own pages on December 27, 2026.*

### Android

Install from [Google Play](https://play.google.com/store/apps/details?id=io.nunchuk.android), or download the APK, `SHA256SUMS` and `SHA256SUMS.asc` from [GitHub releases](https://github.com/nunchuk-io/nunchuk-android/releases) and check them before installing.

### Linux, Windows and macOS

Get the AppImage, `.dmg` or Windows build from the [desktop releases](https://github.com/nunchuk-io/nunchuk-desktop/releases). Check it against `SHA256SUMS` and its signature. The Windows files are not code signed, so Windows will warn you.

### iPhone

Install from the [App Store](https://apps.apple.com/us/app/nunchuk-bitcoin-wallet/id1563190073).

## First steps

- Add your keys (hardware signers or software keys), then create a wallet and choose how many signatures it needs.
- Create the wallet, then write the recovery words on paper and keep them offline. Never photograph them, store them in cloud notes or type them into a website. Anyone who asks for them, including "support", is trying to take your coins.
- Export the wallet configuration file and keep a copy. Restoring multisig needs it along with the keys.
- Try it with a very small amount first, including a restore from your backup, before you keep real money in it.

## Documentation

- [Android source](https://github.com/nunchuk-io/nunchuk-android)
- [Desktop source](https://github.com/nunchuk-io/nunchuk-desktop)
- [Website](https://nunchuk.io/)
- [GPL-3.0 license](https://github.com/nunchuk-io/nunchuk-android/blob/main/LICENSE)
