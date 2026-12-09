---
title: Grimmory
description: Self-hosted library for ebooks, comics and audiobooks with a browser reader, shelves, metadata lookup and Kobo, OPDS and KOReader sync.
added: 2026-12-09
category: Reading
tags:
- Self-hosted
- Docker
- Ebooks
icon: grimmory.svg
mark: GR
repository: https://github.com/grimmory-tools/grimmory
license: AGPL-3.0
managedHosting: false
screenshot:
  src: grimmory.webp
  alt: "The Grimmory repository page on GitHub showing its folders, the AGPL-3.0 license and about 4,900 stars"
  width: 1280
  height: 720
  credit: FOSS Index
  own: true
  captionNote: "Our own capture of the project's GitHub page on December 9, 2026. The project publishes no app screenshot, so this shows the repository, not the app."
---

Grimmory is a library server for your own books. You point it at folders of
ebooks, comics and audiobooks, and it gives you a web app with shelves, search
and a built-in reader for PDFs, EPUBs and comics with highlights and reading
progress. Per the README it supports EPUB, MOBI, AZW, AZW3, FB2, PDF, CBZ, CBR,
CB7 and audio files (M4B, M4A, MP3, OPUS). You can connect a Kobo, any OPDS
app, or KOReader to sync progress. It supports several users with local or OIDC
sign-in.

**It looks up metadata online.** The README says covers, descriptions and
ratings come from Google Books, Open Library and Amazon. That means the server
makes requests to those services for the books you import. The sharing feature
can also send a book to a Kindle or an email address.

**It is built on another project.** The repository's NOTICE file says parts of
the software are copied from, derived from or inspired by BookLore (copyright
2024 to 2026 BookLore and its contributors). Grimmory has its own repository
and releases, and the repository was created in March 2026. The latest release
is v3.5.1 (November 20, 2026).

The license is AGPL-3.0 per the LICENSE file. The project has strict pull
request rules: the README says to open an issue first and get maintainer
approval.

## Quick start

*Researched against upstream documentation on December 9, 2026. We did not install or run Grimmory for this listing, so every step below comes from the project's own documentation, not from our own test.*

### Docker Compose

You need Docker and Docker Compose. The README runs two containers, Grimmory and
a MariaDB database. It publishes the image as `grimmory/grimmory` on Docker
Hub and `ghcr.io/grimmory-tools/grimmory`.

1. Create a `.env` file as shown in the
   [README quick start](https://github.com/grimmory-tools/grimmory#quick-start).
   The example ships placeholder database passwords
   (`ChangeMe_Grimmory_2025!` and `ChangeMe_MariaDBRoot_2025!`). Change both
   before you start it.
2. Save the `docker-compose.yml` from the README, or copy
   [`deploy/compose/docker-compose.yml`](https://github.com/grimmory-tools/grimmory/blob/develop/deploy/compose/docker-compose.yml).
   It mounts `./data`, `./books` and `./bookdrop` and publishes port 6060.
3. Start it: `docker compose up -d`
4. Open `http://localhost:6060`, create your admin account, then create a
   library inside the mounted books folder.

The repository also has a Helm chart and a Podman Quadlet example. Stable
images follow the release tags, and a `nightly` tag follows the develop
branch. Pin a release version instead of `latest` if you want to choose when
to update.

### NixOS

nixpkgs has a `grimmory` package and a `services.grimmory` module on
nixos-unstable. We did not find them in release-25.11, so on a stable NixOS
release use the Docker route. On unstable the module has options for the
listen address, port, state directory, books folder, bookdrop folder and a
local MariaDB database (`services.grimmory.database.createLocally`). We read
the module and did not run it.

```nix
services.grimmory = {
  enable = true;
  database.createLocally = true;
};
```

## First steps

- Create the admin account on first visit, then add a library that points at
  your books folder.
- Drop new files into the bookdrop folder. Grimmory detects them, fetches
  metadata and queues them for you to review before import.
- On a network-mounted library set `DISK_TYPE=NETWORK` so the UI cannot delete,
  move or rename files.
- Put it behind HTTPS before you expose it to the internet.
- Back up the `data` folder and the database before you update.

## Documentation

- [Project documentation](https://grimmory.org/docs)
- [README quick start](https://github.com/grimmory-tools/grimmory#quick-start)
- [License](https://github.com/grimmory-tools/grimmory/blob/develop/LICENSE)
