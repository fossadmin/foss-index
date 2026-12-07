---
title: Soloknuckle
description: "Command-line safety gate for AI-written code: pre-push checks, git hooks, a CI gate and an MCP server."
added: 2026-12-06
category: Development
tags:
- AI
- Git
- CI
icon: soloknuckle.png
mark: SK
repository: https://github.com/z99wE/soloknuckle
license: ISC
screenshot:
  src: soloknuckle.webp
  alt: "Terminal text of npx soloknuckle check scoring security, testing, code quality, dependencies and documentation on an empty folder"
  width: 900
  height: 560
  credit: "Soloknuckle"
  own: true
  terminal: true
  version: "1.3.6"
  captionNote: "Our own run of soloknuckle 1.3.6 on an empty folder, so most scores are low by design. Condensed to the score lines and redrawn as plain text by us; the scores are the real output."
---

Soloknuckle is a Node command-line tool that scores a project for
production readiness and blocks risky changes. It scans for secrets, checks
tests, dependencies, accessibility and git hygiene, installs git hooks and
agent rules, and can run in CI with `check --strict`. It also runs as an MCP
server so a coding assistant can call it.

Checks run locally. A language model is only used by the optional `audit` and
`pr` commands, and then only if you pick a provider and enter its API key,
which is stored in `~/.soloknuckle/config.json`. A local Ollama model works
too. The project is young and has few stars; the README's many directory
badges are the project's own claims.

## Quick start

*On December 6, 2026 we ran `npx soloknuckle check` (version 1.3.6) in an
empty Git folder. It worked and printed the scores above. We did not test
`init`, the git hooks, the MCP server or any language model option.*

### npx

You need Node.js 20 or newer.

1. In your project folder, run `npx soloknuckle init`. It adds git hooks,
   AGENTS.md and editor rules, so review the changes it makes.
2. Run `npx soloknuckle check` before you push.
3. In CI, add the step `npx soloknuckle check --strict`.

## First steps

Fix what `check` lists, starting with security. Leave `audit` and `pr` until
you have decided which model provider, if any, you are comfortable sending
code to.

## Documentation

- [README](https://github.com/z99wE/soloknuckle#readme)
- [License](https://github.com/z99wE/soloknuckle/blob/main/LICENSE)
