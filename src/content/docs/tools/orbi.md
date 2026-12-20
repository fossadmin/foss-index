---
title: "Orbi"
description: "Self-hosted Linux runner that turns labeled GitHub issues into pull requests using a model you choose."
added: 2026-12-20
category: Development
tags:
- Self-hosted
- AI agents
- Automation
icon: orbi.svg
mark: OR
repository: https://github.com/orbi-build/orbi
license: AGPL-3.0
managedHosting: true
screenshot:
  src: orbi.webp
  alt: "GitHub preview card for Orbi pull request #193, titled Log the active Issue context when the Runner is stopped"
  width: 1200
  height: 600
  credit: "Orbi"
  sourceUrl: https://orbi.build/img/pr-193.png
  captionNote: "GitHub preview card for pull request #193, which was merged in the Orbi repository. It does not establish what a particular model or setup can deliver. No separate screenshot license is stated at the source."
---

Orbi watches a GitHub issue queue, runs Pi in a separate Git worktree and can open a pull request for the result. The self-hosted runner uses GitHub CLI and a model provider you configure; it does not need Orbi Cloud. Orbi can also merge after its own review and checks, which are not human approval.

## Quick start

### Linux

1. Start with a disposable GitHub repository and a Linux host with a systemd user session. **Before setup**, configure branch protection or a ruleset that requires a human review and gives the runner no bypass. Upstream has not verified its macOS launchd route on real hardware.
2. Follow [Getting started](https://docs.orbi.build/getting-started) to install Git, `gh`, `uv` and Pi. Sign into GitHub CLI with a test identity that has only the repository access it needs. The documented editable install below lets `uv` provision Python 3.14 on a host with older system Python:

   ```bash
   git clone https://github.com/orbi-build/orbi.git
   cd orbi
   uv tool install --force --reinstall --editable --python 3.14 .
   orbi --help
   ```

3. Clone the disposable repo separately. Follow **External single-repo mode** in the guide to create `orbi.toml`: point `repo_dir` and `source_repos` at your test repo and `deploy_home` at the Orbi checkout. Configure a Pi provider or a compatible endpoint and verify the model responds. Review what code and prompts that provider can receive and any usage charges.
4. From the Orbi checkout, use `orbi check` for preflight before `orbi setup`. Setup changes GitHub labels and enables the systemd user timer. Do not run it until the test repo, credentials and merge rules are in place.

## First steps

Put a small, harmless issue in the disposable repo and label it `ai-ready` when you're ready for the runner to act. Watch the issue and review anything it opens on GitHub. Check that the branch rules actually prevent an unattended merge. A provider that passes the connection check is not guaranteed to finish a pull request.

## Documentation

- [Getting started](https://docs.orbi.build/getting-started)
- [One-time setup](https://docs.orbi.build/setup)
- [License choice](https://github.com/orbi-build/orbi/blob/v0.7.93/README.md#license): this listing is for Orbi under GNU AGPL v3, an option users can choose. The separately offered Sustainable Use License is not the basis for inclusion.
