---
title: Spug
description: "Self-hosted operations platform that manages servers over SSH with no agent: batch commands, web terminal, deployments, schedules and monitoring."
added: 2026-12-09
category: Infrastructure
tags:
- Self-hosted
- Docker
icon: spug.png
mark: SP
repository: https://github.com/openspug/spug
license: AGPL-3.0
managedHosting: false
screenshot:
  src: spug.webp
  alt: "Spug dashboard with a left menu (workbench, hosts, batch execution, deployment, pipelines, scheduled tasks, config center, monitoring, alerts), counts of apps, hosts, tasks and monitors, and an alert trend chart"
  width: 1280
  height: 724
  credit: Spug
  own: false
  sourceUrl: https://github.com/openspug/spug/blob/4.0/docs/img/4.0/en/dashboard.jpg
  captionNote: "The project's own English screenshot from its README (AGPL-3.0 repository). Not our install."
---

Spug is a web control panel for a small fleet of servers. It reaches your hosts
over SSH and installs nothing on them, which is why the README calls it
agent-free. It gives you host groups, batch command execution with reusable
templates, a terminal and file upload and download in the browser, application
build and deploy with review and rollback, pipelines, scheduled tasks, a
configuration store, monitoring and alerts. The interface is in English and
Simplified Chinese.

**It holds the keys to your servers.** Spug stores SSH credentials and can run
commands on every host you add. The project's security policy says the same.
Run it on a locked-down host behind HTTPS, limit who gets accounts, and keep
backups of its database. Treat a compromise of Spug as a compromise of every
host it manages.

**Change the defaults.** The Docker example uses a default database password
(`spug.cc`) when you do not set `SPUG_DB_PASSWORD`, and the public demo at
demo.spug.cc uses the login `admin` with the password `spug.cc` and resets
hourly. The Docker route generates a random admin password on first start. The
project's one-command install script (for a trial) defaults the admin password
to `spug.cc` unless you set `ADMIN_PASSWORD`.

**Optional outside services.** Spug can send alerts through the project's Push
Assistant (push.spug.cc, a separate messaging service by the maintainers) and
the code also calls api.spug.cc for WeChat login codes. You choose whether to
set those up. The README says Spug Cloud, a hosted version at a planned
$4.9 per server per month, is being researched and is not available.

The license is AGPL-3.0 per the LICENSE file. The repository was created in
2018. The latest release is v4.1.2 (November 4, 2026). The 4.0 branch is the
default branch and the README's English text is there.

## Quick start

*Researched against upstream documentation on December 9, 2026. We did not install or run Spug for this listing, so every step below comes from the project's own documentation, not from our own test.*

### Docker Compose

You need Docker 20.10.10 or later with the Compose plugin. The image
(`openspug/spug`, also on `ghcr.io/openspug/spug`) runs on amd64 and arm64 and
includes the back end and web UI. The compose file starts Spug and a MariaDB
database.

```sh
curl -fsSLO https://raw.githubusercontent.com/openspug/spug/4.0/docker-compose.yml
# set a database password, and optionally SPUG_ADMIN_PASSWORD, before the first start
SPUG_DB_PASSWORD='choose-your-own' docker compose up -d
docker compose logs spug | grep password
```

Open `http://<your-server>/` and log in as `admin` with the password from the
last command, or the one you set in `SPUG_ADMIN_PASSWORD`. The example
publishes port 80, sets the time zone to UTC and adds `SYS_ADMIN`, `/dev/fuse`
and an AppArmor setting so that file distribution (sshfs) works. The comments in
the file say to remove those three lines if you do not use that feature.

To update later: `docker compose pull && docker compose up -d`. The README
says data stays in the two named volumes.

### NixOS

We found no nixpkgs package for Spug and the README has no Nix instructions.
Run the Docker route with `virtualisation.docker.enable = true;`.

## First steps

- Add a credential (an SSH key is better than a password), then add your hosts
  and check connectivity from the Hosts page.
- Try a batch command on a test host before you use it on production.
- Create separate accounts and roles for people instead of sharing the admin
  login.
- Put it behind HTTPS, and do not expose port 80 to the internet as it is.

## Documentation

- [Installation guide](https://ops.spug.cc/en/docs/install-docker/)
- [User guide](https://ops.spug.cc/en/docs/about-spug/)
- [Security policy](https://github.com/openspug/spug/blob/4.0/SECURITY.md)
- [License](https://github.com/openspug/spug/blob/4.0/LICENSE)
