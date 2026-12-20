---
title: Submit a tool
description: Suggest an established open-source tool you actually use, even if it's your own project.
---

The index is hand-curated on purpose, so nothing is listed automatically: a person reviews each submission first. We aim to review suggestions weekly and inclusion isn't guaranteed.

## What we list, and what we pass on

<section class="submission-age-notice" aria-labelledby="submission-age-heading">
  <h3 id="submission-age-heading">90 DAYS MINIMUM</h3>
  <p><strong>Do not submit a project until it is at least 90 days old.</strong> We look for a public history of releases or commits.</p>
</section>

We list open-source tools that people can actually use and trust. Here is
what we look for:

- **It is still being worked on.** We list projects that were updated in the
  last 6 months, with a commit or a release.
- **It works on its own.** A tool for a closed product, such as a plugin
  or a companion app, is fine if it runs locally, is honest about what it
  needs, and says plainly that the closed product is required.
- **It is not mainly an ad.** We pass on tools that mostly exist to
  promote the publisher's own products, especially if they also send
  usage data to the publisher by default.
- **It is a real tool, not a lead for a service.** We pass on hosted
  copies of simple pages that are mostly there to show ads, and on tools
  that only work inside a closed product with no open use.
- **It is truly open source.** We pass on projects that are not, such as
  source-available code or licenses that are free only for non-commercial
  use.
- **It works without the publisher's service.** We pass on tools that need
  the publisher's own cloud account or paid service to be useful.
- **The code is what we list.** We list the open source code and show how
  to run it yourself. If a project's own hosted site has ads or tracking,
  we say so on the page.

If a tool has telemetry, a paid edition or an optional hosted service, say
so when you suggest it. That is not a reason to pass by itself, and we
describe it on the listing. These are guidelines, not a checklist. We
decide each one by hand.

Once a tool is listed, we can still mark or remove it if it changes. Read
the [removal and review policy](/about/#removal-and-review).

## What to include

- **A link to the project.** Its website or source repository is enough
  to start.
- **A support or contribute link, if the project has one.** Where
  people can donate, sponsor, or help with code, docs or translations.
  An official project link is best.
- **The name and one line on what it does.** Plain words, the way you
  would describe it to a colleague.
- **The app or edition, if there is more than one.** Some projects use
  different licenses for the app, the server or a paid version. Tell us
  which part you mean.
- **A category, if one fits.** Not sure? Say so and we will place it.
- **Anything else worth knowing** (optional): who it suits, why you
  like it, what to watch out for.

## How to send it

Open an issue on the [index's GitHub
repository](https://github.com/fossadmin/foss-index/issues/new?template=submit-a-tool.yml) with
the details above. That route needs a GitHub account. The project you
suggest does not have to live on GitHub - GitLab, Codeberg or its own
server works just the same; the issue is only how the suggestion
reaches us.

Comfortable editing the site? Pull requests are welcome too. Each
listing is one Markdown file under `src/content/docs/tools/`.

## What happens next

We check that the project is open source, maintained enough to
recommend, and useful to people who want to choose open-source software. Listing is
free and cannot be bought. If the tool goes in, its page links to the
project's own support channels so the people who rely on it can help
fund it.

Our bot acknowledges new suggestions and marks them **In review**. If a
project is clearly under 90 days old, the bot closes it as **Not planned**
instead. You can suggest it again when it reaches 90 days.

We work through the suggestions we can decide each Sunday. If we need more
information, we'll ask on the issue and leave it open while we wait. We put the
accepted listings in one pull request for a maintainer to review and merge.
Once your listing is live, the bot posts a link and instructions for adding a
[listing badge](/badge/) to your project, then closes the issue.
