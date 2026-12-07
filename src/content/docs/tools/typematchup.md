---
title: TypeMatchup
description: A Pokémon type calculator you can run yourself - weaknesses, resistances and immunities for any one or two types, plus an open type-chart dataset.
added: 2026-12-06
category: Utilities
tags:
- Self-hosted
- Games
- Calculator
icon: typematchup.svg
mark: TM
repository: https://github.com/lincyang720/type-chart-calculator
license: MIT
managedHosting: false
screenshot:
  src: typematchup.webp
  alt: "TypeMatchup home page with the Dual Type Calculator open on Fire and Flying, with popular combination buttons and primary and secondary type pickers"
  width: 1280
  height: 720
  credit: TypeMatchup
  version: "1.0.0"
  own: true
  captionNote: "Our capture of the home page, built from the repository (commit 2df933d) and run locally with the advertising switches off, as the Quick start below describes."
---

TypeMatchup answers one question quickly: what is a Pokémon type
combination weak to, and what does it resist? Pick one or two types and
it shows the damage multipliers from 4x down to immune, using the
standard main-series chart. The app also has a team calculator, a battle
simulator with STAB, a page for each of the 18 types and per-Pokémon
pages.

The repository also ships a small open dataset of the type chart as CSV
and JSON (all 171 single and dual type combinations), a one-page
calculator with no dependencies, and a command-line calculator in
Python. Everything is MIT licensed.

**The project's own hosted site carries ads and analytics.** The
maintainer runs a copy at typematchup.org with Google AdSense and Umami
analytics. This page is about running the code yourself. Read the
Quick start before you do: the repository's production settings turn
the advertising scripts on, and the page template loads the
maintainer's Umami counter, so a plain build is not clean by default.

## Quick start

*Checked against the repository on December 6, 2026. We cloned it,
built it and opened the home page locally, with and without the
advertising switches, and counted the script tags in the output. We
did not use every calculator.*

### Self-host

You need Node.js and npm.

1. Clone [the repository](https://github.com/lincyang720/type-chart-calculator)
   and run `npm install` in it.
2. Build it with the advertising switches off, because the repository's
   `.env.production` sets both to true:
   `NEXT_PUBLIC_ADSENSE_ENABLED=false NEXT_PUBLIC_ADSENSE_CMP_READY=false npm run build`
3. Start it with `npm run start` and open
   [http://localhost:3000](http://localhost:3000).
4. To stop the maintainer's analytics too, delete the Umami `script` tag
   from `app/layout.tsx` before you build. It is hard-coded there, and
   there is no setting for it. The page also offers an optional
   analytics choice for visitors, which is off until they accept.

### One-page calculator

You do not need Node.js for this. Open `dataset/index.html` from a clone
in any browser. It is a single file with no dependencies. For scripts,
`dataset/typecalc.py` is a command-line version, and the CSV and JSON
files in `dataset/` hold the full chart.

## Why it's listed

Most type calculators are ad-covered websites. This one publishes the
code and the chart under MIT, so you can run it, read the numbers or use
the data in your own project. We listed it for the code and the dataset.
We built and loaded it, but did not check every Pokémon page.

## Documentation

- [Project README](https://github.com/lincyang720/type-chart-calculator#readme)
- [Dataset guide](https://github.com/lincyang720/type-chart-calculator/blob/main/dataset/README.md)
- [License](https://github.com/lincyang720/type-chart-calculator/blob/main/LICENSE)
