# rewire docs

This folder is the full plan for the rewire MVP, written **before** building it. If code and docs disagree,
fix one of them in the same pull request.

## Reading order

| # | Doc | Answers |
|---|---|---|
| 1 | [PRODUCT.md](PRODUCT.md) | What problem, for whom, what rewire is and is not |
| 2 | [MVP.md](MVP.md) | Exact MVP scope, acceptance criteria, milestones, dogfood plan |
| 3 | [USER-FLOWS.md](USER-FLOWS.md) | Every screen and flow, with wireframes |
| 4 | [BRAND.md](BRAND.md) | Name, promise, voice, colors, type, logo |
| 5 | [DESIGN-PHILOSOPHY.md](DESIGN-PHILOSOPHY.md) and [DESIGN.md](DESIGN.md) | Why it looks this way (the rekasa7000 house style, *front and back*), then layout, components, states, accessibility |
| 6 | [ASSETS.md](ASSETS.md) | Every image and sound the app needs, with sizes and generation prompts |
| 7 | [ARCHITECTURE.md](ARCHITECTURE.md) | Tauri app structure, audio and timing engine, IPC, security |
| 8 | [DATA-MODEL.md](DATA-MODEL.md) | Local SQLite schema, files on disk, export and delete |
| 9 | [AI-BEHAVIOR.md](AI-BEHAVIOR.md) | Every AI call: when, input, output, prompts, rules, offline fallback |
| 10 | [TESTING.md](TESTING.md) | Automatic testing strategy, fixtures, coverage, manual QA |
| 11 | [CI-CD.md](CI-CD.md) | GitHub Actions pipelines, releases, signing, versioning |
| 12 | [BUSINESS.md](BUSINESS.md) | Open source vs one-time payment, pricing, channels |
| 13 | [DECISIONS.md](DECISIONS.md) | Architecture and product decision records (ADRs) |
| 14 | [legal/](legal/README.md) | License, privacy policy, EULA, third-party notices, trademark, recording law |

Root files: [README](../README.md), [AGENTS.md](../AGENTS.md) (rules for AI coding agents),
[CONTRIBUTING.md](../CONTRIBUTING.md), [SECURITY.md](../SECURITY.md).

## Status

| Area | Status |
|---|---|
| Plan and docs | Draft v1 (2026-12-08) |
| Scaffold (Tauri v2 + React/TS + bun) | Done, runs on Windows 11 |
| License | **GPL-3.0-or-later** + paid signed installer (decided 2026-12-08, [ADR-007](DECISIONS.md)) |
| Trademark check for "rewire" | **Not done.** See [legal/README.md](legal/README.md#2-trademark-check-for-rewire) |
| M0 (foundations) | In progress: Cargo workspace, test runners, frontend base, CSP, capabilities, and placeholder icon done |

## Words we use

| Word | Meaning |
|---|---|
| **Start time** | Seconds from the "your turn" sound to the first sound of your voice. The main number. |
| **First word time** | Seconds from the "your turn" sound to your first real word (not "uhm"). |
| **Your number** | Your median start time over the last 7 days. |
| **Drill** | A short session of spoken questions you answer out loud. |
| **Say again** | Hear the question again, reworded or slower. Never translated. |
| **Bridge** | Say it in Filipino or Taglish, get the natural English, then say it yourself. |
| **Phrase bank** | Phrases you reached for and missed, saved for spoken review. |
| **Baseline** | A fixed test with no help, used to measure progress fairly. |
