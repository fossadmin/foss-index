---
title: Dufs
description: "A small file server in one binary that serves, uploads and edits files over HTTP and WebDAV."
added: 2026-12-06
category: File Sync
tags:
- Self-hosted
- File server
- Rust
icon: dufs.png
iconLink: https://github.com/sigoden/dufs
repository: https://github.com/sigoden/dufs
license: MIT OR Apache-2.0
screenshot:
  src: dufs.webp
  alt: "Dufs web page listing a photos folder and three files with size, date and download actions"
  width: 1280
  height: 600
  credit: "Dufs"
  own: true
  version: "0.47.0"
  captionNote: "Our own capture of Dufs v0.47.0 serving a made-up folder on localhost with uploads enabled, as the Quick start shows."
---

Dufs is a single-file server written in Rust. Point it at a folder and it
serves a web page for browsing, downloading folders as zip files, uploading
and editing, plus WebDAV so you can mount it. It also supports accounts and
access rules, resumable transfers and optional HTTPS.

Dufs has no logo of its own that we could find in its repository, so this
listing shows no icon. It is dual licensed: you may use it under either MIT
or Apache-2.0.

Out of the box it serves read-only. The `-A` flag in the example below
allows anyone who can reach it to upload and delete, so only use it on a
trusted network or with accounts set.

## Quick start

*We downloaded the v0.47.0 Linux binary on December 6, 2026 and served a
test folder on localhost with `-A`; the screenshot above is that run. We did
not test accounts, HTTPS or WebDAV.*

### Docker

1. Run: `docker run -v \`pwd\`:/data -p 5000:5000 --rm sigoden/dufs /data -A`
2. Open `http://localhost:5000`.

### Binary

Download a binary from the
[releases page](https://github.com/sigoden/dufs/releases), or install with
`cargo install dufs` or `brew install dufs`. Then run `dufs FOLDER` and open
`http://localhost:5000`. The default port is 5000.

## First steps

Start read-only. When you want uploads, add an account with `--auth` instead
of leaving `-A` open, and put it behind HTTPS if it leaves your home network.

## Documentation

- [README](https://github.com/sigoden/dufs#readme)
- [License (Apache-2.0)](https://github.com/sigoden/dufs/blob/main/LICENSE-APACHE)
- [License (MIT)](https://github.com/sigoden/dufs/blob/main/LICENSE-MIT)
