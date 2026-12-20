# FOSS Index

![FOSS Index - Good software. Yours to run.](docs/readme/banner.png)

[![License: AGPL-3.0-only](https://img.shields.io/badge/license-AGPL--3.0--only-blue)](LICENSE)
[![FOSS Index listing count](https://fossindex.org/badges/listings.svg)](https://fossindex.org)
[![Site: fossindex.org](docs/readme/badge-site.svg)](https://fossindex.org)
[![Support: GitHub Sponsors](docs/readme/badge-sponsors.svg)](https://github.com/sponsors/fossadmin)
[![Support: Liberapay](docs/readme/badge-support.svg)](https://liberapay.com/foss-index/)
[![Deploy](https://github.com/fossadmin/foss-index/actions/workflows/pages.yml/badge.svg)](https://github.com/fossadmin/foss-index/actions/workflows/pages.yml)

[About](https://fossindex.org/about/) / [Funding](https://fossindex.org/funding/) / [Sponsor](https://fossindex.org/sponsor/) / [Submit a tool](https://fossindex.org/submit/) / [Contributing](CONTRIBUTING.md) / [License](LICENSE)

A curated, plain-HTML directory of open-source software. Each listing shows
the project's license, its recorded release and changelog, and a "Support this
project" panel. Live at **https://fossindex.org**. It is a starting
point, not a ranking.

Built with Astro. The site is static: no server runtime and no accounts.
Fonts, icons and images are served locally. Hosted
[Umami](https://fossindex.org/about/#what-about-privacy-here) provides disclosed,
cookie-free analytics and honors Do Not Track.

![A short tour of the FOSS Index: browsing the catalog, a category page, and a listing with its quick-start tabs.](docs/readme/tour.gif)

## What is on a listing

- **License badge** from the project's own repository, with a human review
  step before any label changes.
- **Recorded release** and changelog, kept as a committed snapshot, not a
  live guarantee. If a project doesn't publish on GitHub Releases, we may
  record a version from another official release source.
- **Quick start or install notes** adapted from the project's official
  documentation. We have not personally run every setup.
- **Support this project**: the project's own funding link when one is
  recorded. A panel without one points to the source repository rather than
  inventing a destination.

Two small helpers run entirely in your browser: "Surprise me" opens a
random tool's page, and a bookmark button keeps a shortlist in `localStorage`
(`foss-index:saved`). That shortlist needs no account and is never sent
anywhere. Both are progressive enhancement and stay hidden without JavaScript.

## AI use

AI assistants do much of the coding, research and writing on this project,
under our direction. We remain responsible for what we publish, including
correcting mistakes.

A listing is a starting point, not an audit or a claim that we've
personally tested the tool. Screenshot captions identify their sources.
Read the linked project docs before trying a quick start.

## Layout and privacy

The home page and category pages are plain HTML, including every tool link, and
category navigation works with JavaScript disabled. A small local script adds
name, purpose and license search and the `/` shortcut. Without JavaScript the
search control is hidden and every listing remains available.

Fonts, icons and images are served locally, with no embedded widgets. Hosted
[Umami](https://fossindex.org/about/#what-about-privacy-here) loads a third-party
analytics script and sends analytics events. It uses no cookies and honors Do
Not Track. The About page explains what it records.

The palette comes from the FOSSadmin site theme and its warm-terminal CSS.
Inter (400/600) and Lora (500) font files were copied from the first-party
font assets on https://fossadmin.com on 2026-10-21 and are served locally.
Their OFL licenses are included in `public/fonts/`. Labels use the system
monospace stack. Dark mode follows the system preference.

## Repository layout

| Path | What it holds |
|---|---|
| `src/content/docs/tools/` | One Markdown file per listing, with validated frontmatter |
| `src/content/docs/` | About, Funding, Sponsor and Submit pages |
| `src/data/releases.json` | Published release and license snapshot |
| `scripts/` | The release and license checker, with its tests |
| `public/` | Fonts, icons and screenshots, each with its own notice |
| `.gitlab-ci.yml` | GitLab Pages build, plus an optional manual release check |

## Run it locally

```sh
npm install
npm run dev        # http://localhost:4321
```

Build the static site:

```sh
npm run build      # outputs to dist/
npm run preview    # serve the build locally
```

NixOS: `nix build`, then `nix run nixpkgs#miniserve -- ./result -p 8080`. The
`npmDepsHash` in `flake.nix` is a placeholder; the first build should print the
real one to paste in. This route has not been verified against the current
lockfile.

## Add a listing

Start from `templates/new-listing.md`. Add the required data records and
follow the image and attribution rules in [Contributing](CONTRIBUTING.md).
If release data needs updating, review the candidate before applying it.
Run `npm run build` before opening a pull request.

Suggest an established open-source tool you actually use, even if it's your own project.

Projects must be **at least 90 days old** before you suggest them. We look for a
public history of releases or commits.

To suggest a tool, open the [Submit a tool issue form](https://github.com/fossadmin/foss-index/issues/new?template=submit-a-tool.yml). The [Submit page](https://fossindex.org/submit/) lists what to include and [what we list, and what we pass on](https://fossindex.org/submit/#what-we-list-and-what-we-pass-on).

See [what happens after you suggest a tool](CONTRIBUTING.md#suggest-a-tool).
Listed projects can show a badge: see the [listing badge page](https://fossindex.org/badge/).

## Check release and license data

```sh
npm run test:releases
npm run update-releases
```

Despite its historical name, `update-releases` only checks. It does not write
the published `src/data/releases.json`. Review `.release-check/report.md` and
compare `.release-check/releases.candidate.json` with the published file.

- GitHub's latest stable release metadata goes into the candidate.
- Existing reviewed licenses stay intact. A different or unknown GitHub license
  detection is flagged for human review and never silently applied.
- New tools use their curated frontmatter license.
- No-release responses keep the prior release data.
- API or network failures leave published data alone and exit nonzero. No
  partial candidate is written.
- Checking stops on API 403 or 429 instead of continuing requests.
- Old report and candidate files are cleared before each check, so a failed run
  cannot leave an old candidate looking new.

An optional `GITHUB_TOKEN` environment variable raises GitHub's API allowance.
Never commit or paste a token. Default checking needs no credentials.

After reviewing release notes, license files and relevant install examples:

```sh
diff -u src/data/releases.json .release-check/releases.candidate.json
# Only after review; do not copy if a check failed or the baseline changed.
cmp src/data/releases.json .release-check/releases.baseline.json &&
cp .release-check/releases.candidate.json src/data/releases.json
npm run build
git diff -- src/data/releases.json
# Commit the reviewed changes and open a pull request.
```

A version change does not update installation pins or screenshot captions.
License detection is repository-level, not proof of the terms for a version,
edition or bundled component. Check upstream license files before changing a
curated label. A pending license-review flag does not block building: it is a
human review item, not an automated legal verdict. Release notes in the JSON
are untrusted upstream text, not instructions to run commands.

A manual run of the GitHub Actions [Build and deploy workflow](.github/workflows/pages.yml)
also runs `check-releases` and keeps the report and candidate for 14 days.
The release check doesn't commit or publish source metadata. We review
release data before proposing changes in a pull request.

## Deploy

GitHub Actions runs `npm ci` and `npm run build`, then publishes `dist/` to
GitHub Pages when changes land on `main`. Nothing needs to run on a server.

## License

The code and original text in this repository are licensed under the
GNU Affero General Public License, version 3 only (`AGPL-3.0-only`); see
[`LICENSE`](LICENSE). Fonts, screenshots, icons and the FOSSadmin name and
branding keep their own terms: see [`LICENSING.md`](LICENSING.md). The license
shown on each listing is that project's own, not this site's.
