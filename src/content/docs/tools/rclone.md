---
title: rclone
description: "Command-line tool to copy, sync and mount files between your computer and more than 70 cloud and storage services."
added: 2026-12-06
category: File Sync
tags:
- Sync
- Backup
- Command line
icon: rclone.svg
mark: RC
repository: https://github.com/rclone/rclone
license: MIT
screenshot:
  src: rclone.webp
  alt: "Terminal text of rclone version, copy, ls and check commands copying four files from one local folder to another with zero differences"
  width: 1000
  height: 470
  credit: "rclone"
  own: true
  terminal: true
  version: "1.76.0"
  captionNote: "Our own run of rclone v1.76.0 on a made-up local folder; only the log timestamps were removed, the rest is unedited. It copies local folder to local folder, so no cloud account is involved."
---

rclone is "rsync for cloud storage". One command-line tool copies, syncs,
checks and mounts files across local disks and a long list of services:
S3-compatible storage, Backblaze B2, Google Drive, Dropbox, OneDrive, SFTP,
WebDAV and many more. It is MIT licensed, written in Go and ships as a single
binary.

Using rclone with a commercial storage service means you also have an
account with that service and its terms. rclone itself needs no account and
does not send your files anywhere you did not configure. It can also encrypt
files before they leave your machine, with its crypt remote.

## Quick start

*We downloaded the v1.76.0 Linux binary and ran version, copy, ls and check
against a local test folder on December 6, 2026; the screenshot above is that
run. We did not configure or test any cloud remote.*

### Install script

1. Run the project's install script, which asks for sudo:
   `sudo -v ; curl https://rclone.org/install.sh | sudo bash`
   It is a script from the internet; read it first if you prefer, or use the
   package manager or a downloaded binary instead.
2. Run `rclone config` and follow the prompts to add a remote.
3. Try it: `rclone copy ~/Documents remote:backup -v`

### Other installs

rclone is in most Linux package managers, Homebrew, Chocolatey and Scoop, and
the downloads page has plain binaries for Linux, macOS, Windows and the BSDs.
Install notes: rclone.org/install.

## First steps

Test with `--dry-run` before any `sync`, because sync deletes files in the
destination that are not in the source. `copy` never deletes. Use
`rclone check` to compare two sides afterward.

## Documentation

- [Install](https://rclone.org/install/)
- [Docs](https://rclone.org/docs/)
- [License](https://github.com/rclone/rclone/blob/master/COPYING)
