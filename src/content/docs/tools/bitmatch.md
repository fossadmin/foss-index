---
title: BitMatch
description: "A Mac app for film crews to copy camera cards to multiple drives and verify the backups before reusing a card."
added: 2026-12-20
category: Backup
tags:
- Local-first
icon: bitmatch.png
mark: BM
repository: https://github.com/bitmatchapp/bitmatch
license: MIT
screenshot:
  src: bitmatch.webp
  alt: "BitMatch copying camera card A014 to two SSDs with Standard verification and a second card queued"
  width: 1778
  height: 1294
  credit: BitMatch
  sourceUrl: https://github.com/BitmatchApp/Bitmatch/blob/main/docs/screenshots/mac-queue-0.3.2.png
  captionNote: "Mac transfer queue, used with the maintainer's permission."
---

BitMatch copies footage from a camera card to one or more destinations and keeps a record of what was copied and verified. You can queue cards during a transfer and use History to check what completed, failed or still needs review.

## Quick start

### macOS disk image

BitMatch requires macOS 15.5 or later on Apple Silicon or Intel. Download the disk image from the [v0.3.3 release](https://github.com/BitmatchApp/Bitmatch/releases/tag/v0.3.3). Open it, drag BitMatch into **Applications**, then launch it from there.

### Homebrew

On a supported Mac with Homebrew, use the cask from the [project's own tap](https://github.com/BitmatchApp/Bitmatch/blob/v0.3.3/README.md):

```sh
brew install --cask bitmatchapp/tap/bitmatch
```

Open BitMatch from **Applications**.

## First steps

Use a spare card with sample footage, your usual card reader and two separate physical drives. In **One-time**, choose the card and a destination folder on each drive. Leave **Standard** verification on and the optional ParaShoot handoff off. Run the copy, then open **History** to review both backups. Keep the card if anything failed or if you copied only selected files. Two folders on one drive do not count as two independent backups.

## Documentation

- [BitMatch guide: verification and History](https://github.com/BitmatchApp/Bitmatch/blob/v0.3.3/docs/GUIDE.md)
- [BitMatch project site](https://bitmatchapp.github.io/)
