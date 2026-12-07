---
title: Node-RED
description: "Flow-based programming in the browser: wire devices, APIs and services together with a visual editor."
added: 2026-12-06
category: Home automation
tags:
- Self-hosted
- Automation
- Docker
icon: node-red.svg
mark: NR
repository: https://github.com/node-red/node-red
license: Apache-2.0
screenshot:
  src: node-red.webp
  alt: "Node-RED flow editor with a node palette on the left, a canvas of wired nodes and the info sidebar on the right"
  width: 1258
  height: 832
  credit: "OpenJS Foundation and Node-RED contributors"
  sourceUrl: https://nodered.org/images/node-red-screenshot.png
  license: Apache-2.0
  captionNote: "The project's own screenshot from nodered.org (its site repository is Apache-2.0)."
---

Node-RED is a visual programming tool. You drag nodes onto a canvas and
wire them together: an MQTT message, a web request or a sensor reading goes
in one side, and a notification, a database write or a device command comes
out the other. It runs on Node.js, has thousands of community nodes and is
a common glue layer in home automation setups. It is an OpenJS Foundation
project.

Community nodes are separate packages with their own authors and licenses.
This listing covers Node-RED itself.

## Quick start

*Researched against Node-RED's documentation and GitHub release on
December 6, 2026. We have not installed Node-RED.*

### Docker

1. Run the official image: `docker run -it -p 1880:1880 --name mynodered nodered/node-red`
2. Open `http://localhost:1880`.

### npm

You need Node.js and npm.

1. Install it globally: `sudo npm install -g --unsafe-perm node-red`
2. Start it with `node-red`, then open `http://localhost:1880`.

## First steps

Drag an inject node and a debug node onto the canvas, wire them together
and press Deploy. The editor has no login by default. If the machine is
reachable by anyone else, turn on `adminAuth` in the settings file before
you build real flows.

## Documentation

- [Getting started](https://nodered.org/docs/getting-started/)
- [Running in Docker](https://nodered.org/docs/getting-started/docker)
- [License](https://github.com/node-red/node-red/blob/master/LICENSE)
