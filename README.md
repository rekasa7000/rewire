# rewire

**Stop translating. Start answering.**

You write English fine. Out loud, your brain takes the long way round: English → Filipino → think → English.
rewire is a desktop app that trains the short way.

It speaks a question, starts a timer at "your turn", and measures how fast you start a real answer. When you
get stuck, say it in Filipino and the **Bridge** gives you the natural English to say back. The phrases you
missed go into your **phrase bank** for spoken review. Your voice stays on your computer.

> **Status:** planning complete, MVP not built yet. Windows 11 only for now.
> Read the plan in [docs/](docs/README.md).

## The plan

| | |
|---|---|
| [Product](docs/PRODUCT.md) | Problem, customer, principles, success metrics |
| [MVP](docs/MVP.md) | Scope, acceptance criteria, milestones M0-M6, dogfood plan |
| [User flows](docs/USER-FLOWS.md) | Screens, wireframes, keyboard map |
| [Brand](docs/BRAND.md) · [Design](docs/DESIGN.md) · [Assets](docs/ASSETS.md) | Look, voice, desktop design rules, every image and sound |
| [Architecture](docs/ARCHITECTURE.md) · [Data model](docs/DATA-MODEL.md) · [AI behavior](docs/AI-BEHAVIOR.md) | How it works |
| [Testing](docs/TESTING.md) · [CI/CD](docs/CI-CD.md) | Automatic tests and GitHub pipelines |
| [Business](docs/BUSINESS.md) · [Legal](docs/legal/README.md) · [Decisions](docs/DECISIONS.md) | License, pricing, privacy, ADRs |

## Stack

Tauri v2 (Rust) · React 19 + TypeScript + Vite · whisper.cpp (on-device speech-to-text) · SQLite · Claude API
(optional, your own key).

## Prerequisites (Windows)

1. Rust via [rustup](https://rustup.rs)
2. Microsoft C++ Build Tools ("Desktop development with C++")
3. WebView2 (preinstalled on Windows 11)
4. [Bun](https://bun.sh)
5. From M1: CMake and LLVM/Clang (for whisper.cpp), e.g. `winget install Kitware.CMake LLVM.LLVM`

Full list: <https://tauri.app/start/prerequisites/>

## Develop

```bash
bun install
bun run tauri dev     # desktop app with hot reload
bun run build         # frontend only
bun run tauri build   # installer
```

## License

Copyright (C) 2026 rekasa7000

rewire is free software: you can redistribute it and/or modify it under the terms of the
[GNU General Public License](LICENSE), version 3 or (at your option) any later version
(`GPL-3.0-or-later`). It is distributed WITHOUT ANY WARRANTY. Ready-to-install signed builds will be sold
as a one-time purchase; building it yourself stays free. See [docs/BUSINESS.md](docs/BUSINESS.md).
