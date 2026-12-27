# AGENTS.md

Guidance for AI coding assistants working on this repository. Written
2026-11-17 as a forward-looking convention; it describes how to work on the
project from here on. For anything not covered here, follow README.md and
CONTRIBUTING.md.

## Project

FOSS Index (https://fossindex.org) is a curated, editorial directory of
open-source software. Static Astro site deployed to GitHub Pages. Licensed
AGPL-3.0-only. Every listing is reviewed by a person before it goes in; keep
it that way.

## Commands

- `npm install` then `npm run dev` - local preview at http://localhost:4321
- `npm run build` - full check + build. `prebuild` runs `npm test` (including
  `scripts/listing-structure.test.mjs`), `postbuild` runs
  `scripts/verify-rendered.mjs` on the built pages. The build fails if any
  guard fails. Run this before proposing any listing or content change.
- `npm run preview` - serve the built site locally.
- `npm run test:releases` - unit tests for the release checker.
- `npm run update-releases` - CHECK ONLY. Writes a candidate file and report
  under `.release-check/`; never edits published data. A human reviews the
  report and diffs the candidate against `src/data/releases.json` before
  anything is copied over. Never copy a candidate after a failed check.

## Layout

- `src/content/docs/tools/<slug>.md` - one file per listing.
- `templates/new-listing.md` - annotated skeleton every listing starts from.
- `src/data/` - four records every listing must have:
  `platform-support.json`, `decision-briefs.json`, `contribute-routes.json`,
  `setup-prompts.json`.
- `public/icons/`, `public/screenshots/` - self-hosted assets with
  `NOTICE.md` attribution and `screenshots/licenses/` texts where required.
- `scripts/` - the guards and the release checker.
- Page order on every tool page: title and platforms, the tagline (the
  `heading` in `decision-briefs.json`), the intro and screenshot, the
  "Before you install" box, then Quick start. The box has no "Give back"
  link; keep `actions` to outside links only.

## Listing contract

- Start from `templates/new-listing.md`; fill every frontmatter field.
- Section order: Quick start (method tabs, Docker first and NixOS last),
  then First steps. The structure test enforces this.
- Add the listing's four `src/data/` records in the same change.
- Icon and screenshot: the project's official material used under its stated
  terms (with NOTICE.md entries), or our own capture of the running software.
  If the asset terms require permission, ask first or ship without the image.
  An icon is never left empty: with no usable official square logo, use our
  own two-letter mark and set `iconOriginal: true`.
  Never use images scraped from search results. Screenshot captions identify
  their source.
- All links official: project-owned sites, docs, repos and funding pages.
  Verify against the project's own declarations; when no official route
  exists, omit the field rather than link a third party.
- FOSS only: OSI-approved licenses. If a candidate's license does not
  qualify, it does not go in.
- Quick-start content comes from each project's current documentation, and
  license details from upstream license files. License detection in the
  release checker is a repository-level hint, not a legal verdict.

## Site rules

- Works without JavaScript; scripts are progressive enhancement only.
- Do not add tracking, accounts or third-party scripts. The disclosed Umami
  counter is the one intentional exception.
- No per-page claims about what we have or have not tested; the About page
  carries the site-wide disclaimer and AI-use disclosure. Captions keep
  image attribution.
- Keep changes small and reviewable.

## Commits

- Use the actual contributor identity. The authorized bot uses its own GitHub
  identity for commits and pull requests.
- When AI meaningfully contributed to a commit's code, research or writing,
  add an `Assisted-by:` trailer naming the tool that helped, e.g.
  `Assisted-by: Instinct AI`, one trailer per tool. Genuinely manual commits
  need no trailer. Never rewrite or relabel existing history.
- The authorized bot pushes approved work only to topic branches and opens
  pull requests. A maintainer reviews and merges. The bot does not push to
  `main`, merge, enable auto-merge, or deploy on its own.

## Boundaries

Do not add services, accounts, deployment changes, analytics or external
dependencies without the maintainer's explicit approval. When asked to
review or audit, report findings only; do not change, install, commit or
push anything unless asked.

## Agent skills

### Issue tracker

Issues are tracked in GitHub Issues for `fossadmin/foss-index` (uses `gh`). See `docs/agents/issue-tracker.md`.

### Triage labels

See `docs/agents/triage-labels.md` for general triage roles. Listing
suggestions use the native issue Status, not triage labels. The approved
automated replies are described in `docs/agents/issue-tracker.md`.

### Domain docs

Single-context layout (`GLOSSARY.md` + `docs/adr/` at repo root). See `docs/agents/domain.md`.
