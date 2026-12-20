---
title: "St0r"
description: "Manage an existing UrBackup server from a web dashboard for jobs, clients and file recovery."
added: 2026-12-20
category: Backup
tags:
- Self-hosted
- Backup
- Monitoring
icon: st0r.png
mark: ST
repository: https://github.com/agit8or1/st0r
license: MIT
funding:
  githubSponsors: https://github.com/sponsors/agit8or1
dripsEligible: false
screenshot:
  src: st0r.webp
  alt: "St0r dashboard showing online endpoints, recent backup jobs, storage use and endpoint status"
  width: 1500
  height: 1042
  credit: "St0r"
  sourceUrl: https://raw.githubusercontent.com/agit8or1/St0r/v3.2.162/docs/images/github/dashboard-light.png
  captionNote: "Publisher's dashboard populated with demo data."
---

St0r adds a browser interface for reviewing UrBackup activity, checking agents and browsing backed-up files. It does not replace UrBackup or prove your restores work. Keep your recovery plan separate until you have tested it with your own backups.

## Quick start

### Ubuntu or Debian

Use an Ubuntu or Debian test host with UrBackup Server 2.5.x. Read the [install guide](https://github.com/agit8or1/St0r/blob/v3.2.162/docs/installation.md), especially what the installer changes. For the recorded release, use its source checkout and read `install.sh` before running it rather than piping a download into a root shell.

```sh
sudo bash install.sh
```

Open the HTTPS address printed by the setup. If it uses a self-signed certificate, compare the reported fingerprint before trusting it.

## First steps

Pick a disposable endpoint and look for a completed job and an expendable file you can restore. Check the result against the original outside St0r. Do not count replication or an untested drill as a working recovery plan.

## Documentation

- [Official setup and operating notes](https://github.com/agit8or1/St0r/blob/v3.2.162/docs/installation.md)
- [Recorded v3.2.162 release](https://github.com/agit8or1/St0r/releases/tag/v3.2.162)
- [Source and license](https://github.com/agit8or1/St0r)
