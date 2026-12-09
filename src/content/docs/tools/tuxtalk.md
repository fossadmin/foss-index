---
title: TuxTalk
description: Offline voice dictation for Linux on Wayland and X11. Hold a key, talk, and the words appear where your cursor is.
added: 2026-12-09
category: Utilities
tags:
- Accessibility
icon: tuxtalk.svg
mark: TT
repository: https://github.com/ronb1964/TuxTalk
license: MIT
managedHosting: false
screenshot:
  src: tuxtalk.webp
  alt: "LibreOffice Writer with a letter being dictated and TuxTalk's small recording indicator showing it is listening"
  width: 1280
  height: 802
  credit: TuxTalk
  own: false
  sourceUrl: https://github.com/ronb1964/TuxTalk/blob/main/screenshots/dictating.png
  captionNote: "The project's own screenshot from its README (MIT repository). Not our install."
---

TuxTalk is voice dictation for Linux. You hold a key (F8 by default), speak,
and let go, and the text is typed into whichever app has focus. Press F9 to
toggle recording instead. The README says it runs offline and that nothing you
say leaves the computer. It was called TalkType before it was renamed.

It works on Wayland and X11, and the README lists GNOME, KDE, COSMIC, Sway and
Hyprland. It transcribes with Parakeet by default or with Whisper models you
pick in Preferences, and it can use a graphics card through Vulkan or CUDA. An
optional AI model on your own computer cleans up self-corrections ("no wait,
make that four") and can rewrite a dictation in a tone you name. That model is
a download of about 2.7 GB and needs about 3 GB of memory while it is on. It is
optional.

**The code is written by an AI.** The README says Claude, Anthropic's AI,
writes the code and the author tests it and uses it every day. The project
reports automated tests and virtual-machine runs on several distributions.
Decide for yourself how much weight that carries before you give it a keyboard
helper.

**First run asks for your admin password once.** TuxTalk installs a small
background service, the hotkey helper, so it can see its hotkeys on Wayland.
The README says that service only reports its own hotkeys and not what you
type, and you can check it with `systemctl status tuxtalk-hotkeys`. On a system
without systemd it puts you in the `input` group instead.

It is MIT licensed per the LICENSE file. It is a young project (created in
August 2025) with one main author. The latest upstream release is v0.26.0
(December 2, 2026). There is no Flatpak yet: the README says the Flatpak build
is not published for download. We found no NixOS package for it.

## Quick start

*Researched against upstream documentation on December 9, 2026. We did not install or run TuxTalk for this listing, so every step below comes from the project's own documentation, not from our own test.*

### Linux

Pick the route for your distribution. All of them are from the README's
[Installation section](https://github.com/ronb1964/TuxTalk#installation).

Arch (AUR):

```sh
yay -S tuxtalk-appimage
```

Debian, Ubuntu and Mint: download `tuxtalk_*_amd64.deb` from the
[releases page](https://github.com/ronb1964/TuxTalk/releases), then:

```sh
sudo apt install ./tuxtalk_*_amd64.deb
```

Fedora, RHEL and openSUSE: download `tuxtalk-*.x86_64.rpm`, then:

```sh
sudo dnf install ./tuxtalk-*.x86_64.rpm
```

Any distribution: download the AppImage from the releases page. It needs
`fusermount`, which most desktops have. If it will not start, install
`fuse3`.

```sh
chmod +x TuxTalk-v*.AppImage
./TuxTalk-v*.AppImage
```

The README also describes a from-source install into a Python virtual
environment (Python 3.10 to 3.14).

### NixOS

We found no NixOS package or module for TuxTalk, and the README does not
mention Nix. The AppImage route may run with `programs.appimage` enabled,
but we have not tried it, and the hotkey helper setup expects a regular
systemd layout. Treat NixOS as unsupported until the project says
otherwise.

## First steps

- The first run recommends a setup for your hardware and language. Accept it
  or look at the other choices.
- Click into a text field, hold F8, speak, and release. F9 starts and stops
  recording with one press each.
- If no hotkey works, open Preferences, then Advanced, then Show system check,
  and pick Fix Typing Permissions.
- The optional AI model for corrections is a separate download. You can skip
  it.
- Read the text before you send it. Speech recognition makes mistakes.

Source: the [TuxTalk README](https://github.com/ronb1964/TuxTalk#readme) and
the [project site](https://tuxtalk.app/).
