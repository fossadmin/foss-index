---
title: Seafile
description: "Self-hosted file sync and sharing with encrypted libraries, desktop and mobile apps, and a web interface."
added: 2026-12-06
category: File Sync
tags:
- Self-hosted
- File sync
- Docker
icon: seafile.png
mark: SF
repository: https://github.com/haiwen/seafile-server
license: AGPL-3.0
managedHosting: true
screenshot:
  src: seafile.webp
  alt: "Seafile System Admin page with a Libraries and Users menu and Database and Admins tabs"
  width: 437
  height: 199
  credit: "Seafile Ltd."
  sourceUrl: https://github.com/haiwen/seafile-admin-docs/blob/master/manual/images/system-admin.png
  license: Apache-2.0
  captionNote: "A small fragment of the admin pages from the project's own manual (its docs repository is Apache-2.0). It is an older, cropped image, not a full view of the current interface."
---

Seafile is a file sync and sharing platform you host yourself. Files live
in libraries that you can sync separately with desktop and mobile apps, share
with people or groups, encrypt with a password, and browse in a web
interface. It is aimed at teams and individuals who want something faster
and simpler than a full collaboration suite.

**Seafile is open core, and its licenses are mixed.** The server core
(haiwen/seafile-server) is AGPL-3.0 with an OpenSSL linking exception. The web
front end (Seahub) and the Docker files are Apache-2.0, and the sync client
code is GPL-2.0. The company, Seafile Ltd., also sells a Professional
edition with extra features such as full-text search and clustering. The free
Professional license covers up to 3 users, and larger deployments are
paid. The Community edition is the open source one. The official site also
offers managed hosting.

## Quick start

*Researched against Seafile's manual, repositories and pricing page on
December 6, 2026. We have not installed Seafile.*

### Docker (Community edition)

You need Docker and about 2 GB of RAM with 2 cores. The manual's Community
edition steps:

1. `mkdir /opt/seafile && cd /opt/seafile`
2. Download the files named in the manual's current Community edition
   page: `.env`, `seafile-server.yml` and `caddy.yml` (the manual at the
   time we read it fetched them from manual.seafile.com).
3. Edit `.env`: set the server hostname, the MySQL root and user
   passwords, a long random `JWT_PRIVATE_KEY`, and the admin email and
   password. Change the example admin password.
4. Start it with `docker compose up -d`, then open your hostname.

The Docker page in the manual may show a different version number than the
latest server release (14.0.11); use the instructions on the page you are
reading rather than a copy.

## First steps

Sign in as the admin, create a library and install a desktop client to sync
it. Encrypted libraries cannot be recovered if you lose the password.

## Documentation

- [Community edition Docker install](https://manual.seafile.com/latest/setup/setup_ce_by_docker/)
- [Manual](https://manual.seafile.com/latest/)
- [License of the server](https://github.com/haiwen/seafile-server/blob/master/LICENSE.txt)
