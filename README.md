# rewire

**Stop translating. Start answering.**

A desktop trainer for people who write English fluently but freeze when speaking it live. rewire cuts the
lag of hearing English, translating to Filipino, thinking, and translating back, so answers go straight from
thought to English.

It trains **latency**, not knowledge: the core metric is how many seconds pass between hearing a question and
starting to answer.

See [docs/PRODUCT.md](docs/PRODUCT.md) for the problem, capabilities, and business model.

## Stack

- [Tauri v2](https://tauri.app) desktop shell (Rust backend)
- React 19 + TypeScript + Vite frontend
- Planned: on-device speech-to-text via whisper.cpp (`whisper-rs`), bring-your-own AI key

## Prerequisites (Windows)

1. Rust: install via [rustup](https://rustup.rs) (`rustup-init.exe`)
2. Microsoft C++ Build Tools ("Desktop development with C++" workload)
3. WebView2 (preinstalled on Windows 11)
4. [Bun](https://bun.sh)

Full list: <https://tauri.app/start/prerequisites/>

## Develop

```bash
bun install
bun run tauri dev     # desktop app with hot reload
bun run build         # frontend only (no Rust needed)
bun run tauri build   # installer
```
