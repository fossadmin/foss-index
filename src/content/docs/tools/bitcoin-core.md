---
title: "Bitcoin Core"
description: "The Bitcoin full node software with a built-in wallet, for checking every block yourself."
added: 2026-12-27
category: Finance
tags:
- Bitcoin
- Wallet
- NixOS module
icon: bitcoin-core.png
mark: BC
repository: https://github.com/bitcoin/bitcoin
license: MIT
nixosModule: services.bitcoind
screenshot:
  src: bitcoin-core.webp
  alt: "Bitcoin Core overview screen with balances and recent transactions on a local test chain"
  width: 755
  height: 484
  credit: "FOSS Index"
  own: true
  captionNote: "Bitcoin Core 32.1 on a private local test chain (regtest), December 27, 2026. These coins have no value."
---

Bitcoin Core downloads and checks the Bitcoin blockchain on your own computer, and includes a wallet. Other wallets can use it as their source of truth instead of someone else's server.

## Quick start

*Checked against the project's own pages on December 27, 2026.*

Download from [bitcoincore.org](https://bitcoincore.org/en/download/) and **verify the release before running it**. Check disk space first: the download page puts a full copy at about 600 GB plus 5 to 10 GB a month, or as little as 10 GB with pruning.

**Verify the download first**

On Linux, download your archive, `SHA256SUMS` and `SHA256SUMS.asc`, then:

```bash
sha256sum --ignore-missing --check SHA256SUMS
git clone https://github.com/bitcoin-core/guix.sigs
gpg --import guix.sigs/builder-keys/*
gpg --verify SHA256SUMS.asc SHA256SUMS
```

You need `OK` next to your file and `Good signature` lines from several builders. The warning that a key is not certified is expected; compare the fingerprints of builders you trust.

### Linux

```bash
tar xzf bitcoin-32.1-x86_64-linux-gnu.tar.gz
./bitcoin-32.1/bin/bitcoin-qt
```

### Windows and macOS

Download the installer or archive from [bitcoincore.org](https://bitcoincore.org/en/download/) and follow the verification instructions for your system on that page.

nixpkgs also packages Bitcoin Core (`bitcoin`, 32.1 in unstable on December 27, 2026) and has a [`services.bitcoind`](https://github.com/NixOS/nixpkgs/blob/nixos-unstable/nixos/modules/services/networking/bitcoind.nix) module for running a node. These are community builds, not the project's signed download.

## First steps

- Let the first sync finish. It can take a long time, and balances can be wrong until it does.
- Create a wallet, encrypt it from the **Settings** menu and save a copy with **File > Backup Wallet**. Keep the backup and passphrase offline and apart. Losing the passphrase loses the coins.
- Keep the software updated from bitcoincore.org.
- To try things without real money, use a test network.
