---
title: ALR
description: "Local-first Rust decision runtime that learns to answer repeated decisions on your machine, with a REST API and an MCP server."
added: 2026-12-06
category: Development
tags:
- AI
- Rust
- Local-first
icon: alr.png
mark: AL
repository: https://github.com/dilneiss/alr
license: MIT
screenshot:
  src: alr.webp
  alt: "ALR Learning Lab screen with baseline and accuracy figures and a JSON result for a refund request"
  width: 1280
  height: 655
  credit: "ALR contributors"
  sourceUrl: https://github.com/dilneiss/alr/blob/main/static/learning-lab-v2.png
  license: MIT
  captionNote: "The project's own screenshot of its Learning Lab page in the repository."
---

ALR is a decision runtime written in Rust. You give it choices, such as
which category a support ticket belongs to, and it answers locally. An
optional "teacher" (a language model you configure) can label examples, and
ALR then learns to answer repeats without calling the teacher again. It has a
REST endpoint (`/v1/decisions`), an MCP server and a browser playground.

**It is young and pre-release.** The repository was created in September 2026,
which is under our 90-day guide, and its only releases are development
pre-releases (`v0.1.0-dev`). Expect rough edges. The licence is MIT: the
submission said "MIT or Apache-2.0", but the repository's LICENSE file is MIT
only.

The minimal build works without any account or model download. Teachers need
an API key for the provider you pick, and the optional ONNX models are a
download of about 932 MB that you start yourself.

## Quick start

*Researched against ALR's README and repository on December 6, 2026. We have
not built or run ALR.*

### Build from source

You need Git and a Rust toolchain.

1. Clone it: `git clone https://github.com/dilneiss/alr.git` and `cd alr`
2. Build the minimal binary:
   `cargo build --release --locked -p alr-cli --bin alr --no-default-features --target-dir target/minimal-release`
3. Create a `.env` file with `ALR_PLAYGROUND_PASSWORD` and `ALR_API_KEY`. Make
   your own values, for example with `openssl rand -hex 24`. Keep the file
   out of Git and never paste the values into chat.
4. Start the playground: `./target/minimal-release/release/alr playground --port 3000`
5. Check it: `curl http://127.0.0.1:3000/health`

### Docker Compose

The repository has a compose file that runs ALR with Qdrant on loopback ports
3000, 3800 and 4000. Follow the README's Docker section and set your own
`.env` values first.

## First steps

Open `http://127.0.0.1:3000` and sign in with your playground password. Keep
it on localhost: do not expose the port to the internet as it is.

## Documentation

- [README](https://github.com/dilneiss/alr#readme)
- [License](https://github.com/dilneiss/alr/blob/main/LICENSE)
