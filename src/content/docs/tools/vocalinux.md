---
title: Vocalinux
description: Voice dictation for Linux on X11 and Wayland that transcribes on your own machine and types the text into the focused app.
added: 2026-12-09
category: Utilities
tags:
- Accessibility
icon: vocalinux.svg
mark: VL
repository: https://github.com/VocaHQ/vocalinux
license: AGPL-3.0
managedHosting: false
screenshot:
  src: vocalinux.webp
  alt: "The Vocalinux home page showing the product name and a preview of the app"
  width: 1280
  height: 720
  credit: FOSS Index
  own: true
  captionNote: "Our own capture of the project's home page (vocalinux.com) on December 9, 2026. It shows the site, not our install of the app."
---

Vocalinux turns speech into typed text in whatever app has focus. It is a
desktop app for Linux on X11 and Wayland with a tray icon and a settings window.
After you download a model, the README says speech-to-text stays on your
machine. No account is needed.

You choose the engine in Settings: whisper.cpp is the default, with OpenAI
Whisper, Faster Whisper, VOSK and Parakeet as options. It can use a GPU through
Vulkan. Hold-to-talk uses Right Alt by default on new installs, and you can
switch to a toggle.

**There is an optional remote mode.** The README lists a remote HTTP API and a
self-hosted VocaGateway as engine choices in Settings, and it says they are not
on-device. They are off unless you set them up. Vocalinux is published by
VocaHQ, which has other products (VocaMac, VocaWin,
VocaPhone and VocaGateway). The Linux app is the AGPL-3.0 project listed here.
We did not look at the terms of the other products.

The v0.19.0 release notes say Vocalinux now turns off the telemetry that
onnxruntime sends by default. The repository was created in April 2025, and
the latest upstream release is v0.19.0 (December 3, 2026). Our one source for
its maturity is a podcast mention, which called it beta.

The license is AGPL-3.0 per the LICENSE file. It supports Ubuntu 24.04 and
later, Debian 12 and later, Fedora 42 and later, Arch and openSUSE Tumbleweed,
and needs Python 3.11 or later for the PyPI and source routes.

## Quick start

*Researched against upstream documentation on December 9, 2026. We did not install or run Vocalinux for this listing, so every step below comes from the project's own documentation, not from our own test.*

### Linux

The [README](https://github.com/VocaHQ/vocalinux#install) lists many routes.
The first two are the simplest.

The installer script. Read it before you run it:

```sh
curl -fsSL https://raw.githubusercontent.com/VocaHQ/vocalinux/main/install.sh -o /tmp/vl.sh
less /tmp/vl.sh
bash /tmp/vl.sh
```

It detects your hardware, recommends an engine, downloads a default model (about
74 MB for whisper.cpp tiny) and sets up the desktop integration.

Arch (AUR):

```sh
yay -S vocalinux
```

Other routes in the README: an AppImage (x86_64 and aarch64), a `.deb`, an
`.rpm`, a Flatpak from the project's own remote (not on Flathub), a Snap on the
edge channel, and PyPI.

### NixOS

The project ships a flake with a NixOS module. To try it:

```sh
nix run github:VocaHQ/vocalinux
```

To install it declaratively, per the project's
[Nix guide](https://github.com/VocaHQ/vocalinux/blob/main/packaging/nix/README.md),
add the flake input and enable the module:

```nix
inputs.vocalinux.url = "github:VocaHQ/vocalinux";
# in your modules:
imports = [ inputs.vocalinux.nixosModules.vocalinux ];
programs.vocalinux.enable = true;
```

On Wayland the guide says text injection can need your user in the `input` and
`uinput` groups. That group gives read access to every keyboard, so decide
deliberately. X11 sessions need neither.

## First steps

- Let the installer or the first run download a model.
- Click into a text field, hold Right Alt, speak, and release.
- Open Settings from the tray icon to change the engine, shortcut and audio
  device.
- Leave the remote and gateway engine options off unless you want audio to go to
  a server you chose.
- Read the text before you send it. Speech recognition makes mistakes.

Source: the [Vocalinux README](https://github.com/VocaHQ/vocalinux#readme)
and [Nix guide](https://github.com/VocaHQ/vocalinux/blob/main/packaging/nix/README.md).
