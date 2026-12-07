---
title: OnionShare
description: "Share files, receive files or host a small site straight from your computer over the Tor network."
added: 2026-12-06
category: File Sync
tags:
- Sharing
- Privacy
- Tor
icon: onionshare.png
mark: OS
repository: https://github.com/onionshare/onionshare
license: GPL-3.0
screenshot:
  src: onionshare.webp
  alt: "OnionShare sharing window with two files listed, a Stop sharing button and an onion address to copy"
  width: 820
  height: 697
  credit: "OnionShare contributors"
  sourceUrl: https://github.com/onionshare/onionshare/blob/main/desktop/screenshots/onionshare-share-server.png
  license: GPL-3.0
  captionNote: "The project's own screenshot of the share screen."
---

OnionShare turns your computer into a temporary server on the Tor network.
You pick files, it makes an `.onion` address, and the other person opens it
in Tor Browser to download them. It can also let people send files to you,
host a one-page website or run a chat room. There is no account and no
third-party server holding the files, and neither side learns the other's
IP address.

The other person needs Tor Browser, and transfers are slower than a direct
download. Your computer has to stay on and connected while the share is
open. OnionShare is built to be used with care: read the project's security
notes before relying on it for risky situations.

## Quick start

*Researched against OnionShare's website, README and GitHub release on
December 6, 2026. We have not installed or run it.*

### Desktop app

- Windows and macOS: installers from [onionshare.org](https://onionshare.org)
- macOS with Homebrew: `brew install --cask onionshare`
- Linux: Flathub (`org.onionshare.OnionShare`) or Snap
- Command line only: `pip install onionshare-cli`

## First steps

Open OnionShare, add files and click Start sharing. Copy the `.onion`
address and send it to the other person over a channel you trust. They open
it in Tor Browser. Stop sharing when you are done. Set the share to stop automatically after one download if you only need a
single transfer. Test with a small file first.

## Documentation

- [Documentation](https://docs.onionshare.org)
- [Website](https://onionshare.org)
- [License](https://github.com/onionshare/onionshare/blob/main/LICENSE.txt)
