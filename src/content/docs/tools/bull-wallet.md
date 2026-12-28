---
title: "Bull Wallet"
description: "A Bitcoin-only phone wallet from Bull Bitcoin with Lightning, Liquid and your own server support."
added: 2026-12-27
category: Finance
tags:
- Bitcoin
- Wallet
- Tor
icon: bull-wallet.png
mark: BL
repository: https://github.com/SatoshiPortal/bullbitcoin-mobile
license: MIT
screenshot:
  src: bull-wallet.webp
  alt: "Bull wallet home screen with Bitcoin, instant payment and watch-only accounts"
  width: 748
  height: 1600
  credit: "Bull Wallet"
  sourceUrl: https://wallet.bullbitcoin.com/
  captionNote: "The project's own website image, with sample balances."
---

Bull Wallet is a self-custodial wallet for Bitcoin, Lightning and Liquid. It can connect to your own Electrum server, including over Tor. Crash reports and usage statistics are only sent if you agree.

The Bull Bitcoin exchange and swap services are built into the app. The wallet works without an exchange account.

Balances on the Liquid Network depend on that network. It had a serious exploit on September 6, 2026 and has since resumed ([Blockstream's assessment](https://blog.blockstream.com/liquid-network-security-incident-assessment)).

## Quick start

*Checked against the project's own pages on December 27, 2026.*

### Android

Install from [Google Play](https://play.google.com/store/apps/details?id=com.bullbitcoin.mobile).

To sideload, download the APK, `HASHSUMS256` and `HASHSUMS256.asc` from [GitHub releases](https://github.com/SatoshiPortal/bullbitcoin-mobile/releases) and follow the [release verification steps](https://github.com/SatoshiPortal/bullbitcoin-mobile/blob/main/reproducibility/README.md#verifying-the-release-signature). Releases are signed by subkey `7247 8AF1 8BD0 F955 3A16 B9F1 9F4E 17C3 203E 0D49`. Do not install a file that fails.

### iPhone

Install from the [App Store](https://apps.apple.com/us/app/bull-bitcoin/id6743380972).

## First steps

- Create the wallet, then write the recovery words on paper and keep them offline. Never photograph them, store them in cloud notes or type them into a website. Anyone who asks for them, including "support", is trying to take your coins.
- Try it with a very small amount first, including a restore from your backup, before you keep real money in it.
- To use your own node, add your Electrum server in settings.

## Documentation

- [Source and README](https://github.com/SatoshiPortal/bullbitcoin-mobile)
- [Website](https://wallet.bullbitcoin.com/)
- [MIT license](https://github.com/SatoshiPortal/bullbitcoin-mobile/blob/main/LICENSE)
