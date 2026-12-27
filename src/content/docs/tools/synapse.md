---
title: "Synapse (Matrix server)"
description: "A self-hosted Matrix homeserver for federated community messaging, maintained by Element."
added: 2026-12-20
category: Communication
tags:
- Self-hosted
- NixOS module
icon: synapse-mark.svg
mark: SY
iconOriginal: true
repository: https://github.com/element-hq/synapse
license: AGPL-3.0-or-later
nixosModule: services.matrix-synapse
screenshot:
  src: synapse.webp
  alt: "Synapse's own welcome page stating that the homeserver is running and a Matrix client is needed"
  width: 1280
  height: 800
  credit: "Synapse"
  own: true
  captionNote: "Local Synapse 1.165.0 welcome page, November 16, 2026. No messaging, federation or production deployment is shown. The Matrix logo belongs to The Matrix.org Foundation; no endorsement or affiliation is implied."
---

Synapse is a Matrix homeserver: it stores accounts and rooms and exchanges messages with other servers when federation is enabled. Matrix is the communication protocol, not the name of this application. People use a separate [Matrix client](https://matrix.org/ecosystem/clients/) to chat.

Element maintains Synapse under [AGPL-3.0-or-later](https://github.com/element-hq/synapse/blob/v1.167.1/LICENSE-AGPL-3.0), with a separate commercial license available. This listing covers the standalone open-source server, not Synapse Pro. Element calls its bundled Element Server Suite (ESS) the official deployment route, but also publishes standalone installation instructions. ESS editions have their own scope and terms; do not assume that every ESS component or commercial offer has Synapse's license.

## Quick start

Choose your server name before creating real accounts: it becomes part of Matrix IDs and cannot be changed later. Keep a local trial separate from a future production identity. The [installation guide](https://element-hq.github.io/synapse/latest/setup/installation.html) covers that choice and the supported standalone routes.

### Docker (local trial)

This follows the [upstream Docker instructions for 1.167.1](https://github.com/element-hq/synapse/blob/v1.167.1/docker/README.md), with a fixed version, anonymous statistics disabled and the published HTTP port restricted to this machine. It uses SQLite for evaluation, not the recommended production PostgreSQL database.

Generate configuration in a persistent named volume:

```bash
docker run -it --rm \
  --mount type=volume,src=synapse-data,dst=/data \
  -e SYNAPSE_SERVER_NAME=localhost \
  -e SYNAPSE_REPORT_STATS=no \
  matrixdotorg/synapse:v1.167.1 generate
```

Review the generated `homeserver.yaml` before running it. The named volume holds configuration, signing material, uploaded media and the trial database. Do not publish its contents or delete it while troubleshooting.

```bash
docker run -d --name synapse \
  --mount type=volume,src=synapse-data,dst=/data \
  -p 127.0.0.1:8008:8008 \
  matrixdotorg/synapse:v1.167.1
docker logs synapse
```

Open `http://localhost:8008`. The welcome page confirms the server process is listening; it is not a chat interface. You can also check `http://localhost:8008/_matrix/client/versions` for the supported client API versions. Stop with `docker stop synapse`; restart with `docker start synapse`. Do not remove the data volume.

### Linux packages and production planning

Use the [official installation guide](https://element-hq.github.io/synapse/latest/setup/installation.html) for distribution packages or a Python virtual environment. For a community server, plan PostgreSQL, HTTPS/reverse proxy, a stable server name and public URL, federation routing, registration policy, moderation and backups before inviting people. The Docker image does not bundle a TURN server; calling needs its own current Matrix calling setup.

A loopback-only SQLite trial is not a production recipe. Back up the database, media, signing keys and configuration together, and test restoring them. Keep secrets and access tokens out of chat and Git.

### NixOS

nixpkgs maintains [`services.matrix-synapse`](https://github.com/NixOS/nixpkgs/blob/master/nixos/modules/services/matrix/synapse.nix). This is a community packaging route, separate from Element's ESS deployment. Check the module in the exact nixpkgs revision your system uses before applying a configuration: database provisioning, listeners, HTTPS and federation need a coherent plan. Use `extraConfigFiles` for secrets rather than putting them in the world-readable Nix store. State defaults to `/var/lib/matrix-synapse`.

## First steps

- Keep public registration disabled until you have decided who can join and how abuse will be handled.
- Follow the Docker guide's `register_new_matrix_user` section to create the first account. It requires a `registration_shared_secret` in the local configuration and a restart. Enter the account password at the command's prompt, not as a shell argument. Remove the shared secret and restart when it is no longer needed.
- Connect with a Matrix client using your own homeserver URL. A client login test and a federated room test are separate checks from seeing the welcome page.
- Review the [federation guide](https://element-hq.github.io/synapse/latest/federate.html) before opening a real service to other servers.
- Community help is in [#synapse:matrix.org](https://matrix.to/#/#synapse:matrix.org). GitHub issues are for bugs and feature requests, not installation support. Element's subscription support is a separate commercial service.
