---
title: TheoremOS
description: Open-source Lean 4 research workbench and modular agent runtime - inspect AI proof attempts and re-verify the original theorem with the Lean kernel, from Westlake University.
added: 2026-11-30
category: Development
tags:
- Self-hosted
- Research
- Local-first
icon: theoremos.svg
mark: TO
repository: https://github.com/HuggingMath/theorem-os-harness
license: AGPL-3.0
managedHosting: false
screenshot:
  src: theoremos.webp
  alt: "The official TheoremOS practice exercise with the completed research route - review the plan, inspect the failing rfl attempt, guide the repair with Nat.zero_add - and the check receipts showing each goal's Lean kernel check passed"
  width: 1280
  height: 720
  credit: FOSS Index capture of the official TheoremOS practice exercise
  sourceUrl: https://app.theoremos.top/practice.html?lang=en
  version: "0.1.0"
  captionNote: "Our capture of the project's official browser exercise, run by us with no account or API key: we approved the plan, inspected the failing candidate, sent the repair guidance, and the receipts show the whole-problem Lean kernel check passing. The full hosted workbench is an allowlisted preview and needs your own model-provider key."
---

TheoremOS is a research workbench for mathematics with AI agents:
an agent proposes Lean 4 proof steps, and the original theorem is
re-checked independently by the Lean kernel before anything counts as
proved. A model claiming completion is never accepted on its own -
the project calls this zero-trust acceptance, and every attempt is
archived so a run can be paused, inspected and resumed. The five
research policies (search, evidence checks, scheduling, context and
roles) are replaceable versioned modules, so studies can be
reproduced against a pinned revision.

It comes from WestlakeNLP, the Natural Language Processing lab at
Westlake University, and is a stated research preview (v0.1.0). The
web workbench, the CLI runner, the modules and the test suite are
AGPL-3.0-only in this repository; the public proof archive and
product site live in a separate repository under rights-reserved
terms, which the project itself is plain about.

## Quick start

*Checked against the project's repository, documentation and hosted
exercise on November 29, 2026. We ran the preset Linux replay
firsthand on a clean machine (it passed with real Lean kernel checks
and no model calls) and completed the official browser exercise
without an account (see the screenshot). We did not run a live
model-backed research run: that needs your own provider key and can
incur provider charges.*

### Linux

The preset replay needs no API key and no model: it submits a
deliberately failing candidate, inspects the Lean diagnostic, repairs
it with `Nat.zero_add` and re-verifies the whole problem.

1. Install Git, Bun 1.2+, Node.js 22+, Python 3 and Bubblewrap, then
   the pinned compiler: `elan toolchain install leanprover/lean4:v4.36.0`.
2. Clone and install: `git clone https://github.com/HuggingMath/theorem-os-harness.git && cd theorem-os-harness && bun install --frozen-lockfile`.
3. Run the replay and read the result:
   `export THEOREMOS_REPLAY="$PWD/../theorem-os-runs/first-replay"`,
   then `bun run math doctor --lean-only`,
   `bun run math example replay --dir "$THEOREMOS_REPLAY"` and
   `bun run math inspect --run "$THEOREMOS_REPLAY/result.json"`.
   Only a final `evaluated_passed` means the checks passed on your
   machine. Running real problems with a model (`example resume`)
   calls your configured provider and can cost money.

### Web

1. The browser exercise at
   [app.theoremos.top/practice.html](https://app.theoremos.top/practice.html?lang=en)
   needs no account or key: approve the plan, inspect the failing
   `rfl` attempt, send the repair guidance, and read the per-goal
   Lean kernel check receipts.
2. The full cloud workbench at
   [app.theoremos.top](https://app.theoremos.top/) is an allowlisted
   preview: the project says access requires an approved email and a
   compatible model-provider (Responses API) key, and live runs may
   incur provider charges.

### Self-host

The workbench self-hosts with Docker Compose (web, worker and TeX
services), per the project's deployment guide: Linux, Docker Compose
and `/dev/fuse`, with about 30 GiB of disk headroom recommended per
concurrent Mathlib run. Build from the checked-out commit with
`docker compose -f apps/web/compose.yml build worker web tex` and
start with `docker compose -f apps/web/compose.yml up -d web`, or
pull the prebuilt GHCR images the project publishes for the same
commit. Keep your provider key in the compose environment, never in
chat or in Git.

## Why it's listed

AI proof tooling often asks you to trust the model's own word.
TheoremOS is built around the opposite instinct: independent Lean
kernel re-verification of the frozen original problem, archived
attempts, and swappable research modules you can pin and reproduce.
It is also honest about where it stands - a research preview from a
university lab, first public commits in October 2026, with the
allowlist and provider-key costs stated up front. That makes it a
promising preview to watch and shape rather than a finished product;
worth a recheck as it matures.

## Documentation

- [English README and quick start](https://github.com/HuggingMath/theorem-os-harness/blob/main/README.md)
- [Getting-started replay example](https://github.com/HuggingMath/theorem-os-harness/blob/main/examples/getting-started/README.md)
- [Usage guide](https://github.com/HuggingMath/theorem-os-harness/blob/main/docs/usage.md)
- [Web workbench deployment guide](https://github.com/HuggingMath/theorem-os-harness/blob/main/docs/web-workbench.md)
- [Solver modules M1-M5](https://github.com/HuggingMath/theorem-os-harness/blob/main/docs/solver-modules.md)
