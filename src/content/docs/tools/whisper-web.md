---
title: Whisper Web
description: Private audio and video transcription in the browser - Whisper runs on your own device, with no account, no upload and exports to TXT, JSON, SRT and VTT.
added: 2026-11-30
category: Creative
tags:
- Self-hosted
- Audio
- Transcription
- Local-first
icon: whisper-web.svg
mark: WW
repository: https://github.com/whisper-web-online/whisper-web
license: MIT
managedHosting: false
screenshot:
  src: whisper-web.webp
  alt: "Whisper Web transcription page with a drop-a-media-file zone, model and language pickers and a Start transcription button"
  width: 1280
  height: 720
  credit: Whisper Web
  version: "0.1.0"
  own: true
  captionNote: "Our capture of the app's transcription page, built from the repository's own static export and run locally. The project's hosted copy at whisperwebfree.com serves the same app."
---

Whisper Web is a transcription app whose media processing never
touches a server. Open the page, drop in an audio or video file (MP3,
MP4, M4A, WAV, OGG, OPUS, WebM, AAC or FLAC), paste a direct media
link, or record from your microphone, and OpenAI's Whisper model runs
in the browser via WebAssembly or WebGPU. Files up to 300 MB and 20 minutes
work in the main flow, and a separate large-file mode handles up to 1
GB and one hour. Transcripts come out with timestamps and export as
TXT, JSON, SRT or VTT, and past jobs stay in local IndexedDB history.

The interface ships in English, Spanish and Arabic, with a picker of
Whisper model sizes so slower devices can trade accuracy for a smaller
download. The project keeps its house in order: a vitest suite plus a
verify pipeline, contributing and security guides, and a third-party
notices file.

**Private by design, with the fine print.** Media you drop or record
is processed locally and never uploaded, and there is no account -
the point for interviews, lectures and personal recordings. The app
does make other network requests, as its own privacy FAQ states:
downloading the Whisper model on first use, fetching a media URL you
paste, and product analytics on the project's hosted copy (page and
interaction data, not media or transcripts). A self-hosted build
includes no analytics unless you configure them. The project hosts a copy at
whisperwebfree.com (verified loading in a real browser on November 29,
2026), and because the site is a static export you can also serve the
same app from any web host or your own machine.

In short: the hosted copy at whisperwebfree.com tracks page and interaction
data. The local or self-hosted build does not.

## Quick start

*Checked against the repository on November 29, 2026. We built the
project's static export and opened the app locally; the hosted copy
was loaded in a real browser. No transcription, recording or export
was run by us - we did not exercise those functions.*

### Web browser

1. Open [whisperwebfree.com](https://whisperwebfree.com/) (the
   project's hosted copy) - no account or install.
2. Drop a media file, paste a direct link, or record from your
   microphone. Pick a Whisper model size (Tiny downloads fastest) and
   the audio language.
3. Start transcription, review the text, then copy it or download TXT,
   JSON, SRT or VTT.

The first run downloads the chosen model to your browser; it is cached
for later sessions.

### Self-host

The app is a Next.js static export: clone
[the repository](https://github.com/whisper-web-online/whisper-web),
run `pnpm install && pnpm build`, and serve the generated `out/`
directory from any static host. No server-side code, database or API
key is involved.

## Why it's listed

Transcription usually means uploading private audio to someone's cloud.
Whisper Web moves the model to the media instead: media stays on the
device, transcripts export in the formats people actually need, and
the whole app self-hosts as a plain static site. We built and launched
it ourselves from the repository; we did not run a transcription job.

## Documentation

- [Project README](https://github.com/whisper-web-online/whisper-web#readme)
- [Hosted copy](https://whisperwebfree.com/)
- [Contributing guide](https://github.com/whisper-web-online/whisper-web/blob/main/CONTRIBUTING.md)
- [Security policy](https://github.com/whisper-web-online/whisper-web/blob/main/SECURITY.md)
