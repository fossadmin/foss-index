---
title: WebDecoy Node SDK
description: Local-first bot detection for Node.js apps - tripwires, honeytokens and rate limits that run in your process with no account, no API key and no outbound calls.
added: 2026-11-30
category: Security
tags:
- Local-first
- Node.js
icon: webdecoy-node.svg
mark: WD
repository: https://github.com/WebDecoy/node
license: MIT
managedHosting: false
screenshot:
  src: webdecoy-node.webp
  alt: "JSON response from a local WebDecoy demo app showing a DENY decision with tripwire true on a controlled decoy route"
  width: 2000
  height: 120
  credit: WebDecoy Node SDK
  version: "v0.34.0"
  own: true
  captionNote: "Our capture of the project's own Express example running locally: the controlled decoy route's JSON response, a DENY tripwire verdict, while ordinary routes return ALLOW - with no account, API key or outbound call involved."
---

WebDecoy's Node SDK puts bot detection inside your own Node.js or edge
app. Instead of shipping requests to a third-party scoring API, it runs
local rules in your process: tripwires on scanner-bait paths, invisible
honeytoken links that real visitors never follow, and rate limiting.
The default monitor mode records verdicts without blocking anything, so
you can watch what would have been caught before you enforce a single
deny.

Local rules need no account, no API key and make no outbound calls -
the SDK and its adapters do not even read `WEBDECOY_API_KEY` from the
environment unless you pass one explicitly. Verdicts arrive as a
structured decision (ALLOW, DENY, THROTTLE and friends) with the
matched rule attached, so your app keeps the final say. Middleware
ships for Express, Fastify, Next.js and Hono, with the same rule set,
plus wrappers for `fetch` and `node:http`.

**Local first, hosted optional.** Passing an API key opts into
reporting to WebDecoy's hosted dashboard (the vendor's commercial
platform); every local rule keeps working without it. The project is
young and pre-1.0 (v0.34.0), so pin a version and expect the API to
move. We ran the repository's own Express example locally and watched
an ordinary route return ALLOW while its controlled decoy route
returned a DENY tripwire verdict, exactly as documented.

## Quick start

*Checked against the project's README on November 29, 2026. The core
tripwire flow was run by us locally using the repository's own Express
example; the framework adapters were read, not run.*

### Any Node app

1. Install the core package: `npm install @webdecoy/node`
2. Create a detector with a tripwire rule - `new WebDecoy({ rules:
   [tripwire({ paths: ['/.env', '/wp-config.php'] })] })` - and drop a
   `honeytoken()` decoy link into your HTML. Built-in scanner-bait
   paths (`/.git/config`, `/wp-config.php` and more) are included by
   default.
3. Inspect the verdict where you handle requests and start in monitor
   (dry-run) mode; flip `action: 'DENY'` only after reviewing what the
   tripwires catch.

### Express, Fastify, Next.js or Hono

Mount the adapter's middleware - `npm install @webdecoy/express
@webdecoy/node`, then `app.use(webdecoy({ rules: [...] }))` for
Express - and read `req.webdecoyDecision` downstream. The Fastify,
Next.js and Hono adapters take the same rules. The repository's
`examples/express-basic` app is a two-minute local demo: an ordinary
route passes while `/demo-decoy` returns a 404 with a DENY tripwire
verdict. Full API documentation lives at
[docs.webdecoy.com](https://docs.webdecoy.com/sdk-plugins/node-sdk/).

## Why it's listed

Bot defense usually means sending your traffic to someone else's cloud.
This SDK makes the first line of defense a library call with no data
leaving your app, monitor-first rollout, and an explicit, opt-in path
to the vendor's hosted dashboard rather than a quiet dependency on it.
The local-first core does the useful part for free.

## Documentation

- [Project README and quick start](https://github.com/WebDecoy/node#readme)
- [Node SDK documentation](https://docs.webdecoy.com/sdk-plugins/node-sdk/)
- [Runnable examples (Express and more)](https://github.com/WebDecoy/node/tree/main/examples)
- [Contributing guide](https://github.com/WebDecoy/node/blob/main/CONTRIBUTING.md)
