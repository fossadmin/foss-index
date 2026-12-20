---
title: "ProPR"
description: "Self-host a dashboard and worker stack that turns selected GitHub issues into pull requests for human review."
added: 2026-12-20
category: Development
tags:
- Self-hosted
- AI agents
- GitHub
icon: propr.png
mark: "PR"
repository: https://github.com/integry/propr
license: Apache-2.0
dripsEligible: false
screenshot:
  src: propr.webp
  alt: "ProPR demo dashboard showing queued issues, running tasks, pull requests awaiting review and a history graph"
  width: 1280
  height: 960
  credit: "ProPR"
  sourceUrl: https://raw.githubusercontent.com/integry/propr/v0.9.4/docs/static/img/screenshots/0.9.0/dashboard.png
  captionNote: "Project-published read-only demo from v0.9.0."
---

ProPR runs coding agents on a server you control and routes selected GitHub issues into tasks. It keeps a run history and presents proposed changes for a human to review. Connect and paid providers are separate choices, not a requirement of the open-source stack.

## Quick start

### Docker setup with the ProPR CLI

Follow the [local setup guide](https://docs.propr.dev/docs/tutorials/setup-local) on a Linux x86-64 machine with Docker Compose and a supported Node.js version. The upstream guide documents at least 2 CPU cores, 4 GB RAM and 20 GB disk for a small evaluation.

```sh
npm install -g propr-cli
propr setup
```

The wizard defaults to Connect. For a setup without the hosted relay, choose your own GitHub App, restrict it to a repository you control and use the [App auth instructions](https://docs.propr.dev/docs/operations/github-auth) to configure it. Follow [polling intake](https://docs.propr.dev/docs/operations/deployment#issue-intake-modes) rather than the default routing WebSocket. Keep the App key and `.env` private. When selecting a model, read the [provider and model notes](https://docs.propr.dev/docs/features/agents-and-models) first; don’t enable a paid option unless you expect the charges.

## First steps

Open `http://localhost:5173` on the host and connect one throwaway GitHub repository. Start with an issue that contains no sensitive information, with the agent scoped to that repository. Keep automatic merges off and review any resulting pull request before merging.

## Documentation

- [Deployment and event intake](https://docs.propr.dev/docs/operations/deployment)
- [GitHub authentication](https://docs.propr.dev/docs/operations/github-auth)
- [Supported coding models](https://docs.propr.dev/docs/features/agents-and-models)
- [Source and license](https://github.com/integry/propr)
