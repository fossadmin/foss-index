---
title: "Rem0te"
description: "Self-hosted fleet monitoring and remote support for IT teams managing mostly Windows computers."
added: 2026-12-20
category: Infrastructure
tags:
- Self-hosted
- Monitoring
icon: rem0te.png
mark: RE
repository: https://github.com/agit8or1/rem0te
license: MIT
funding:
  githubSponsors: https://github.com/sponsors/agit8or1
screenshot:
  src: rem0te.webp
  alt: "Rem0te technician dashboard with a site outage notice, device and alert counts, and a ranked work queue"
  width: 1600
  height: 1111
  credit: "Rem0te"
  sourceUrl: https://github.com/agit8or1/rem0te/blob/9bd8bf31704b946d16980787063b5f2dc19b8f6e/docs/images/github/dashboard-dark.png
  captionNote: "Upstream screenshot shipped in v0.191.2. It shows the real console with fictitious customers and demo data, not the production fleet. No separate screenshot license is stated at the source."
---

Rem0te runs the fleet console and endpoint agents; a separate self-hosted RustDesk OSS server and client carry remote desktop sessions. RustDesk Pro is not required. Linux and macOS agents are read-only for endpoint management. Upstream documents a real fleet of four Windows computers, but most actions that change an endpoint were tested in simulation or a Windows Server lab.

## Quick start

### Ubuntu or Debian Server

1. Use a fresh Ubuntu 22.04 LTS or Debian 12 test host with a domain pointing to it. Read the [setup guide](https://github.com/agit8or1/rem0te/blob/v0.191.2/docs/setup.md) first: the installer changes host firewall rules and installs Caddy, PostgreSQL, systemd services and the separate RustDesk server.
2. Inspect the installer before running it. Replace the example domain and email with the test server's domain and the intended admin email:

   ```bash
   git clone https://github.com/agit8or1/rem0te
   cd rem0te
   sudo bash deploy/scripts/install.sh your-domain.example.com admin@example.com
   ```

3. Save the initial admin password privately. Sign in to the printed HTTPS address and open **Administration → Guided setup** (`/setup`). Review the RustDesk settings and account protections before enrolling a computer.

## First steps

Create a test customer, open **Devices → Add device**, and enroll one disposable Windows 10 or 11 computer you control. Confirm it checks in and shows the expected inventory. Before relying on a remote session restriction or enabling an endpoint action, check the upstream evidence for that specific feature and verify it on your test machines.

## Documentation

- [Setup guide](https://github.com/agit8or1/rem0te/blob/v0.191.2/docs/setup.md)
- [Agent capabilities and test evidence](https://github.com/agit8or1/rem0te/blob/v0.191.2/docs/capabilities.md)
- [Technician guide](https://github.com/agit8or1/rem0te/blob/v0.191.2/docs/technician-guide.md)
