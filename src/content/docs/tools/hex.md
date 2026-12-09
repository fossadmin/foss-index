---
title: Hex
description: Local voice dictation for macOS, Windows and Linux that transcribes on your own device and pastes the text where your cursor is.
added: 2026-12-09
category: Utilities
tags:
- Accessibility
icon: hex.png
mark: HX
repository: https://github.com/anomalyco/hex
license: MIT
managedHosting: false
screenshot:
  src: hex.webp
  alt: "Hex settings window on the Output page: a list of steps every dictation runs (replace words, lowercase, no final period, smart quotes), a Try box showing a sample sentence before and after, and per-app overrides for Firefox, Slack, WezTerm and Zed"
  width: 1280
  height: 993
  credit: Hex
  own: false
  sourceUrl: https://github.com/anomalyco/hex/blob/dev/docs/images/output.png
  captionNote: "The project's own screenshot of its Output settings, from its README (MIT repository). It shows a development build, not our install."
---

Hex turns speech into text in whatever app has focus. You hold a shortcut,
speak, and let go, and the transcript is pasted at the cursor. The README
says the speech model runs on your device and that after the first model
download nothing leaves your machine.

It runs on macOS (Apple silicon), Windows (x64 and ARM64) and Linux (x86_64
and ARM64). You choose the speech model in Settings, from Parakeet, Whisper
large-v3-turbo, Qwen3-ASR and others, and you can add a GGUF model of your
own. An Output page runs each dictation through steps you pick, such as word
replacements and filler-word cleanup, with different steps per app. There is
also a `hex` command line that transcribes audio files and controls the
running app.

A few things go beyond dictation, and the README says which are off by
default or optional. Meetings records a call and writes a transcript (off by
default). Annotate records the screen while you draw and talk. An optional
rewrite step uses OpenCode, a separate AI coding tool, if you set it up. The
repository also contains Hex apps for iOS and Android keyboards, which we did
not check.

The name and logo belong to the project. This is an independent listing,
not an official Hex resource or an endorsement.

The repository's LICENSE file is MIT. The project is new: the repository was
created in July 2026 and is updated daily, with upstream's latest release
v3.7.0 on December 7, 2026. It takes no pull requests: the README asks for
issues instead. The download links and the self-updating dev channel are
served from anoma.ly, the project's own site, so check what you install and
which channel you are on. On Linux the x86_64 build needs a processor with
AVX2, and the settings window needs a Vulkan driver even when transcription
runs on the CPU.

## Quick start

*Researched against upstream documentation on December 9, 2026. We did not
install or run Hex for this listing, so every step below comes from the
README and the project's Linux and Nix guides, not from our own test.*

### Linux, macOS and Windows

Pick your system from the
[downloads table in the README](https://github.com/anomalyco/hex#downloads):

- macOS (Apple silicon): the DMG, or `brew install --cask anomalyco/tap/hex`
- Windows: the x64 or ARM64 installer
- Debian and Ubuntu: the `.deb`. Fedora and openSUSE: the `.rpm`.
  Both come in x86_64 and ARM64 builds
- Arch: `yay -S hex-bin`
- Any Linux: a stand-alone executable, or the install script. Read the
  script before you run it:

```sh
curl -fsSL https://anoma.ly/hex/install-linux.sh -o hex-install.sh
less hex-install.sh
sh hex-install.sh
```

Stable is the current release. Dev is the newest build and updates itself
from the dev channel. Linux targets i3 and X11, and wlroots-based Wayland
compositors such as Hyprland and Sway. Paste on KDE and GNOME goes through
the desktop's RemoteDesktop portal, per the
[Linux guide](https://github.com/anomalyco/hex/blob/dev/docs/linux.md).

### NixOS

The project's flake packages Hex for Linux only (`x86_64-linux` and
`aarch64-linux`). Per the [Nix guide](https://github.com/anomalyco/hex/blob/dev/docs/nix.md),
`aarch64-linux` evaluates but had not been built or run on real ARM64
hardware, and GNOME and KDE are outside what the flake promises. Add the flake as an
input, import its NixOS module and enable it. This installs Hex system-wide
and does not start a root service:

```nix
inputs.hex.url = "github:anomalyco/hex";
# in your modules:
imports = [ inputs.hex.nixosModules.hex ];
programs.hex.enable = true;
```

To try it first: `nix profile add github:anomalyco/hex`.

On NixOS the guide warns that Hex's own pinned nixpkgs can carry an older
glibc than your graphics drivers need, and then the window never opens. Make
Hex's nixpkgs follow yours with `inputs.hex.inputs.nixpkgs.follows = "nixpkgs";`.
Your system also needs a working audio session and a Vulkan driver.

## First steps

- On first run Hex downloads one speech model. On an English system that is
  Parakeet Unified English. The Settings picker offers more.
- Click into any text field, hold the shortcut, speak, then let go. The
  README also lets you set Tap mode, to start and stop with a press.
- Ctrl-Alt-V on Windows and Linux (Option-Shift-V on macOS) pastes the last
  dictation again.
- History keeps your dictations, searchable, for 7 days by default.
- `hex transcribe meeting.m4a` prints a transcript of a recording.
- Read the text before you send it. Speech recognition makes mistakes.

Source: the [Hex README](https://github.com/anomalyco/hex#readme),
[Linux guide](https://github.com/anomalyco/hex/blob/dev/docs/linux.md)
and [Nix guide](https://github.com/anomalyco/hex/blob/dev/docs/nix.md).
