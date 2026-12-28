---
title: "Cake Wallet"
description: "A Monero, Bitcoin and multi-coin wallet for phones and computers that can use your own node."
added: 2026-12-27
category: Finance
tags:
- Bitcoin
- Monero
- Wallet
icon: cake-wallet.png
mark: CW
repository: https://github.com/cake-tech/cake_wallet
license: MIT
screenshot:
  src: cake-wallet.webp
  alt: "Cake Wallet swap screen with a Monero address"
  width: 736
  height: 1600
  credit: "Cake Wallet"
  sourceUrl: https://play.google.com/store/apps/details?id=com.cakewallet.cake_wallet
  captionNote: "The project's own Google Play image."
---

Cake Wallet holds Monero, Bitcoin (with Lightning), Litecoin, Zcash and other coins. Your keys stay on your device and you can point it at your own node.

Swaps inside the app go through third-party providers with their own fees and rules, and some may ask for identity checks.

## Quick start

*Checked against the project's own pages on December 27, 2026.*

### Android

Cake's [Android install page](https://docs.cakewallet.com/get-started/install/android) lists Google Play, Accrescent, Obtainium, its own F-Droid repository and GitHub releases.

For a sideloaded APK, check it with AppVerifier. The signing certificate for `com.cakewallet.cake_wallet` is:

```text
C5:40:53:AB:0F:10:D9:54:17:62:A3:DA:76:65:AE:3D:BA:5E:7C:74:3A:B4:F1:08:A5:34:9D:62:AC:10:6E:F5
```

### iPhone

Install from the [App Store](https://apps.apple.com/us/app/cake-wallet/id1334702542).

### Linux, Windows and macOS

Get the Flatpak or archive for Linux, the `.exe` for Windows or the `.dmg` for macOS from [GitHub releases](https://github.com/cake-tech/cake_wallet/releases). Each release has `SHA256SUMS` and a signature; check your file against them. The Windows build can lag behind the other platforms.

## First steps

- Create the wallet, then write the recovery words on paper and keep them offline. Never photograph them, store them in cloud notes or type them into a website. Anyone who asks for them, including "support", is trying to take your coins.
- Try it with a very small amount first, including a restore from your backup, before you keep real money in it.
- To use your own Monero or Bitcoin node, add it under the connection settings.

## Documentation

- [Source and README](https://github.com/cake-tech/cake_wallet)
- [Documentation](https://docs.cakewallet.com/)
- [Security advisories](https://github.com/cake-tech/cake_wallet/security/advisories)
- [MIT license](https://github.com/cake-tech/cake_wallet/blob/main/LICENSE.md)
