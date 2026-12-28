---
title: "Bisq"
description: "A desktop peer-to-peer bitcoin exchange that runs over Tor with no accounts or ID checks."
added: 2026-12-27
category: Finance
tags:
- Bitcoin
- Monero
- Non-KYC
- Tor
- Privacy
icon: bisq.png
mark: BQ
repository: https://github.com/bisq-network/bisq
license: AGPL-3.0
screenshot:
  src: bisq.webp
  alt: "Bisq 1 list of offers to buy bitcoin with US dollars"
  width: 1600
  height: 1008
  credit: "Bisq"
  sourceUrl: https://bisq.network/
  captionNote: "The project's own website image of Bisq 1. It dates from 2020 and the app may look different now."
---

Bisq is an exchange you run yourself. Offers and trades travel over Tor between users, with no company holding your money or asking for ID. There are two apps: **Bisq 1** for larger trades protected by security deposits, including Monero, and **Bisq 2** with the simpler Bisq Easy protocol for small first purchases.

**Recent history:** on May 1, 2026 an exploit hit altcoin trades on Bisq 1, about 11.6 BTC in total. The project says affected users were reimbursed and Bisq 2 was not affected. As of June, XMR auto-confirmation was still off pending an audit ([post-mortem](https://bisq.network/blog/security-incident-post-mortem/), [update](https://bisq.network/blog/where-bisq-stands-after-security-incident/)).

## Quick start

*Checked against the project's own pages on December 27, 2026.*

### Linux

Get the `.deb` or `.rpm` for Bisq 1, or Bisq 2, from the [downloads page](https://bisq.network/downloads/). Download the signature and public key listed there and verify the file before you install it.

### Windows and macOS

Get the installer from the [downloads page](https://bisq.network/downloads/) and verify its PGP signature before you open it.

### NixOS

nixpkgs packages Bisq 2. To try it:

```sh
nix shell nixpkgs#bisq2
```

The packaged version can trail the latest release.

## First steps

- New here: start with Bisq Easy in Bisq 2 and a small amount.
- Back up your data folder and, for Bisq 1, the wallet seed. Keep it offline.
- Read what a trade needs (deposits, payment method, time limit) before you take an offer. Always use the current release.

## Documentation

- [Bisq 1 source](https://github.com/bisq-network/bisq)
- [Bisq 2 source](https://github.com/bisq-network/bisq2)
- [Downloads and verification](https://bisq.network/downloads/)
- [AGPL-3.0 license](https://github.com/bisq-network/bisq/blob/master/LICENSE)
