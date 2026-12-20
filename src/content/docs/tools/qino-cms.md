---
title: Qino CMS
description: "A self-hosted content management system for teams that want to edit a website in place and review its version history."
added: 2026-12-20
category: Development
tags:
- Self-hosted
icon: qino-cms.svg
mark: QC
repository: https://github.com/qinojs/cms
license: MIT
screenshot:
  src: qino-cms.webp
  alt: "Qino CMS editing a sample coffee site with the purple editor toolbar along the right edge"
  width: 1265
  height: 712
  credit: Qino CMS
  sourceUrl: https://github.com/qinojs/cms/blob/0153c23ba9413e95f1ab82bdebcd75b6c6b0dded/docs/images/qino-cms-live-editor.jpg
  captionNote: "Demo site from the project's README. The version shown is not stated."
---

Qino CMS lets editors change text directly on a web page and review earlier versions. Developers can add layouts and content types. The self-hosted starter gives you sample pages and a form to try before building your own site.

## Quick start

### Node.js 26

With Node.js 26, install the recorded release in an empty folder. The starter uses SQLite by default.

```sh
npm install qinojs@0.8.0
```

Save the [starter's documented server file](https://docs.qino.schwups.ch/en/docs/cms-starter/) as `server.ts`:

```ts
import { App, sys } from "qinojs";

const app = new App({
  dir: import.meta.resolve("./"),
});
const store = import.meta.resolve(
  "./node_modules/qinojs/module/store.json",
);
app.stores.add(store).add("starter.cms");
await app.init();

sys.serve(
  { port: 8080, hostname: "127.0.0.1" },
  app.fetch,
);
```

Start the server. This example listens only on your machine.

```sh
node --import qinojs/node server.ts
```

## First steps

Open `http://localhost:8080/login` and sign in as `su` with the password printed on first start. Turn on editing in the top-right corner and open **First steps** from the menu. Make a small edit on a sample page and check its version history. Try the sample contact form with fictional data, then check what it records and who can read those logs before making the site public.

## Documentation

- [Start a CMS site](https://docs.qino.schwups.ch/en/docs/cms-starter/)
- [Build a CMS module](https://docs.qino.schwups.ch/en/docs/cms/)
- [What the self-hosted starter records](https://github.com/qinojs/cms#what-does-the-self-hosted-starter-record)
