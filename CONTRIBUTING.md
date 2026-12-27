# Contributing

The FOSS Index is editorial: every listing is reviewed by a person before it
goes in, and we keep it that way.

## Suggest a tool

Suggest an established open-source tool you actually use, even if it's your own
project. Wait until it is at least 90 days old. We look for a public history of
releases or commits.

Open the [Submit a tool issue form](https://github.com/fossadmin/foss-index/issues/new?template=submit-a-tool.yml)
and tell us what the tool does and why you use it. The [Submit page](https://fossindex.org/submit/)
explains what we list and what to include. A suggestion isn't a listing: we check
the license, source and install docs first.

Our bot acknowledges new suggestions and sets their issue status to **In review**.
If a project is clearly under 90 days old, the bot explains why and closes the
issue as **Not planned** instead. You can suggest it again once it reaches 90 days.

We work through the suggestions we can decide each Sunday. We write the questions
and decisions ourselves and leave issues open when we're waiting for a reply.
The bot opens one pull request with the accepted listings. A maintainer reviews
and merges it. Once a listing is live, the bot posts its link and the
[listing badge](https://fossindex.org/badge/) instructions, then closes the issue.

## Report a mistake

Open an issue on this repository. Link the listing and the project's own
source that shows the correct fact (release page, license file, docs). A
screenshot of what looks wrong helps.

## Work on the site

The README covers running it locally and how the release and license data is
checked. Keep changes small and reviewable. Open a pull request against `main`
for us to review. Do not add tracking, accounts or
additional third-party scripts. The disclosed hosted-[Umami](https://fossindex.org/about/#what-about-privacy-here)
analytics counter is an intentional exception.

## Adding a listing

Start from `templates/new-listing.md`: it is the annotated skeleton every
listing follows, with the required frontmatter, the section order (Quick
start with method tabs, Docker first and NixOS last, then First steps) and
the checklist for the four data records each listing needs in `src/data/`.

Two guards enforce the contract, and both are wired into `npm run build`,
which fails if either one does:

- `scripts/listing-structure.test.mjs` (runs before the build) fails when a
  listing is missing required frontmatter, a required icon or screenshot,
  one of the four data records, or a required section, or when sections or
  method tabs are out of order. Explicit image exceptions are recorded in
  the test.
- `scripts/verify-rendered.mjs` (runs after the build) checks the built
  pages: the release block when a version is recorded, platform-support
  section, tagline, the "Before
  you install" box (right before Quick start, after the intro and
  screenshot), support panel, setup prompts and tag links are present and
  in the right order on every listing, matching their data records.

Run `npm run build` before proposing a listing; a green build means both
guards passed.

## Images and marks

Screenshots and icons come from the project's official material under its
stated terms, or from our own captures of the running software. If a project's
asset terms require permission, we ask first or ship without the image. Where
there is no usable official square logo, the listing shows our own two-letter
mark, labelled as ours. Do not
add images scraped from search results.
