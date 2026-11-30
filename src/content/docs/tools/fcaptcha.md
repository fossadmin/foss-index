---
title: FCaptcha
description: Self-hosted, invisible CAPTCHA that replaces Turnstile, reCAPTCHA or hCaptcha with a base-URL change - no puzzles, no third-party data sharing.
added: 2026-11-30
category: Security
tags:
- Self-hosted
- Docker
icon: fcaptcha.svg
mark: FC
repository: https://github.com/WebDecoy/FCaptcha
license: MIT
managedHosting: false
screenshot:
  src: fcaptcha.webp
  alt: "FCaptcha demo page showing the checkbox widget with an I'm-not-a-robot check and the invisible-mode form section below"
  width: 1280
  height: 720
  credit: FCaptcha
  version: "v1.53.0"
  own: true
  captionNote: "Our capture of the project's hosted demo page, showing the checkbox widget and the invisible-mode form. A self-hosted install serves the same widget from your own server."
---

FCaptcha (styled F***Captcha) is a self-hosted CAPTCHA for websites and
apps. It scores browser, interaction and environmental evidence instead
of showing image or audio puzzles, and it is built to drop in where
Turnstile, reCAPTCHA or hCaptcha already sits: it serves the same
`siteverify` contract on the same paths, so migrating a backend is a
base-URL change.

The widget ships 34 languages with right-to-left support and runs in
checkbox or invisible mode. The project says it verifies its WCAG 2.2
AA position in CI next to a panel of screen-reader, keyboard-only,
motor-tremor and elderly personas whose false-positive budget fails the
build when exceeded, and it publishes the measured browser traces
behind its scoring thresholds in the repository - we read these claims
in its documentation and CI config rather than re-running them. The
project is equally open about limits: some browser-internal agents
stay indistinguishable from a person in its paired tests, and the proof
of work is a liveness and timing gate, not a cost function.

**Self-hosted first.** Per the project's COMPLIANCE.md: no cookies, no
third-party data sharing, nothing written to disk, with every retention
window enumerated there. An optional hosted service run by WebDecoy (the same
vendor) exists with its own data handling; nothing here requires it.

## Quick start

*Checked against the project's README and guides on November 29, 2026.
Not tested by us beyond loading the project's hosted demo page.*

### Docker

1. Run the prebuilt image (Linux AMD64 and ARM64, no login or source
   build needed):
   `docker run -d --name fcaptcha -p 127.0.0.1:3000:3000 -e FCAPTCHA_SECRET="$(openssl rand -hex 32)" ghcr.io/webdecoy/fcaptcha:latest`
2. Open the demo page at `http://localhost:3000/demo/` and pass the
   checkbox once.
3. Add the widget to a form with a `data-fcaptcha` div and
   `http://localhost:3000/fcaptcha.js`, then point your backend's
   siteverify call at `http://localhost:3000/turnstile/v0/siteverify`
   (or the reCAPTCHA/hCaptcha path your app already uses).

Pin a release tag or digest instead of `:latest` for reproducible
deployments.

### Compose, Helm and more

The [Docker guide](https://github.com/WebDecoy/FCaptcha/blob/main/docker/README.md)
covers Compose, version pinning, upgrades, CapRover and Unraid. Helm
charts live under `charts/`, and `fly.toml` and `render.yaml` are in the
repository. Set `REDIS_URL` to share proof-of-work state across more
than one replica. Go, Python and Node servers are kept in lockstep;
INTEGRATIONS.md has recipes for Authentik, Gitea, Django and Flask-WTF,
and runnable examples cover Next.js, SvelteKit, Remix, Hono, FastAPI,
Django, Laravel, Supabase and Better Auth.

## Why it's listed

A contact form that needs bot protection usually means sending your
visitors' data to a third party. FCaptcha removes that trade: the same
drop-in contract, on your own server, with published scoring evidence
and, per the project, accessibility budgets enforced in CI. It is the most
adopted submission in the current queue and actively developed.

## Documentation

- [Project README and feature list](https://github.com/WebDecoy/FCaptcha#readme)
- [Installation guide](https://github.com/WebDecoy/FCaptcha/blob/main/INSTALLATION.md)
- [Compliance and retention windows](https://github.com/WebDecoy/FCaptcha/blob/main/COMPLIANCE.md)
- [Live demo](https://webdecoy.com/product/fcaptcha-demo/)
- [Container image (ghcr.io)](https://github.com/WebDecoy/FCaptcha/pkgs/container/fcaptcha)
