---
title: "RoboSats"
description: "Trade bitcoin for national currencies peer to peer over Lightning, with no ID, through Tor."
added: 2026-12-27
category: Finance
tags:
- Bitcoin
- Non-KYC
- Tor
- Privacy
icon: robosats.png
mark: RS
repository: https://github.com/RoboSats/robosats
license: AGPL-3.0
screenshot:
  src: robosats.webp
  alt: "RoboSats order book listing offers in several currencies"
  width: 740
  height: 1536
  credit: "RoboSats"
  sourceUrl: https://github.com/RoboSats/robosats/tree/main/fastlane/metadata/en-US/images/phoneScreenshots
  license: "AGPL-3.0"
  captionNote: "The project's own store screenshot."
---

**Early-development software.** RoboSats releases are still marked alpha. Start with a very small trade.

RoboSats matches buyers and sellers of bitcoin over Lightning. Independent coordinators run the trades and hold bonds in escrow; there are no accounts. You need a Lightning wallet, and you pay the other person through the method you both agree on. Trade fees go to the coordinator. Local rules on trading still apply to you.

## Quick start

*Checked against the project's own pages on December 27, 2026.*

### Tor Browser

Open the [onion address](http://robosatsy56bwqn56qyadmcxkx767hnabg4mihxlmgyt6if5gnuxvzad.onion) in [Tor Browser](https://www.torproject.org/download/). Copy it from the [project README](https://github.com/RoboSats/robosats#readme) and compare before you use it. The clearnet site goes through a third-party gateway and is not private.

### Android

Download the APK and its `.asc` signature from [GitHub releases](https://github.com/RoboSats/robosats/releases), verify it, then install. The [access guide](https://learn.robosats.org/docs/access/) covers the app.

### Linux, Windows and macOS

The desktop builds are on [GitHub releases](https://github.com/RoboSats/robosats/releases), each with an `.asc` signature. Verify before you run one.

## First steps

- Generate a robot identity and save its token. It is the only way back into an open trade.
- Read the [trading guide](https://learn.robosats.org/) and check the coordinator you pick.
- Make a very small first trade.

## Documentation

- [Source and README](https://github.com/RoboSats/robosats)
- [Learn RoboSats](https://learn.robosats.org/)
- [AGPL-3.0 license](https://github.com/RoboSats/robosats/blob/main/LICENSE)
