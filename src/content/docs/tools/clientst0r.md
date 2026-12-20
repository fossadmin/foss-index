---
title: "Clientst0r"
description: "Run a service desk and keep customer documentation on a server you manage."
added: 2026-12-20
category: Productivity
tags:
- Self-hosted
- Help desk
- Documentation
icon: clientst0r.png
mark: CS
repository: https://github.com/agit8or1/clientst0r
license: MIT
funding:
  githubSponsors: https://github.com/sponsors/agit8or1
dripsEligible: false
screenshot:
  src: clientst0r.webp
  alt: "Clientst0r's demo service dashboard with a map, alerts and connected services for Northwind Logistics"
  width: 1500
  height: 1017
  credit: "Clientst0r"
  sourceUrl: https://raw.githubusercontent.com/agit8or1/clientst0r/v3.17.913/docs/images/github/client-dashboard-dark.png
  captionNote: "Publisher's dashboard populated with synthetic data."
---

Clientst0r combines ticket queues, customer records and a documentation library for managed IT work. It runs on your own server, and its optional AI features are separate from writing tickets and documents.

## Quick start

### Docker Compose

Use the [Docker guide](https://github.com/agit8or1/clientst0r/blob/v3.17.913/docs/docker.md) and check out the [recorded release](https://github.com/agit8or1/clientst0r/releases/tag/v3.17.913). In that checkout, copy the example environment file. Set fresh values for the application secrets and database passwords, and set `BASE_URL` and `ALLOWED_HOSTS` for your test host.

```sh
cp .env.example .env
docker compose up -d
```

Put HTTPS in front as documented. Keep the environment file and any initial admin credentials private, and save the master key separately from database backups.

## First steps

Create one fictional customer, one ticket and one document. Sign in with a lower-privilege test account and check its access. Keep AI and mail disabled until you have reviewed their data paths.

## Documentation

- [Official setup and operating notes](https://github.com/agit8or1/clientst0r/blob/v3.17.913/docs/docker.md)
- [Recorded v3.17.913 release](https://github.com/agit8or1/clientst0r/releases/tag/v3.17.913)
- [Source and license](https://github.com/agit8or1/clientst0r)
