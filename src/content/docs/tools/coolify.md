---
title: Coolify
description: "Self-hosted platform to deploy sites, apps, databases and services on your own servers over SSH, an alternative to Vercel, Heroku and Netlify."
added: 2026-12-06
category: Infrastructure
tags:
- Self-hosted
- Deployment
- Docker
icon: coolify.svg
mark: CO
repository: https://github.com/coollabsio/coolify
license: Apache-2.0
managedHosting: true
screenshot:
  src: coolify.webp
  alt: "Coolify dashboard in light mode listing projects, servers and resources"
  width: 1280
  height: 720
  credit: "Coolify contributors"
  sourceUrl: https://github.com/coollabsio/coolify/blob/main/.github/assets/screenshots/dashboard-light.png
  license: Apache-2.0
  captionNote: "The project's own dashboard screenshot from its README assets."
---

Coolify turns a Linux server you control into a deploy platform. You
connect it to a Git repository or a Docker image, and it builds, runs and
updates the app, sets up HTTPS, and can run databases and ready-made services
next to it. It manages other servers over SSH too. It is aimed at people who
want a Heroku or Vercel style workflow on their own hardware.

Three things to know first. **Telemetry is on by default**: the setting
"Anonymous telemetry" (installation counting and error reports) is enabled
on a new install, and you can turn it off under Settings, Advanced. **The
publisher runs a paid hosted version**, Coolify Cloud, next to the free
self-hosted one; the project says nothing in the self-hosted version is
locked behind a paywall. **The installer is a script run as root**, which
installs Docker if it is missing; it is best on a fresh server.

The latest stable release is v4.7.13 (December 19, 2026); a separate v4.8.0
release candidate is available. The project is about six years old and very active.

## Quick start

*Researched against Coolify's documentation, README and source on December 6,
2026. We have not installed it. We read the code for the telemetry default
(`do_not_track` defaults to false, so telemetry is on) and the Settings,
Advanced switch.*

### Install script

You need a Linux server with SSH access: 2 CPU cores, 2 GB RAM and 10 GB of
disk at minimum, on Debian, Ubuntu, Fedora, RHEL family, SUSE, Arch, Alpine
or 64-bit Raspberry Pi OS. A fresh server is recommended.

1. In a root shell (`sudo -i` first if you use sudo), run:
   `curl -fsSL https://cdn.coollabs.io/coolify/install.sh | bash`
   It is a script from the internet; you can read it first at
   `scripts/install.sh` in the repository.
2. When it finishes, follow the steps it prints. Open the dashboard on port
   8000 of your server and create the admin account right away, before anyone
   else can.
3. Under Settings, Advanced, set Anonymous telemetry to Disabled if you do not
   want installation counting and error reports.

## First steps

Add your server, connect a Git source and deploy one small app. Put the
dashboard behind a domain with HTTPS under Settings. Back up the Coolify
database and the `.env` file it creates; they hold your keys.

## Documentation

- [Start with self-hosted](https://coolify.io/docs/start-with-self-hosted)
- [Documentation](https://coolify.io/docs)
- [License](https://github.com/coollabsio/coolify/blob/main/LICENSE)
