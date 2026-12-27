---
title: "Trishul SNMP"
description: "A Python SNMP library and command-line tool for polling devices and handling traps."
added: 2026-12-27
category: Development
tags:
- Networking
- Command line
icon: trishul-snmp.svg
mark: TS
iconOriginal: true
repository: https://github.com/tosumitdhaka/trishul-snmp
license: MIT
funding:
  githubSponsors: https://github.com/sponsors/tosumitdhaka
screenshot:
  src: trishul-snmp.webp
  alt: "Python terminal reading three network port counters twice with Trishul SNMP"
  width: 896
  height: 504
  credit: "Trishul SNMP"
  sourceUrl: https://github.com/tosumitdhaka/trishul-snmp/blob/main/docs/media/trishul-snmp-python-port-traffic.gif
  license: "MIT"
  captionNote: "A still from the project's own demo recording against a local simulator."
---

Trishul SNMP is a pure Python library for SNMPv1, v2c and v3 managers, responders and notifications, with a command-line tool. The maintainer also sells consulting, which is separate.

## Quick start

*Checked against the project's own pages on December 27, 2026.*

### pip

In a Python 3.10 or newer virtual environment:

```sh
python -m pip install trishul-snmp
trishul-snmp version
```

For encrypted SNMPv3, install `"trishul-snmp[v3]"`.

## First steps

Try the [localhost example](https://github.com/tosumitdhaka/trishul-snmp#quick-start) in the README. It runs a simulated agent and a manager on your own machine, so you need no device or MIB file.

## Documentation

- [Source and README](https://github.com/tosumitdhaka/trishul-snmp)
- [MIT license](https://github.com/tosumitdhaka/trishul-snmp/blob/main/LICENSE)
