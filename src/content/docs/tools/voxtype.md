---
title: Voxtype
description: Push-to-talk dictation for Linux and macOS that transcribes speech locally and types the text at your cursor, with no cloud account.
added: 2026-11-26
category: Utilities
tags:
- Accessibility
icon: voxtype.svg
mark: VT
repository: https://github.com/peteonrails/voxtype
license: MIT
managedHosting: false
screenshot:
  src: voxtype.webp
  alt: "Voxtype project homepage with the headline Voice to Text for Linux and macOS, Local by Default and Open Source badges, Download and View on GitHub buttons, and the start of a terminal example"
  width: 1280
  height: 720
  credit: FOSS Index
  own: true
  captionNote: "Our capture of the project's homepage, voxtype.io, on November 26, 2026. Voxtype runs as a background daemon with no main window, so this shows the project site, not the tool."
---

Voxtype turns speech into typed text in whatever app has focus. Hold or tap a
hotkey, speak, and the transcript is typed at the cursor, or copied to the
clipboard when typing is not available. Speech recognition runs on your own
machine by default. The README states no cloud, no subscription and no
telemetry, with an optional remote Whisper server if you choose one.

It is built for Wayland compositors (Hyprland, niri, Sway, River, GNOME and
KDE are named), also works on X11, and has a macOS build for Apple Silicon.
It supports several recognition engines, including Whisper and Cohere
Transcribe, so you can trade speed against accuracy and language coverage.

The name and logo belong to the project. This is an independent listing,
not an official Voxtype resource or an endorsement.

The repository's LICENSE file is MIT. The project is about a year old and
moves fast: upstream's latest release is v1.3.2 (November 28, 2026), while
the nixpkgs-unstable package was still at 1.1.1 when we checked on
December 6, 2026. Models are
downloaded on first setup (the default `base.en` is 142 MB; the Cohere
engine is about 1.5 GB). Hotkey handling differs by compositor: some
compositors cannot bind a key release, so toggle mode is the portable choice.

## Quick start

*Researched against upstream documentation on November 26, 2026, plus two
narrow tests on one machine: NixOS with the niri compositor, a nixpkgs
`voxtype` package pinned to upstream v1.1.1, a compositor key bound to
`voxtype record toggle`, and the daemon started as a temporary systemd user
unit. Dictating into a WhatsApp message field typed the spoken text directly,
without pasting. With the Whisper `base.en` model on CPU (no GPU), the tester
reported a noticeable delay before the text appeared. After switching to the
Parakeet `parakeet-tdt-0.6b-v3-int8` model (downloaded with
`voxtype setup --download --model parakeet-tdt-0.6b-v3-int8`, using a local
override that enabled the ONNX engines in that package), the tester reported
the delay was much shorter. We took no measurements. We did not test other
engines, GPU acceleration, macOS, other distributions, the other install
methods below, or other apps' text fields. Those steps come from upstream
documentation only.*

### Linux and macOS

Pick the package for your system from the
[installation guide](https://github.com/peteonrails/voxtype/blob/main/docs/INSTALL.md):

- Arch: `paru -S voxtype-bin`
- Debian and Ubuntu: install the `.deb` from the releases page
- Fedora: install the `.rpm` from the releases page
- macOS (Apple Silicon): `brew install --cask peteonrails/voxtype/voxtype`

Then download a speech model and start the daemon. For a quick try, run it
in the foreground (upstream documents this for testing):

```sh
voxtype setup --download
voxtype -v daemon
```

To have it start on login, upstream recommends a systemd user service. Its
CLI lists `voxtype setup systemd` to install that service; do this first,
because `systemctl --user enable --now voxtype` only works once the unit
exists (some packages may ship one, so check yours):

```sh
voxtype setup systemd
systemctl --user enable --now voxtype
```

By default the hotkey is read from the keyboard device, which needs your
user in the `input` group (`sudo usermod -aG input $USER`, then log out and
back in). If you would rather bind a key in your compositor, set
`[hotkey] enabled = false` in `~/.config/voxtype/config.toml` and bind
`voxtype record toggle` (or `voxtype record start` and `voxtype record stop`
where your compositor supports key release).

### NixOS

Voxtype is in nixpkgs-unstable as `voxtype`; check the version against
[upstream releases](https://github.com/peteonrails/voxtype/releases) before
relying on newer features:

```nix
environment.systemPackages = [ pkgs.voxtype ];
```

Upstream also ships a flake with every variant (CPU, Vulkan, ROCm and ONNX
builds, per its install guide):

```sh
nix profile install github:peteonrails/voxtype#vulkan
```

Rebuild with `sudo nixos-rebuild switch` after editing your configuration,
then follow the model, daemon and hotkey steps above. There is no NixOS
service module in nixpkgs at check time, and we found no systemd unit in
the nixpkgs package recipe, so install the user service with
`voxtype setup systemd` or start the daemon from your session.

## First steps

- Run `voxtype setup` to check the install and download a model.
- Open any text field, press your hotkey, speak, then release it (or press
  again in toggle mode). The text appears at the cursor.
- Run `voxtype configure` to change the hotkey, engine, model and output
  mode without editing TOML by hand.
- Prefer `mode = "clipboard"` under `[output]` if typing into a particular
  app misbehaves, then paste with Ctrl+V.
- In our test, a muted default microphone made Whisper return the single word
  "you" for everything we said. If you get odd one-word results, check that
  your default source is not muted (`wpctl status` on PipeWire).
- Read the transcript before you send it. Speech recognition makes mistakes,
  and the project offers replacement tables for words it gets wrong.

Source: the [Voxtype README](https://github.com/peteonrails/voxtype#readme),
[installation guide](https://github.com/peteonrails/voxtype/blob/main/docs/INSTALL.md)
and [nixpkgs package](https://github.com/NixOS/nixpkgs/blob/nixpkgs-unstable/pkgs/by-name/vo/voxtype/package.nix).
