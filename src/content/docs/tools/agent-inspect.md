---
title: agent-inspect
description: "Record runs from a TypeScript agent and test which tools it used and in what order, even when the final answer looks right."
added: 2026-12-20
category: Development
tags:
- TypeScript
- Testing
- Command line
mark: AI
icon: agent-inspect.svg
iconOriginal: true
repository: https://github.com/rajudandigam/agent-inspect
license: MIT
dripsEligible: false
screenshot:
  src: agent-inspect.webp
  alt: "agent-inspect 6.31.52 reports equal final answers, passes the correct trace and flags the other for a wrong tool order, forbidden tool, and failed outcome"
  width: 1060
  height: 580
  credit: agent-inspect
  own: true
  terminal: true
  version: "6.31.52"
  captionNote: "Excerpt from our own run of the upstream synthetic example, in an offline disposable Linux VM."
---

agent-inspect records what a TypeScript agent does and tests the trace after the run. For example, a test can check that an agent looked up a policy before answering or that it never called a particular tool. It is a regression test and debugging aid, not a runtime permission boundary.

## Quick start

### npm and Node.js

Use Node.js 20 or newer. Copy the [upstream standalone example](https://github.com/rajudandigam/agent-inspect/tree/c02c0c85799b31997ac83de83a885226463de616/examples/starters/broken-agent-debugging) out of the repository into its own test folder. In that copy, replace the `workspace:*` version of `agent-inspect` in `package.json` with `6.31.52`. Then run:

```sh
npm install --ignore-scripts
node prove-same-output-wrong-path.mjs
```

Installation downloads npm dependencies. Once installed, this example uses synthetic inputs, no model key, and no network. It should print two runs with the same final answer: one passes and one fails because of how it got there.

## First steps

Start with a rule you can describe in one sentence, such as "look up policy before writing an answer." Add a synthetic run that should pass and one that should fail. Keep traces local while you get familiar with the output. Redaction is best effort, so review what a trace contains before sharing it. Optional provider integrations and exports can use the network.

Use the example to check trace order, forbidden tool calls and the recorded outcome. That trace test does not replace runtime permissions or validate a model provider or export integration.

## Documentation

- [Source and README](https://github.com/rajudandigam/agent-inspect)
- [npm package](https://www.npmjs.com/package/agent-inspect)
- [Network behavior](https://github.com/rajudandigam/agent-inspect/blob/main/docs/NETWORK-BEHAVIOR.md)
- [MIT license](https://github.com/rajudandigam/agent-inspect/blob/main/LICENSE)
