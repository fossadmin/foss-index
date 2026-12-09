---
title: Myna
description: Offline speech-to-text for Ubuntu Desktop from Canonical. Press a key, speak, and the transcript is typed into the focused app.
added: 2026-12-09
category: Utilities
tags:
- Accessibility
icon: myna.svg
mark: MY
repository: https://github.com/canonical/myna
license: AGPL-3.0-or-later
managedHosting: false
screenshot:
  src: myna.webp
  alt: "The Myna repository page on GitHub, showing its README with the heavy-development warning and the install section"
  width: 1280
  height: 720
  credit: FOSS Index
  own: true
  captionNote: "Our own capture of the project's GitHub page on December 9, 2026. The project publishes no app screenshot we could use, so this shows the repository, not the app."
---

Myna is offline speech-to-text for Ubuntu Desktop. You press a key, speak, and
the transcript is typed into the focused app. Per the README, nothing leaves the
machine: the speech models run in confined snaps on your own computer.

Canonical publishes it, and the repository is AGPL-3.0-or-later per the README
and LICENSE file. Canonical announced it as a technology preview in October
2026 (see the
[Ubuntu blog post](https://ubuntu.com/blog/myna-speech-to-text-technology-preview-available)).
The README warns that Myna is in heavy development and that major breaking
changes are likely before a stable release. The latest upstream release is
v0.3.3 (November 19, 2026), and the repository was created in June 2026.

It is for Ubuntu, not for Linux in general. The README table covers Ubuntu
GNOME on Wayland (24.04 and later), Xubuntu 24.04 on X11 and Kubuntu on KDE
Plasma 6 (26.04 and later). Myna types through IBus only. It is distributed from
a PPA, and the README notes the plan to move to the Ubuntu archive when it is
stable.

## Quick start

*Researched against upstream documentation on December 9, 2026. We did not install or run Myna for this listing, so every step below comes from the project's own documentation, not from our own test.*

### Ubuntu

Add the PPA, install the settings app and open it:

```sh
sudo add-apt-repository ppa:canonical-desktop-team/myna
sudo apt install myna-config
```

Then open Myna Settings. Per the README it installs the models and the desktop
pieces Myna needs and binds the dictation key. On GNOME the dictation pill is a
shell extension that Settings enables. On Xubuntu and Kubuntu, Settings makes
IBus your input method, which takes effect at next login on Xubuntu.

### NixOS

Not applicable. Myna is built for Ubuntu and ships through a PPA and snaps. We
did not find a Nix package or any instructions for NixOS.

## First steps

- Open Myna Settings after installing and let it finish setting up the models.
- Click into a text field, press the dictation key and speak.
- Expect rough edges. The project says breaking changes are likely.
- Read the text before you send it. Speech recognition makes mistakes.

Source: the [Myna README](https://github.com/canonical/myna#readme).
