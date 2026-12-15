# Opensky — Open-source alternative to OpenAI Skydive

**Opensky is a voice and text desktop assistant for Windows, macOS, and Linux.** It can point to controls, open apps, click, type, and scroll on your desktop. Run built-in commands without an account, connect a hosted model, or set up a local model.

[Download](#download-opensky) · [Quick start](#quick-start) · [Build from source](#build-from-source) · [Privacy](SECURITY.md) · [License](LICENSE)

<img src="docs/banner.png" width="100%" alt="Opensky open-source desktop assistant for voice and text control">

## What can Opensky do?

- **Control your desktop with voice or text.** Open an app, scroll a window, run a shortcut, or ask where a control is.
- **Run built-in commands without a model account.** Try `label Hello`, `open calculator`, or `scroll down`.
- **Choose a model connection.** Use a hosted provider such as ChatGPT via Codex, Gemini Live, or OpenRouter, or set up [Ollama, MonstarX Studio, or local Whisper](docs/local.md). Voice and screen features depend on the model, connection, and operating system.
- **Review supported model actions.** Opensky can identify controls locally and ask for approval before supported actions. See [how desktop commands work](docs/commands.md).

## Download Opensky

Go to [Opensky Releases](https://github.com/Bharyang/opensky/releases) for published builds and checksums.

| Platform | Desktop package |
| --- | --- |
| Windows x64 | Setup `.exe` or portable ZIP |
| macOS Apple Silicon and Intel | Disk image `.dmg` or ZIP |
| Linux x64 | [Build from source](#build-from-source) and follow the [Linux setup guide](docs/linux.md) |

<details>
<summary>Original Opensky 0.7.0 downloads</summary>

These packages were published by the upstream Opensky project.

| Platform | Upstream 0.7.0 packages |
| --- | --- |
| Windows x64 | [Installer](https://github.com/saadkamal/opensky/releases/download/v0.7.0/Opensky-0.7.0-win-x64-Setup.exe) · [ZIP](https://github.com/saadkamal/opensky/releases/download/v0.7.0/Opensky-0.7.0-win-x64.zip) |
| macOS Apple Silicon | [DMG](https://github.com/saadkamal/opensky/releases/download/v0.7.0/Opensky-0.7.0-mac-arm64.dmg) · [ZIP](https://github.com/saadkamal/opensky/releases/download/v0.7.0/Opensky-0.7.0-mac-arm64.zip) |
| Linux x64 | [AppImage](https://github.com/saadkamal/opensky/releases/download/v0.7.0/Opensky-0.7.0-linux-x64.AppImage) · [tar.gz](https://github.com/saadkamal/opensky/releases/download/v0.7.0/Opensky-0.7.0-linux-x64.tar.gz) |

[Upstream SHA-256 checksums](https://github.com/saadkamal/opensky/releases/download/v0.7.0/SHA256SUMS)

</details>

## Quick start

1. Open Opensky and choose **Try a local command**. Press Enter to run `label Hello` and put a label on your screen.
2. For voice or model-assisted tasks, open **Settings → Connection**. Choose a provider and model. **Help me choose** explains the available setups.
3. Check desktop control and screen capture permissions. Allow microphone access if you want to speak commands. macOS may ask you to enable these permissions in System Settings.

Open the command bar from the system tray or menu bar. Press **Stop** to end a session. For details about what each provider receives, read the [privacy guide](SECURITY.md).

## Is Opensky an alternative to OpenAI Skydive?

[OpenAI Skydive](https://openai.com/index/meet-skydive/) provides voice and text computer control through ChatGPT. Opensky is an independent MIT-licensed desktop assistant with similar everyday controls, support for Windows, macOS, and Linux, and a choice of local or hosted models.

## Demos

The original Opensky contributors recorded these desktop workflows.

[![Watch a voice-controlled shopping demo on Linux](docs/demo/shopping-preview.jpg)](https://saadkamal.github.io/opensky/#demo)

[![Watch a desktop demo across a browser and native apps](docs/demo/stargazing-preview.jpg)](https://saadkamal.github.io/opensky/#stargazing)

## Build from source

Install Node.js 22.13 or later and npm. For Linux, install the required desktop tools from the [Linux guide](docs/linux.md).

```sh
git clone https://github.com/Bharyang/opensky.git
cd opensky
npm ci
npm start
```

Run `npm run check` for formatting and unit checks and `npm run smoke` from a graphical desktop for the Electron integration tests. The [package workflow](.github/workflows/desktop-packages.yml) documents the Windows and macOS packaging commands.

## Credits and license

Opensky is released under the [MIT License](LICENSE). This edition builds on [Saad Kamal and the Opensky contributors’ original project](https://github.com/saadkamal/opensky), with its history and copyright retained. See the upstream [demos](https://saadkamal.github.io/opensky/) and [translated guides](docs/languages/README.md).

The desktop interface review used [Unslop by Damir Sokolovsky](https://github.com/heydamir/unslop).
