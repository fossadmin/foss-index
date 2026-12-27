---
title: bootvine
description: A live tree of boot and shutdown jobs on the console for systemd and OpenRC Linux, in the style of nix-output-monitor.
added: 2026-12-09
category: Utilities
tags:
- Accessibility
icon: bootvine-mark.svg
mark: BV
iconOriginal: true
repository: https://codeberg.org/wvhulle/bootvine
license: GPL-3.0-or-later
managedHosting: false
screenshot:
  src: bootvine.webp
  alt: "A terminal showing bootvine's tree of systemd boot jobs: an initrd stage that finished, running jobs with timers, a failed unit with its error lines, and a timeline bar chart"
  width: 1280
  height: 909
  credit: bootvine
  own: false
  sourceUrl: https://codeberg.org/wvhulle/bootvine
  captionNote: "One frame of the project's own demo recording, a replay of its scripted demo. It is not our boot."
---

bootvine replaces the scrolling boot messages with a live tree of the
service-manager jobs that are running. It follows the boot, the resume from
hibernation and the shutdown, answers disk-encryption (LUKS) passphrase prompts
in place, and shows why a unit failed. It works with systemd (version 246 or
later, with a systemd initrd) and with OpenRC, and kmscon is an optional richer
look. The idea comes from nix-output-monitor.

It is GPL-3.0-or-later per the README and LICENSE file. The repository is on
Codeberg and was created in October 2026, and the latest release upstream is
v0.2.0 (December 2, 2026). It is young and it runs very early in boot, so keep a
way back (for example, an older boot entry) when you try it.

## Quick start

*Researched against upstream documentation on December 9, 2026. We did not install or run bootvine for this listing, so every step below comes from the project's own documentation, not from our own test.*

### Linux

Arch and Arch-based distributions, per the
[Arch guide](https://codeberg.org/wvhulle/bootvine/src/branch/main/docs/install/arch-linux.md):

```sh
sudo pacman -S bootvine
sudo systemctl enable bootvine.service bootvine-shutdown.service
```

To show the boot from the initramfs as well, add the `sd-bootvine` hook after
`systemd` in `HOOKS` in `/etc/mkinitcpio.conf` and run `sudo mkinitcpio -P`.
The guide covers dracut too.

Fedora, openSUSE, Debian, Ubuntu and other systemd distributions build from
source with Rust, following the
[from-source guide](https://codeberg.org/wvhulle/bootvine/src/branch/main/docs/install/from-source.md).
`sudo target/release/bootvine install` copies the binary and the unit files and
enables the services.

### NixOS

Use the project's flake and module, per the
[NixOS guide](https://codeberg.org/wvhulle/bootvine/src/branch/main/docs/install/nixos.md).
Add the input, pass its module in and enable it:

```nix
inputs.bootvine = {
  url = "git+https://codeberg.org/wvhulle/bootvine";
  inputs.nixpkgs.follows = "nixpkgs";
};
# in your modules:
imports = [ inputs.bootvine.nixosModules.default ];
services.bootvine.enable = true;
```

Then run `sudo nixos-rebuild switch --flake .#my-host`. On NixOS 25.11 and
earlier, also set `boot.initrd.systemd.enable = true;`.

nixpkgs also has a `bootvine` package and a `services.bootvine` module on
nixos-unstable. We did not find the module in release-25.11, so the flake above
is the route that works on a stable release.

To look at it without installing, the project suggests a sample virtual machine:

```sh
nix run git+https://codeberg.org/wvhulle/bootvine#sample-vm-greetd-login
```

## First steps

- Reboot. The tree takes over from the usual boot text.
- If a unit fails, bootvine shows why on screen.
- If it does not suit you, disable `bootvine.service` and
  `bootvine-shutdown.service` and rebuild the initramfs if you added the hook.

Source: the [bootvine README](https://codeberg.org/wvhulle/bootvine) and its
install guides.
