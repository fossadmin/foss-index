---
title: fivem-fxmanifest-lint
description: "Check FiveM resource manifests for missing files and other common mistakes before restarting a server. Runs locally with Python."
added: 2026-12-20
category: Development
tags:
- FiveM
- Command line
- Linting
mark: FX
icon: fivem-fxmanifest-lint.svg
iconOriginal: true
repository: https://github.com/rpscripts/fivem-fxmanifest-lint
license: MIT
dripsEligible: false
screenshot:
  src: fivem-fxmanifest-lint.webp
  alt: "Terminal output from fivem-fxmanifest-lint v2.0.0 showing a passing manifest and FXM009 for a missing client script on line 3"
  width: 1060
  height: 555
  credit: fivem-fxmanifest-lint
  own: true
  terminal: true
  version: "2.0.0"
  captionNote: "Our own run on two sample manifests. Exit 0 means the first passed; exit 1 means the second referred to a script that did not exist."
---

fivem-fxmanifest-lint reads FiveM resource manifests as text and flags
problems such as missing script files, empty globs, duplicate declarations,
and older `__resource.lua` manifests. It does not execute Lua or need a
running game server, a game account, or a hosted service. The companion web
validator is separate from the local command-line tool listed here.

## Quick start
### Python CLI

1. Install Python 3.10 or newer. No Python packages are needed.
2. Download the source ZIP or tarball from the
   [v2.0.0 release](https://github.com/rpScripts/fivem-fxmanifest-lint/releases/tag/v2.0.0) and extract it.
   Keep `fxmanifest_lint.py` and `ruleset-v2.0.0.json` in the same folder.
3. From that folder, run the script on one resource directory or a directory containing several resources:

```sh
python3 fxmanifest_lint.py --version
python3 fxmanifest_lint.py path/to/resources
python3 fxmanifest_lint.py path/to/resources --format json
```

## First steps

Use `--fail-on-warnings` if your CI job should fail on warnings as well as
errors. Inspect the report before changing a resource file.

A missing client script is reported as `FXM009`. A clean lint report does not prove that the resource works in-game.

## Documentation

- [Project README](https://github.com/rpScripts/fivem-fxmanifest-lint)
- [MIT license at v2.0.0](https://github.com/rpScripts/fivem-fxmanifest-lint/blob/v2.0.0/LICENSE)
- [FiveM resource manifest reference](https://docs.fivem.net/docs/scripting-reference/resource-manifest/)
