---
title: Magic Wormhole
description: "Send a file, folder or text to another person with a short code, using a command-line tool and end-to-end encryption."
added: 2026-12-06
category: File Sync
tags:
- Sharing
- Command line
- Encryption
icon: magic-wormhole.png
mark: MW
repository: https://github.com/magic-wormhole/magic-wormhole
license: MIT
screenshot:
  src: magic-wormhole.webp
  alt: "Terminal text of the wormhole version and send help output listing options such as code length, verify and Tor"
  width: 1000
  height: 470
  credit: "Magic Wormhole"
  own: true
  terminal: true
  version: "0.25.0"
  captionNote: "Our own terminal output from magic-wormhole 0.25.0 installed with pip. It shows the command help only: we did not send anything, so no relay was contacted."
---

Magic Wormhole moves files between two computers with almost no setup.
The sender runs `wormhole send`, gets a short code such as `7-crossover-clockwork`,
reads it to the other person, who types `wormhole receive` and the code. The
transfer is encrypted from end to end and the code is single use.

**It relies on servers run by the project author.** By default the tool
uses a public mailbox server to introduce the two sides and a public transit
relay when they cannot connect directly. The source says the mailbox relay
runs on the author's personal server and may be shut down if it becomes too
expensive. The relays cannot read your files, but they do see that a
transfer happened and the connection details. You can run your own mailbox
and relay, or point the tool at others, with command-line options.

## Quick start

*We installed magic-wormhole 0.25.0 with pip on December 6, 2026 and ran
`--version` and `send --help`. We did not transfer anything, to avoid using
the public relay in a test.*

### Package or pip

1. Install from your OS package manager, with `brew install magic-wormhole`
   on macOS, or with pip: `pip install magic-wormhole`
2. Sender: `wormhole send FILE-OR-FOLDER`. It prints a code.
3. Receiver: `wormhole receive`, then type the code.

The README also points to binaries for macOS, Linux and Windows.

## First steps

Send a small text first: `wormhole send --text "hello"`. Use `--verify` for
extra confirmation on sensitive transfers. For private networks, set up your
own relay as the project's docs describe.

## Documentation

- [README](https://github.com/magic-wormhole/magic-wormhole#readme)
- [Documentation](https://magic-wormhole.readthedocs.io/)
- [License](https://github.com/magic-wormhole/magic-wormhole/blob/master/LICENSE)
