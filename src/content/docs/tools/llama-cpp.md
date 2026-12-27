---
title: llama.cpp
description: "Run compatible GGUF models on your own hardware with a command-line tool, local API and built-in browser chat."
added: 2026-12-13
category: Utilities
tags:
- Development
- AI tooling
- Command line
icon: llama-cpp.svg
iconDark: llama-cpp-dark.svg
iconLink: https://github.com/ggml-org/llama.cpp
repository: https://github.com/ggml-org/llama.cpp
license: MIT
---

llama.cpp runs compatible models directly from GGUF files. Use it when you want to choose the model file and the build for your hardware yourself. It can run on CPUs or use supported GPU backends. Ollama is a separate tool that makes downloading and managing models easier.

Inference can run on your machine with a local model file, without a publisher account or hosted model endpoint. Downloading a model is a separate operation, and each model's terms are separate from llama.cpp's MIT license.

## Quick start

*Checked against upstream documentation on December 13, 2026. We did not install the program or run a model for this listing.*

### Prebuilt packages

Use the official [install guide](https://github.com/ggml-org/llama.cpp/blob/v1.1.1/docs/install.md). It lists conda-forge for Linux, macOS and Windows; Homebrew for macOS and Linux; and WinGet for Windows. Choose a build that matches your CPU or supported GPU backend.

## First steps

Pick a small compatible GGUF file and review its license. Start a local chat with `llama-cli -m /path/to/model.gguf`; packages with the newer unified command can use `llama cli -m /path/to/model.gguf`. For browser chat, use the local server and leave it bound to localhost. The [server docs](https://github.com/ggml-org/llama.cpp/blob/v1.1.1/tools/server/README.md) specify the bind address and port.

## Documentation

- [Source and quick start](https://github.com/ggml-org/llama.cpp)
- [Server documentation](https://github.com/ggml-org/llama.cpp/blob/v1.1.1/tools/server/README.md)
- [MIT license](https://github.com/ggml-org/llama.cpp/blob/master/LICENSE)
- [Upstream interface screenshot](https://github.com/ggml-org/llama.cpp/blob/261cd49cda06bcecb74380acc9c6565a22fd0a79/README.md#quick-start) (shows the built-in chat and terminal; opens on GitHub)
