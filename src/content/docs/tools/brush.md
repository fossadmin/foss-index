---
title: brush
description: A Bash-compatible shell written in Rust that loads your .bashrc and scripts and adds history suggestions and syntax highlighting.
added: 2026-12-09
category: Utilities
tags:
- Shell
- Rust
icon: brush.svg
mark: BR
repository: https://github.com/reubeno/brush
license: MIT
managedHosting: false
screenshot:
  src: brush.webp
  alt: "The brush home page: the headline Bash-compatible, Embeddable, Extensible with the project's turtle mascot and the install command"
  width: 1280
  height: 720
  credit: FOSS Index
  own: true
  captionNote: "Our own capture of the project's home page (brush.sh) on December 9, 2026. It shows the site, not a terminal session of ours."
---

brush is a shell that aims to behave like Bash. Per the README it reads your
existing `.bashrc`, aliases, functions and completions and runs the scripts you
already have. It adds history-based suggestions as you type, and live syntax
highlighting if you turn it on (`brush --enable-highlighting`). The same code
is published as Rust crates (`brush-core` and `brush-parser`) for people who
want to embed a Bash-compatible engine in their own software.

It is not finished. The README says `select`, `wait -n`, `disown`, some traps
and a set of edge cases are still missing, and lists what works on a
[compatibility page](https://brush.sh/reference/compatibility/). It checks
itself with more than 3,600 test cases that run the same script under brush and
Bash and compare the results. We did not run them. Windows support is a
preview, per the README platform table.

The license is MIT per the LICENSE file. The repository was created in May 2024
and the latest upstream release is v0.5.0 (November 26, 2026). The project
takes contributions: the README links contribution guidelines and a
compatibility bug template.

## Quick start

*Researched against upstream documentation on December 9, 2026. We did not install or run brush for this listing, so every step below comes from the project's own documentation, not from our own test.*

### Linux and macOS

The README's install script puts a checksum-verified binary in `~/.local/bin`:

```sh
curl --proto '=https' --tlsv1.2 -fsSL https://brush.sh/install.sh -o brush-install.sh
less brush-install.sh
sh brush-install.sh
```

Other routes from the [install guide](https://brush.sh/getting-started/install/):

- Homebrew: `brew install brush`
- Arch Linux: `sudo pacman -S brush` (official extra repository)
- Fedora: `sudo dnf install brush-shell` after enabling the third-party Terra
  repository. The Terra project maintains that package, not brush.
- Cargo: `cargo install --locked brush-shell`, or `cargo binstall brush-shell`
  for a prebuilt binary

Then run `brush`.

### NixOS

nixpkgs has a `brush` package, and we found it in both release-25.11 and
nixos-unstable. Add it to your system packages:

```nix
environment.systemPackages = [ pkgs.brush ];
```

To try it first: `nix run github:NixOS/nixpkgs/nixpkgs-unstable#brush -- --version`.

## First steps

- Run `brush` from your current shell and check that your aliases and prompt
  look right. It reads the same startup files Bash does.
- Keep Bash as your login shell while you try it. Change the login shell only
  after your daily commands and scripts have worked in brush.
- Add a `~/.brushrc` or the TOML config file for brush-specific settings.
- Report differences from Bash with the project's compatibility bug template.

## Documentation

- [Project site and docs](https://brush.sh)
- [Compatibility reference](https://brush.sh/reference/compatibility/)
- [License](https://github.com/reubeno/brush/blob/main/LICENSE)
