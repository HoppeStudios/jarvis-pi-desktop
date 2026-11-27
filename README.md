<p align="center">
  <img src="docs/assets/jarvis-wordmark.svg" alt="Jarvis for Pi Desktop — Windows preview" width="720">
</p>

# Jarvis for Pi Desktop

**A voice interface for your desktop agents, using your selected native Codex Live voice.**

[![Donate to HoppeStudios — optional](docs/assets/donate.svg)](https://ko-fi.com/hoppestudios)

**[Project](https://github.com/HoppeStudios/jarvis-pi-desktop)** | **[Installation](#get-started)** | **[Download source ZIP](https://github.com/HoppeStudios/jarvis-pi-desktop/archive/refs/heads/main.zip)** | **[Releases](https://github.com/HoppeStudios/jarvis-pi-desktop/releases)**

**Windows x64 preview** | **Pi Desktop 0.24.0-beta.1 base** | **[LGPL-3.0-or-later](LICENSE)**

> The customized Jarvis source is available directly on this repository's default branch.
> A packaged Windows installer for this preview has **not** been published here yet.
> The ZIP above contains source code. Donations are optional.

## What you can do

| Feature | How it works |
| --- | --- |
| Wake by voice | Use **Hey Jarvis**, or configure wake phrases in the Windows tray settings. Repeating the wake phrase toggles the call. |
| Keep your chosen voice | The native Codex Live binding owns the account and speaking voice. Windows speech is not substituted for replies. |
| Give a complete command | Optional local transcription captures the words after the wake phrase and sends the complete request to a Codex-owned work chat. |
| Coordinate work | A fresh voice coordinator routes concrete requests to work chats. Planning and goals are opt-in per request. |
| Resume questions and results | One private Inbox retains questions, reports and unfinished answers across calls and restarts. Speaking an item does not mark it handled. |
| Find a chat naturally | Native `session/find` matches approximate chat names while retaining ambiguity checks and actual chat ownership. |
| Use desktop and browser tools | The shared routing skill selects native APIs, service connectors and configured background PC/browser MCP tools. |
| Connect a phone | The separate [Jarvis Mobile Connector](https://github.com/HoppeStudios/jarvis-phone-bridge) provides the experimental Android audio companion. |

Ending a call keeps wake listening available. **Pause / Disable** releases the wake microphone and silences invitations. Existing calls and drafts are preserved. Opening a chat is only a voice transfer when the application actually exposes that capability.

## Get started

### 1. Build the customized desktop

This preview is for people comfortable building a desktop application. You need **Windows x64**, **Node.js 24+**, the pnpm version pinned in `package.json`, a stable **Rust** toolchain, and the Windows C++ build tools required by Rust/Electron native dependencies.

```powershell
git clone https://github.com/HoppeStudios/jarvis-pi-desktop.git
cd jarvis-pi-desktop
pnpm install --frozen-lockfile
cargo build -p host-core
pnpm build:js
pnpm dev
```

The existing desktop packaging command is:

```powershell
pnpm --filter @pi-desktop/desktop pack
```

It produces a local unpacked application. Use this source tree for Jarvis: upstream Pi Desktop installers do not contain these customizations.

### 2. Select your account and voice

In Pi Desktop, sign in through the supported provider UI, select your Codex Live binding and voice, and enable **Jarvis**. Native voice availability depends on your account and the provider's supported capabilities.

Enabled Jarvis starts its authenticated local control interface on ordinary launches. An explicit `PI_DESKTOP_MCP_CONTROL=0` still keeps it off.

### 3. Configure the shared Inbox and wake listener

Follow the [Jarvis setup guide](integrations/jarvis/README.md), [local MCP adapter](integrations/jarvis/mcp/README.md), and [Windows wake-listener guide](integrations/jarvis/wake/README.md).

The guarded wake installer expects an existing configured Inbox and settings; it does not bootstrap a second queue. Microphone permission, PowerShell 7 with `System.Speech`, and an installed recognizer matching the wake language are required. Optional complete-command capture uses a separately prepared, pinned local ASR runtime.

For an existing installation, retain its account, selected voice, queue and Startup entry. A source download alone does not update a running installation.

## Current preview status

| Area | Status |
| --- | --- |
| Desktop source | Includes the published native voice, full-command capture, persistent control and chat-navigation work. |
| Native control and lookup | Automated contract/authentication tests and selected installed-client checks are documented in the development project. |
| Natural speech | Microphone accuracy, accent handling and perceived voice quality still need broader human acceptance. |
| Native result briefing | Uses actual completed task IDs and separate playback evidence; sending a packet alone is not successful speech. |
| Mobile audio | Experimental. A phone cannot replace another active Pi voice call. Physical two-way audio and recovery still need acceptance. |
| Installer / releases | No standalone Windows installer has been released from this repository. |

See the [source provenance](SOURCE_PROVENANCE.md), [voice architecture](docs/adr/jarvis-live-coordinator.md), [command-capture specification](docs/spec/06-delivery/jarvis-spoken-command-capture.md), and [acceptance scenarios](docs/spec/06-delivery/e2e/live-and-remote.md).

## How the pieces fit

```text
Windows wake listener / optional local transcription
                    |
             Pi Desktop native voice
                    |
           durable work chats and tools
                    |
          one private persistent Inbox
```

Pi Desktop owns media and the selected voice. The shared adapter keeps linked Codex history and execution with their native owner. Local MCP authentication, application permissions and operating-system boundaries remain enforced.

| Directory | Purpose |
| --- | --- |
| `apps/desktop/` | Desktop application and native voice controls |
| `integrations/jarvis/` | Wake listener, setup, skills and local MCP adapter |
| `packages/` | Shared contracts and agent/voice runtimes |
| `crates/host-core/` | Native host and authoritative persistence |
| `docs/` | Architecture, specifications and verification scenarios |

<details>
<summary><strong>See the Pi Desktop foundation</strong></summary>

![Pi Desktop workspace, upstream reference screenshot](docs/public/readme/home.webp)

*Real workspace screenshot supplied by upstream Pi Desktop. It shows the desktop foundation, not a Jarvis voice acceptance test or a Windows installer.*

</details>

## Contribute

Start with [CONTRIBUTING.md](CONTRIBUTING.md), [AGENTS.md](AGENTS.md), and the [community guidelines](CODE_OF_CONDUCT.md). Include the preview commit, affected component and a reproducible example in an [issue](https://github.com/HoppeStudios/jarvis-pi-desktop/issues).

Remove account details, pairing material and private conversation text before sharing diagnostics. Use the [private security form](https://github.com/HoppeStudios/jarvis-pi-desktop/security/advisories/new) for vulnerabilities in these modifications. The inherited [security policy](SECURITY.md) retains upstream's reporting channel for upstream issues.

## Credits and license

Built on [PI-Desktop by vastsa and contributors](https://github.com/vastsa/PI-Desktop). The [HoppeStudios development fork](https://github.com/HoppeStudios/jarvis-desktop) retains the application development history. The separate [Codex Mini helper](https://github.com/HoppeStudios/jarvis-codex) and [Android companion](https://github.com/HoppeStudios/jarvis-phone-bridge) keep their own repositories and requirements.

The inherited **GNU LGPL v3.0 or later** license is preserved; see [LICENSE](LICENSE). Bundled components retain their own notices. OpenAI/Codex account and service terms are separate from this source license.

[Support HoppeStudios](https://ko-fi.com/hoppestudios) if this work is useful to you. Support is optional. The [previous development README](README.upstream.md) remains available for upstream features and build context.
