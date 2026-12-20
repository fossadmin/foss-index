---
title: "Buildlume"
description: "Build Xcode projects and Swift packages on your Mac and package their output in a local folder."
added: 2026-12-20
category: Development
tags:
- Development tools
- Apple
- Local-first
icon: buildlume.png
mark: BL
repository: https://github.com/yambn/buildlume
license: MIT
dripsEligible: false
screenshot:
  src: buildlume.webp
  alt: "Buildlume Profiles and Projects workspace showing discovered projects, targets, schemes and signing settings"
  width: 1040
  height: 712
  credit: "Buildlume"
  sourceUrl: https://raw.githubusercontent.com/YamBN/Buildlume/v1.10.0/docs/screenshots/projects-dark.jpg
  captionNote: "Publisher's Projects and Profiles screenshot from the v1.10.0 repository."
---

Buildlume wraps the local steps for selecting a scheme, building and packaging an Apple-platform app. Save an IPA, DMG or ZIP where appropriate to a local folder. Installing on a device or distributing beyond your Mac has separate signing requirements.

## Quick start

### Xcode source build or macOS disk image

With full Xcode installed and selected, either download the official DMG from the [recorded release](https://github.com/YamBN/Buildlume/releases/tag/v1.10.0) or download that release's source. If macOS won't open the supplied app, open `Buildlume/Buildlume.xcodeproj` from the release source in Xcode and use Product → Run, as the [upstream guide](https://github.com/YamBN/Buildlume/tree/v1.10.0#readme) describes.

## First steps

Use a sample project. Choose a scheme in Settings → General, point output at a new writable local folder, then run a build and check the artifact in the history. Leave network destinations off until you need them.

## Documentation

- [Official setup and operating notes](https://github.com/YamBN/Buildlume/tree/v1.10.0#readme)
- [Recorded v1.10.0 release](https://github.com/YamBN/Buildlume/releases/tag/v1.10.0)
- [Source and license](https://github.com/YamBN/Buildlume)
