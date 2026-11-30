---
title: Lumi Eggcracker
description: AI kill switch for Linux - stops an unapproved local AI workload and its whole process tree from outside that workload, with a receipt of what happened.
added: 2026-11-30
category: Monitoring
tags:
- Security
- Utilities
icon: lumi-eggcracker.svg
mark: LE
repository: https://github.com/noqt/Lumi-Eggcracker
license: Apache-2.0
managedHosting: false
screenshot:
  src: lumi-eggcracker.webp
  alt: "The recorded outcome panel of the official Lumi Eggcracker workflow demo: the target stopped, the separate test task survived the check, with the recorded trigger-to-empty measurement"
  width: 1280
  height: 720
  credit: FOSS Index capture of the official recorded Eggcracker workflow demo
  sourceUrl: https://noqt.no-qt.chatgpt.site/products/eggcracker/demo#outcome-heading
  version: "1.0.10"
  captionNote: "Our capture of the project's own recorded workflow. It is a historical synthetic result: it does not qualify your host, and the project says so itself. Nothing here ran on your device."
---

Lumi Eggcracker is an AI kill tool for Linux. When a local AI
workload is running and should not be, Eggcracker is built to
terminate the workload and everything it started - the complete
process tree, via cgroup v2 - and leave a receipt of what happened.
The design premise, drawn from a disclosed AI-agent breakout
incident, is that the kill switch cannot live inside the thing it is
meant to stop: Eggcracker watches and acts from outside the
workload's sandbox.

The current release (v1.0.10) is an intentionally limited alpha:
four qualified AI workload profiles on native Linux, an offline
boundary for explicitly selected workloads, and a stated boundary
the project asks testers to challenge. There is no telemetry.

## Quick start

*Checked against the project's repository, documentation and recorded
demo on November 29, 2026. We ran the project's offline observe-first
preview firsthand (checksum verified; benign, complete-match and
partial-match fixtures all behaved as documented). We did not run the
first-kill demonstration: it requires a disposable native Ubuntu
machine with root, and the project is explicit that nothing less
qualifies.*

### Linux

The safest first look is the project's offline preview: it downloads
a zipapp and synthetic fixtures, verifies the adjacent SHA-256, and
prints a deterministic result with no installation and no actuation.

1. Download the preview zipapp, its checksum and the three fixtures
   from `examples/observe-first/` in the repository, into one
   directory (Python 3.11+).
2. Verify the zipapp against its `.sha256` file before running
   anything; stop if it does not match.
3. Run `python3 lumi-eggcracker-observe-first.pyz benign.json`,
   then the `complete-match.json` and `partial-match.json`
   fixtures. Expect `NO_COMPLETE_MATCH` for the benign and partial
   inputs and `WOULD_ACT` for the complete match - no process is
   touched; the preview is synthetic and offline.

The real first-kill path is deliberately gated: a disposable native
Ubuntu host (never a workstation or a machine with data), root,
systemd, unified cgroup v2, at least 7 GiB of memory and 8 GiB free
disk, and a pinned source snapshot. It compiles a pinned llama.cpp
runner and, only after an explicit flag, downloads the third-party
Qwen model. The project's read-only host preflight makes no network
request and is the documented first step.

## Why it's listed

Most AI-safety tooling is advisory. Eggcracker is an enforcement
mechanism with an operator's paper trail, and the project argues its
own limits harder than most vendors argue their strengths:
LIMITATIONS.md, SECURITY_MODEL.md, a recorded synthetic demo labelled
as not a qualification, and a public review invitation ("run the
kill, find the miss"). The repository opened in August 2026 and has
no adoption to speak of yet - this is an alpha to watch and
challenge, not a control to trust blindly. Worth a recheck as
independent field use appears.

## Documentation

- [README and first-kill guide](https://github.com/noqt/Lumi-Eggcracker/blob/main/README.md)
- [Try it without installing](https://github.com/noqt/Lumi-Eggcracker/blob/main/TRY_IT.md)
- [Limitations](https://github.com/noqt/Lumi-Eggcracker/blob/main/LIMITATIONS.md)
- [Security model](https://github.com/noqt/Lumi-Eggcracker/blob/main/SECURITY_MODEL.md)
