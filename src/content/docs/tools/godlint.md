---
title: "Godlint"
description: "A command-line checker that enforces repository rules across languages, locally and in CI."
added: 2026-12-27
category: Development
tags:
- Linting
- CI
- Command line
icon: godlint.svg
mark: GL
repository: https://github.com/tomerwave/godlint
license: MIT
screenshot:
  src: godlint.webp
  alt: "godlint check listing nine findings in a small demo project, including shell=True, eval and empty error handlers"
  width: 1600
  height: 1000
  credit: "Godlint"
  own: true
  terminal: true
  version: "0.16.0"
  captionNote: "Real output of godlint 0.16.0 on a made-up demo project, December 27, 2026, drawn from the captured terminal text."
---

Godlint checks a whole repository against rules for architecture, restricted imports and calls, complexity, logging and error handling. The rules are deterministic; no model decides whether a build passes.

## Quick start

*Checked against the project's own pages on December 27, 2026.*

### npm

```sh
npm install --save-dev @godlint/cli
```

### pip

```sh
pip install godlint
```

### Cargo

```sh
cargo install godlint-cli
```

### Homebrew

```sh
brew install tomerwave/tap/godlint
```

## First steps

Create `godlint.yaml`:

```yaml
version: 1
suites: [recommended@1]
```

Then run `godlint check` (with npm, `npx godlint check`). See the [rule reference](https://github.com/tomerwave/godlint/blob/main/docs/rules.md) for what each rule does and its limits.

## Documentation

- [Source and README](https://github.com/tomerwave/godlint)
- [Rule reference](https://github.com/tomerwave/godlint/blob/main/docs/rules.md)
- [MIT license](https://github.com/tomerwave/godlint/blob/main/LICENSE)
