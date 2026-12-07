---
title: AndrOBD
description: "Android app that reads car diagnostics, live data and fault codes through an ELM327 OBD adapter."
added: 2026-12-06
category: Home automation
tags:
- Cars
- Android
icon: androbd.png
mark: AO
repository: https://github.com/fr3ts0n/AndrOBD
license: GPL-3.0
screenshot:
  src: androbd.webp
  alt: "AndrOBD demo mode menu listing day or night view, save measurement, load measurement and settings over the app logo"
  width: 240
  height: 400
  credit: "AndrOBD contributors"
  sourceUrl: https://github.com/fr3ts0n/AndrOBD/blob/master/fastlane/metadata/android/en-US/images/phoneScreenshots/Screenshot_04.png
  license: GPL-3.0
  captionNote: "The project's own store screenshot, which shows the app's menu in demo mode."
---

AndrOBD connects an Android phone to your car's on-board diagnostics port
through an ELM327 compatible adapter. It reads and clears fault codes, shows
live sensor data as dashboards and graphs, records and replays measurements
and shows freeze frame data. Adapters connect over Bluetooth, USB or Wi-Fi.

The app has a built-in demo mode that simulates live data, so you can try
the screens without a car or an adapter. It is free, GPL-3.0, and funded by
donations through Liberapay.

You still need the adapter hardware, which AndrOBD does not sell. Cheap
adapters vary a lot in quality. Clearing fault codes changes what your car
reports, so read what a code means before you clear it.

## Quick start

*Researched against AndrOBD's README, F-Droid listing and GitHub releases on
December 6, 2026. We have not installed it or tested it with a car.*

### Android

1. Install it from [F-Droid](https://f-droid.org/packages/com.fr3ts0n.ecu.gui.androbd/)
   or download the APK from the
   [GitHub releases page](https://github.com/fr3ts0n/AndrOBD/releases).
2. Open the app and choose the demo mode to look around first.
3. For a real car, plug in an ELM327 adapter, pair it with the phone and
   pick it as the connection in the app settings.

## First steps

Start in demo mode, then connect to a parked car with the ignition on and
read the fault codes. The project wiki and FAQ cover adapter problems and
supported vehicles.

## Documentation

- [Wiki](https://github.com/fr3ts0n/AndrOBD/wiki)
- [FAQ](https://github.com/fr3ts0n/AndrOBD/wiki/Frequently-asked-questions)
- [License](https://github.com/fr3ts0n/AndrOBD/blob/master/LICENSE)
