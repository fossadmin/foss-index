---
title: Grocy
description: "Self-hosted household manager for groceries, stock, chores, meal plans and shopping lists."
added: 2026-12-06
category: Home
tags:
- Self-hosted
- Groceries
- Household
icon: grocy.svg
mark: GR
repository: https://github.com/grocy/grocy
license: MIT
screenshot:
  src: grocy.webp
  alt: "Grocy stock overview table listing products with amounts and best before dates in colored rows"
  width: 1280
  height: 720
  credit: "Grocy contributors"
  sourceUrl: https://github.com/grocy/grocy/blob/master/.github/publication_assets/stock.png
  license: MIT
  captionNote: "The project's own publication screenshot of the stock overview."
---

Grocy is "ERP beyond your fridge". It tracks what is in your pantry and
when it expires, builds shopping lists, plans meals, schedules chores and
keeps a battery and equipment log. It is a PHP web app with a SQLite
database, so a small server or a Raspberry Pi is enough.

Grocy is a hobby project run mostly by one maintainer. The last release we
saw was v4.7.1 in September 2026, with commits since. There is a public demo
at demo.grocy.info if you want to try it before installing.

## Quick start

*Researched against Grocy's documentation and GitHub release on December 6,
2026. We have not installed Grocy.*

### Release package

You need a web server with PHP and the extensions listed in the Grocy
README.

1. Download the latest release zip from
   [the releases page](https://github.com/grocy/grocy/releases) and unpack
   it.
2. Copy `config-dist.php` to `data/config.php`.
3. Point your web server's document root at the `public` folder.
4. Open the site and sign in with the default user `admin` and password
   `admin`. Change that password straight away.

### Docker

The Grocy project does not publish its own Docker image. The community
image from LinuxServer.io is the usual route; follow its documentation at
docs.linuxserver.io/images/docker-grocy. Grocy Desktop is also offered for
Windows.

## First steps

Change the admin password, then add a few products with their locations and
default quantities. Grocy is easier to keep up if you scan or enter things
when you shop.

## Documentation

- [Grocy README](https://github.com/grocy/grocy#readme)
- [Public demo](https://demo.grocy.info)
- [License](https://github.com/grocy/grocy/blob/master/LICENSE.md)
