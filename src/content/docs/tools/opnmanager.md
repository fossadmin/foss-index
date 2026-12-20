---
title: "OPNManager"
description: "Self-hosted monitoring and configuration management for teams that run OPNsense firewalls across multiple sites."
added: 2026-12-20
category: Networking
tags:
- Self-hosted
- Monitoring
icon: opnmanager.png
mark: OM
repository: https://github.com/agit8or1/opnmgr
license: MIT
funding:
  githubSponsors: https://github.com/sponsors/agit8or1
managedHosting: true
screenshot:
  src: opnmanager.webp
  alt: "OPNManager dashboard with fleet health totals and a table of firewall status, pending updates and configuration drift"
  width: 1600
  height: 1111
  credit: "OPNManager"
  sourceUrl: https://github.com/agit8or1/OPNMGR/blob/18bc7a44e7ca9a4083fbbb95105eda767c5515f9/docs/images/github/fleet-dashboard-dark.png
  captionNote: "Upstream demo screenshot shipped in v3.81.3. The interface is real, the fleet data is simulated. No separate screenshot license is stated at the source."
---

OPNManager puts firewall health, configuration drift and maintenance in one web console. The maintainer has validated OPNsense 26.7 in production; the project ships a signed OPNsense agent and a workflow for reviewing configuration changes. pfSense CE and Plus are lab and fixture support only, not production-validated, and writes are limited to devices designated as lab devices.

## Quick start

### Ubuntu Server

1. Start with a test host on Ubuntu 22.04 LTS or newer. The [upstream quick start](https://github.com/agit8or1/OPNMGR/blob/v3.81.3/README.md#quick-start) calls for PHP 8.0 or newer, Composer, MySQL 8.0 or MariaDB 10.6 or newer, and Apache 2.4 or Nginx 1.18 or newer. The commands below follow the Apache route. Set up HTTPS and a site for the checkout, and do not serve the `.env` file or internal directories over HTTP.
2. Get the source and initialize the database schema:

   ```bash
   cd /var/www
   git clone https://github.com/agit8or1/OPNMGR.git opnsense
   cd /var/www/opnsense
   composer install --no-dev
   mysql -u root -p < database/schema.sql
   cp .env.example .env
   chmod 640 .env
   ```

3. Create a dedicated local database user for `opnsense_fw` as shown in the guide. Set `DB_HOST`, `DB_NAME`, `DB_USER`, `DB_PASS` and `APP_URL` in `.env`, then initialize the master key and the first admin:

   ```bash
   php scripts/generate_master_key.php
   php scripts/create_admin.php
   ```

4. Set web-service ownership and enable the configured Apache site as shown in the guide. From the manager checkout, stage the matching agent package with `php scripts/stage_agent_package.php`. Wait for the staging script to report that the signed release is ready before enrolling anything.

## First steps

Open the manager over HTTPS and use **Add Firewall → Create & Get Key**. Start with a disposable OPNsense box that has outbound HTTPS to the manager. Follow the manager's install instructions, then paste the key into **Services → OPNManager Agent → Quick Enrollment** in OPNsense and check for the first heartbeat. Review configuration drift before enabling any write workflow, and keep a known-good backup and independent access to the firewall.

## Documentation

- [Server install and enrollment](https://github.com/agit8or1/OPNMGR/blob/v3.81.3/README.md#quick-start)
- [Platform and capability matrix](https://github.com/agit8or1/OPNMGR/blob/v3.81.3/docs/PLATFORMS.md)
- [Upgrades](https://github.com/agit8or1/OPNMGR/blob/v3.81.3/docs/UPGRADING.md)
