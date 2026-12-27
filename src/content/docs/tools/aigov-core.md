---
title: "AIGov Core"
description: "A self-hosted runtime that records evidence from AI workflows, checks it against rules and exports an audit trail."
added: 2026-12-27
category: Development
tags:
- Self-hosted
- Docker
- AI agents
icon: aigov-core.svg
mark: AG
iconOriginal: true
repository: https://github.com/AIGovDev/aigov-core
license: AGPL-3.0-only
screenshot:
  src: aigov-core.webp
  alt: "govai command help listing compliance-summary, check, explain and export-bundle"
  width: 1100
  height: 504
  credit: "AIGov Core"
  sourceUrl: https://github.com/AIGovDev/aigov-core/blob/main/docs/media/cli-help-v0.2.1.png
  license: "AGPL-3.0-only"
  captionNote: "The project's own image of selected help output from the 0.2.1 command-line package."
---

AIGov Core accepts structured evidence, evaluates policy rules and keeps a hash-linked ledger you can export. It records and checks evidence; it does not prove an action happened and does not by itself make you compliant with any law.

AGPL-3.0 applies to the current source. The older v1 release was Apache 2.0. The hosted AIGov Platform is a separate product and is not covered here.

## Quick start

*Checked against the project's own pages on December 27, 2026.*

### Docker Compose

You need Docker with Compose v2, `curl` and Python 3:

```sh
git clone https://github.com/AIGovDev/aigov-core.git
cd aigov-core
bash scripts/quickstart-local.sh
```

Read the script first. It builds and starts the service on `127.0.0.1:8088` with a test key, sends a sample event and checks it. `BLOCKED` is the expected result for the sample. Keep this development setup local.

## First steps

Look at the sample export and the verification result, then read the [runtime quickstart](https://github.com/AIGovDev/aigov-core/blob/main/docs/quickstart-runtime.md) before using real data or your own keys. To stop the local services:

```sh
docker compose --project-name aigov-quickstart down
```

## Documentation

- [Source and README](https://github.com/AIGovDev/aigov-core)
- [Scope](https://github.com/AIGovDev/aigov-core/blob/main/OPEN_SOURCE_SCOPE.md)
- [AGPL-3.0 license](https://github.com/AIGovDev/aigov-core/blob/main/LICENSE)
