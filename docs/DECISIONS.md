# rewire: decision records

Short architecture and product decision records. Format: context → decision → consequences. Status is
**Accepted**, **Proposed**, or **Superseded**. Add new ones at the bottom. Never edit an accepted decision;
supersede it.

---

### ADR-001: Tauri v2 for the desktop shell (Accepted, 2026-12-08)
**Context:** A desktop app is preferred. The founder knows React/TS and some Rust. The old repo (Syspace) used
GTK4, which is painful on Windows.
**Decision:** Tauri v2 with a React + TS frontend and a Rust backend.
**Consequences:** Small installer (it uses WebView2), native Rust for audio and ML, React skills reused.
Needs Rust + MSVC Build Tools (installed 2026-12-08). The webview differs per OS, so later macOS/Linux need
their own testing.

### ADR-002: On-device speech-to-text with whisper.cpp (Accepted)
**Context:** Voice is sensitive, and cloud STT costs money per minute and needs internet.
**Decision:** `whisper-rs` (whisper.cpp) with downloadable ggml models. Default `ggml-small-q5_1` (190 MB,
multilingual); fallback `ggml-base-q5_1`.
**Consequences:** Private, free, offline. One-time model download. CPU speed must be benchmarked (M1). The
build needs CMake and Clang.

### ADR-003: Rust owns session state and timing (Accepted)
**Context:** Start time accuracy needs about 10 ms precision. The JS event loop and the webview add jitter.
**Decision:** A pure state machine in `rewire-core`; timing on the audio clock; React only renders events.
**Consequences:** Accurate and fully unit-testable timing. The frontend is simpler but depends on events
arriving.

### ADR-004: Claude over raw HTTPS from Rust; key in Windows Credential Manager (Accepted)
**Context:** The AI key must not be exposed to the webview. There is no official Rust SDK.
**Decision:** `rewire-ai` calls `/v1/messages` with `reqwest`, using structured outputs. The key is stored with
`keyring`. Default model `claude-opus-5-5`, switchable to Sonnet 5.5 or Haiku 5.5.
**Consequences:** The key never touches JS or disk files. We maintain request and response types by hand
and keep them in step with API changes.

### ADR-005: SQLite (rusqlite) for local storage (Accepted)
**Decision:** One SQLite file, `rusqlite` with bundled SQLite, migrations with `rusqlite_migration`.
**Consequences:** Simple backups and export. No sync (not needed).

### ADR-006: Windows-first MVP (Accepted)
**Context:** Customer #1 uses Windows 11.
**Decision:** Ship only Windows in v0.x. Keep OS-specific code behind traits. CI also tests the core crates on
Linux.
**Consequences:** Faster MVP. macOS/Linux come in v0.3.

### ADR-007: License is GPL-3.0-or-later + paid signed installer (Accepted, 2026-12-08)
**Context:** The founder was choosing between open source and a one-time payment.
**Decision:** The code is licensed under GPL-3.0-or-later (`LICENSE` at the repo root). Signed,
ready-to-install builds with updates are sold as a one-time purchase
([BUSINESS.md](BUSINESS.md#2-license-and-price-options)).
**Consequences:** Anyone may build, modify, and share rewire, and forks must stay GPL. Paid terms may not add
restrictions beyond the GPL. Every dependency must be GPL-3.0-compatible (enforced by `cargo-deny`). Outside
code contributions stay closed until a CLA decision, so the founder keeps the option to relicense.

### ADR-008: No gamification (Accepted)
**Context:** Anxiety makes speaking worse. Streak mechanics push guilt.
**Decision:** No streaks, XP, hearts, mascots, or leaderboards. One honest metric (your number).
**Consequences:** Retention relies on the reminder, real visible progress, and the 10-minute session cap.

### ADR-009: Filler detection = verbatim prompting + VAD "voiced, no word" (Accepted, verify in M1)
**Context:** Whisper tends to remove "um" and "uh" from transcripts.
**Decision:** Use an initial prompt full of fillers to push Whisper toward verbatim output, **and** count VAD
speech segments with no matching Whisper word as hesitation sounds. Validate on the filler fixtures (recall
at least 0.8).
**Consequences:** Better filler counts. If recall stays low, consider a small dedicated filler classifier
(post-MVP).

### ADR-010: TTS rendered to a buffer and played by our own audio output (Accepted)
**Context:** Start time is measured from the end of the cue, so we must know exactly when playback ends.
Letting Windows play TTS directly hides that time.
**Decision:** WinRT `SpeechSynthesizer` → audio stream → decode → play with `rodio` on our clock. Device
output latency is calibrated once.
**Consequences:** Exact timing, and the same pipeline later works for cloud voices (v0.2).

### ADR-011: Speak only, never translate the question (Accepted)
**Context:** Translating the question removes the listening practice.
**Decision:** "Say again" may slow down or reword in English, never translate. Filipino is allowed only on the
user's side (the Bridge).
**Consequences:** Harder at first, by design. A "Show question text" accessibility option exists, but
attempts using it are excluded from your number.

### ADR-012: Join the rekasa7000 house style, *front and back* (Accepted, 2026-12-08)
**Context:** The founder wants one uniform design across their own products. The four written design
systems (akosi, RevEarth, rezorb, the portfolio) already share one idea: a decorated surface and a plain
working surface, ornament that carries a fact, one accent per view, honest numbers. rewire had its own
palette (copper `#C2551F`, verdigris `#276E64`) and type (Instrument Sans, JetBrains Mono).
**Decision:** The portfolio's *front and back* philosophy is the house master
([rekasa7000/DESIGN-PHILOSOPHY.md](https://github.com/rekasa7000/rekasa7000/blob/main/DESIGN-PHILOSOPHY.md#the-house-style)).
rewire uses the house palette and typefaces exactly (deep teal, cream, orange; Anton, Archivo, Courier
Prime) and keeps its copper-wire story: copper is the house orange, verdigris is the house teal. rewire's
own principles get tests in [DESIGN-PHILOSOPHY.md](DESIGN-PHILOSOPHY.md).
**Consequences:** rewire reads as the same brand as the portfolio and rehearse. Fonts and tokens change
before any UI is built (M0), so nothing is thrown away. Light-theme orange `#e8540f` is too weak for small
text, so buttons use `#ff6a1f` in both themes. There is no red: errors and delete are ink.
