# rewire: testing

**Goal:** every push proves that the timing engine is accurate and the app still works, without a human,
a microphone, a speaker, or an AI key.

## 1. Test pyramid

| Layer | Tool | Where | Runs in CI | What it covers |
|---|---|---|---|---|
| Unit (Rust) | `cargo test`, `insta` (snapshots), `proptest` (properties) | `crates/*/src` | Every push (Windows, Linux) | Session state machine, metrics, filler rules, SRS scheduling, prompt building, schema parsing, migrations |
| Integration (Rust) | `cargo test --test '*'` | `crates/*/tests` | Every push (Windows, Linux) | Fixture WAV → VAD → start time; fixture WAV → Whisper (tiny) → words; SQLite export and delete; model download with a local HTTP server |
| Frontend unit/component | Vitest + Testing Library + `@tauri-apps/api/mocks` (`mockIPC`) | `src/**/*.test.tsx` | Every push | Components render each state, keyboard shortcuts, copy labels present, a11y checks (`vitest-axe`) |
| Contract | `ts-rs` export + `bun run check:bindings` (no change in `src/bindings`, new files included) | CI step | Every push | Rust and TS types stay in sync |
| End-to-end | WebdriverIO + `tauri-driver` + `msedgedriver` | `tests/e2e/` | Every PR (Windows) | The real app in test mode: onboarding, full drill, Bridge, bank review, export, delete |
| Benchmark | `criterion` | `crates/rewire-stt/benches` | Manually + weekly job (report only) | Transcription speed per model |
| Prompt evals | `rewire-ai` eval binary | `evals/` | **Manually only** (costs money) | AI output quality ([AI-BEHAVIOR.md](AI-BEHAVIOR.md#7-evals)) |

## 2. Test mode

`REWIRE_TEST_MODE=1` switches the app to fakes ([ARCHITECTURE.md](ARCHITECTURE.md#12-testing-seams)):

| Real | Fake in test mode |
|---|---|
| Microphone (`cpal`) | `FileInput`: plays `tests/fixtures/audio/<name>.wav` as the mic, at real-time speed or `REWIRE_TEST_SPEED=10` |
| Speakers (`rodio`) | `NullOutput`: records what would play and the exact audio-clock times |
| Windows TTS | `FakeTts`: N ms of silence per word |
| Whisper | Real Whisper with `tiny.en` in CI, or `FixtureStt` with the stored transcript for fast e2e |
| Claude | `MockLlm`: returns recorded JSON from `tests/fixtures/ai/*.json` |
| Credential Manager | In-memory store |
| App data folder | Temp dir from `REWIRE_DATA_DIR` |
| Clock | Audio clock from the fake input; the wall clock can be frozen |

The e2e harness chooses which fixture plays for each question through a test-only command
`test_queue_audio(name)`. It is compiled **only** with the `test-mode` Cargo feature, so it never ships.

## 3. Audio fixtures

`tests/fixtures/audio/` holds short 16 kHz mono WAVs of the founder's own voice (the founder owns them and
agrees to commit them). Each has a JSON label made by hand in Audacity:

```json
{ "file": "quick-answer.wav", "cue_end_ms": 0, "onset_ms": 640, "first_word_ms": 640,
  "fillers": [], "words": ["I", "think", "the", "main", "reason", "..."], "lang": "en" }
```

Starter set (about 20 files, under 10 MB total):

| Name | Tests |
|---|---|
| `quick-answer` | Normal onset |
| `slow-start-3s` | Long thinking time |
| `um-then-answer` | Filler first: start time < first word time |
| `uh-mid-pauses` | Mid-answer fillers and pauses over 1 s |
| `early-start` | Speech starts before the cue ends |
| `silence-20s` | No answer → Stuck after 15 s |
| `breath-noise` | Breath and click must not count as onset |
| `fan-noise` | Steady background noise |
| `taglish-bridge` | Filipino/Taglish transcription |
| `parang-slips` | Filipino slips in an English answer |
| `quiet-voice` | Low level, "too quiet" warning |
| `long-answer-90s` | Max length and end detection |
| `phrase-review-match` | Fuzzy match for bank review |

**Accuracy gate (CI):** for every fixture, `|start_ms − label.onset_ms| ≤ 150` and
`|first_word_ms − label.first_word_ms| ≤ 300`. Filler recall on the filler fixtures is at least 0.8. These
numbers are the M1 exit criteria too.

## 4. Whisper in CI

- Model: `ggml-tiny.en-q5_1.bin` (32 MB), downloaded once and cached with `actions/cache`, keyed by its
  SHA-256.
- Integration tests assert **loose** facts (key words present, word count within ±20%, timestamps inside
  the right window), because tiny is less accurate than the model users get.
- Tests that need the multilingual model (`taglish-bridge`) are marked `#[ignore]` and run in the weekly
  `models.yml` job with `ggml-base-q5_1.bin`.

## 5. Coverage

Measured with `cargo llvm-cov` (Rust) and `vitest --coverage` (v8). Reports are uploaded as CI artifacts.
The Rust minimums are checked per crate by `scripts/ci/check-rust-coverage.ts`; a crate with no code yet is
reported, not failed. The frontend minimum is a vitest threshold in `vite.config.ts`.

| Area | Minimum (CI fails below) |
|---|---|
| `rewire-core` | 90% lines |
| `rewire-store`, `rewire-ai` | 80% |
| `rewire-audio`, `rewire-stt` (excluding device code) | 70% |
| Frontend `src/features` | 70% |

## 6. Rules

- Bug fix = a failing test first, then the fix.
- No test hits the real network. A test that needs HTTP uses a local server (`wiremock`).
- No `sleep` in tests. Use the fake clock or wait for events.
- Snapshot updates (`cargo insta review`) must be reviewed in the PR diff, never accepted blindly.
- Flaky test = a bug. Quarantine it with an issue link within a day, fix it within a week.

## 7. Manual QA checklist (before each release)

Run on the founder's Windows 11 machine with the release build.

- [ ] Fresh install (no data folder): onboarding end to end, model download, baseline.
- [ ] Upgrade install over the previous version: data kept, migrations ran, backup file created.
- [ ] USB headset, laptop mic, and a Bluetooth headset: start times look sensible (compare with a stopwatch
      on 5 questions; Bluetooth must be calibrated).
- [ ] Unplug the mic mid-drill → pause and message. Plug it back in → resume.
- [ ] Sleep and wake the laptop with the app in the tray → hotkey and reminder still work.
- [ ] Wi-Fi off: drill works, AI badge shows offline, Bridge disabled with a message.
- [ ] Invalid AI key → clear message; drill continues.
- [ ] Windows text size at 150% and dark mode: layout holds, contrast OK.
- [ ] Keyboard only: a full session plus phrase review without the mouse.
- [ ] Narrator: state changes are announced.
- [ ] Export ZIP opens and the CSVs load in a spreadsheet. Delete everything → restarts into onboarding, and
      the key is gone from Credential Manager.
- [ ] Installer: SmartScreen behavior noted; uninstall removes the app (data is kept unless chosen).
