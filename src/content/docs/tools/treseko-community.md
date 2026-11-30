---
title: Treseko Community
description: Self-hosted software test management for QA teams - cases, runs, evidence, bugs and reports in one console.
added: 2026-11-30
category: Development
tags:
- Self-hosted
- Docker
icon: treseko-community.svg
mark: TC
repository: https://github.com/treseko/treseko-platform
license: AGPL-3.0-or-later
managedHosting: false
screenshot:
  src: treseko-community.webp
  alt: "Treseko Community quality dashboard with build summaries, execution trends, recent runs and failures"
  width: 1918
  height: 963
  credit: Treseko
  sourceUrl: https://github.com/treseko/treseko-platform/blob/d754425f4555db6bea9a6e67b76e91b604e97e49/screenshots/dashboard.png
  license: AGPL-3.0-or-later
  captionNote: "Project-published reference screenshot of version 1.0.4 with synthetic data; the current release is 1.0.8 and screens may differ. The interface shown is in Spanish, and its header carries the project's Premium branding."
---

Treseko Community is an open-source test management platform for QA and
development teams. It organizes test cases, suites, executions, evidence
and bugs in one web console, with dashboards and shareable reports built
as immutable snapshots of each build. You install it on your own server
with Docker Compose.

The stack is a FastAPI backend, a React frontend, PostgreSQL and Redis,
plus an optional automation worker that links Playwright, Cypress or
Selenium results back to QA records. Test cases can be classic, API or
conversational; a performance case type is reserved and has no executor
in this version. The optional Treseko Flow recorder extension is
distributed separately and is not part of this package.

**Open-core, disclosed up front.** This repository is the Community
Edition under AGPL-3.0-or-later; the project states that commercial
services and licensing infrastructure are not part of this publication.
Some features are Premium-gated, and the API for reporting external
execution results carries a shared weekly quota on Community. The
submission itself made all of this plain.

## Quick start

*Checked against the project's README and installation guide on November
29, 2026. Not tested by us: it needs Docker on a machine we did not run.*

Requirements: Docker 24+ and Docker Compose v2. Linux is recommended for
production installations.

### Linux or macOS

1. Clone the repository and enter it:
   `git clone https://github.com/treseko/treseko-platform.git && cd treseko-platform`
2. Run the local installer: `scripts/install_local_treseko.sh --http-port 9095`
3. The installer generates secrets, starts Docker Compose, creates the
   initial administrator and prints a temporary password.

### Windows (PowerShell)

1. Clone the repository and enter it:
   `git clone https://github.com/treseko/treseko-platform.git; cd treseko-platform`
2. Run `.\scripts\install_local_treseko.ps1 -HttpPort 9095`.
3. The installer generates secrets, starts Docker Compose and prints the
   initial administrator's temporary password.

## First steps

- Open `http://localhost:9095`, sign in as the printed administrator and
  change the temporary password at first login.
- A clean installation has no demo content: the administrator creates
  the first solution in the interface. `--with-demo` on the installer
  adds demo data for local evaluation only.
- Do not update a running installation with `git pull` and
  `docker compose up --build`. The project ships release packages with
  version-specific update instructions; do not delete volumes or
  secrets during an update.

## Why it's listed

QA work often sprawls across spreadsheets, issue trackers and evidence
folders. An AGPL self-hosted console that keeps cases, runs, evidence
and bugs in one place fits what this index exists to surface, and the
open-core boundary is disclosed plainly rather than discovered later.
The project is young with low adoption so far - worth knowing, not a
reason to hide it.

## Documentation

- [Project README (English)](https://github.com/treseko/treseko-platform/blob/main/README.en.md)
- [Installation and update guide](https://github.com/treseko/treseko-platform/blob/main/docs/en/INSTALLATION.md)
- [Screenshot gallery (33 reference screens)](https://github.com/treseko/treseko-platform/blob/main/screenshots/README.en.md)
- [Project source](https://github.com/treseko/treseko-platform)
