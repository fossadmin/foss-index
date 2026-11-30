---
title: MalGuard Core
description: Open-source defensive scanner for GTA 5 mods and suspicious files - local static analysis with fail-closed verdicts, in active pre-release.
added: 2026-11-30
category: Security
tags:
- Privacy
- Desktop
icon: malguard-core.svg
mark: MG
repository: https://github.com/MalGuard/malguard-core
license: MIT
managedHosting: false
screenshot:
  src: malguard-core.webp
  alt: "The official MalGuard browser tools page showing the Link Inspector result for a deceptive test URL, flagging embedded credentials and an unusual port, beside the local File Fingerprint tool"
  width: 1280
  height: 720
  credit: FOSS Index capture of the official MalGuard tools page
  sourceUrl: https://malguard.site/tools.html
  captionNote: "Our capture of the project's official browser tools, with the Link Inspector run by us against a harmless test URL - it flagged the @ sign and port 8080 and made no network request. The Windows GTA Guard app itself was not installed: it is an explicitly unsigned pre-release."
---

MalGuard Core inspects GTA 5 mods and other suspicious files before
you install them: true file type, SHA-256 identity, and static
analysis of PE files, .NET, scripts and nested archives, with optional
Windows Sandbox coordination for isolation. Results stay evidence-based:
SAFE, SUSPICIOUS, MALICIOUS or INCONCLUSIVE, and the project is blunt
that inconclusive is not safe and that a SAFE result is not a
guarantee.

The same care shows up in the fine print. The source is MIT, analysis
is local by default, and the privacy policy discloses the two
exceptions plainly: signed threat-intelligence updates, and an
anonymous first-launch beacon plus a coarse compatibility report, both
of which can be disabled with environment variables. The project
states no file is uploaded without an explicit user action.

**Pre-release, and says so.** The core source is 0.8.0-beta.7 and the
GTA Guard Windows app (currently 1.3.2) ships as an unsigned preview
with SHA-256 checksums; the project tells you to verify the hash and
not to disable Windows security features to install it. Its OpenSSF
Best Practices badge is a project-submitted self-assessment, which the
README itself notes is not an independent audit. Expect rough edges
and a Windows-only installer for now.

## Quick start

*Checked against the project's repository, website, download page and
privacy policy on November 29, 2026. The Windows app was not installed
or run by us - it is an unsigned pre-release desktop application. We
did run the project's browser-based Link Inspector firsthand (see the
screenshot).*

### Windows

1. Download the installer from the official
   download page and verify it:
   `Get-FileHash -Algorithm SHA256 .\MalGuard-Setup-x64.exe` in
   PowerShell must match the SHA-256 published on the page.
2. Run the installer and approve the administrator prompt; keep the
   default protected folder. Windows may show an unrecognized-app
   warning for the unsigned build - the project says to continue only
   if you intentionally trust the verified release.
3. Open MalGuard, check the online intelligence status, choose a mod
   file and start a static scan. Review the evidence and any
   incomplete stages before deciding.

### Web

The project's tools page offers a local
File Fingerprint (SHA-256 in your browser) and a Link Inspector that
flags deception signals in URL text. Neither uploads your input.

## Why it's listed

Game-mod malware is a real, everyday problem and most "scanners" in
the space are closed and opaque. MalGuard is the opposite instinct:
open source, fail-closed when evidence is missing, honest about what
it cannot prove, and privacy-preserving by default. It is young and
tiny - first public commits in September 2026 - so treat it as a
promising preview to watch and shape, not a finished shield.

## Documentation

- Project site and download
- Source repository
- Security policy and trust model
- Contributor quickstart
