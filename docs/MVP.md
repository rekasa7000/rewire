# rewire: MVP plan (v0.1)

The MVP is **"good enough for customer #1 to use every day for 30 days before the next interview."** It is
not a public product. It runs on one Windows 11 computer.

## 1. Scope

| # | Feature | In MVP | Notes |
|---|---|---|---|
| F1 | Onboarding (mic, model, key, baseline) | Yes | |
| F2 | Drill (listen, answer, numbers, tip) | Yes | The core. Build first. |
| F3 | Say again | Yes | Slower audio without AI; reworded with AI |
| F4 | Bridge | Yes | Needs an AI key |
| F5 | Phrase bank + spoken review | Yes | Simple spaced repetition |
| F6 | Interview prep from a job description | Yes | Needs an AI key |
| F7 | Progress screen | Yes | One chart and a few numbers |
| F8 | Tray, global hotkey, daily reminder | Yes | |
| F9 | Settings, export, delete all | Yes | |
| - | After-call debrief | No (v0.2) | |
| - | Answer outline trainer (STAR/PREP) | No (v0.2) | MVP shows a STAR hint card in interview prep only |
| - | Natural cloud voices / accents | No (v0.2) | |
| - | Auto-update | No (v0.2) | |
| - | macOS / Linux | No (v0.3) | Core crates are still tested on Linux in CI |
| - | Payments, license keys, website | No (v1.0) | See [BUSINESS.md](BUSINESS.md) |

## 2. Acceptance criteria

A feature is done when every line in its list is true **and** covered by an automatic test where marked [T].

### F1 Onboarding
- [ ] First launch shows 4 steps: Welcome, Microphone, Speech model, AI key (optional), then Baseline.
- [ ] Mic step lists input devices, shows a live level meter, and plays back a 3-second test recording.
- [ ] Model step downloads the speech model with progress, can resume after a network drop, and checks the
      SHA-256. A bad file is deleted and the step shows an error. [T]
- [ ] AI key step can be skipped. A pasted key is tested with one tiny request, then saved in Windows
      Credential Manager, never in a file or in the webview. [T]
- [ ] Baseline runs 8 fixed questions with no Say again and no Bridge, and saves the median start time and
      median first word time. [T]

### F2 Drill
- [ ] A session has 10 questions by default (setting: 5-20).
- [ ] The question is **spoken only**. No question text on screen until the answer is done.
- [ ] A short "your turn" sound plays after the question. The start time is measured from the end of that
      sound. [T]
- [ ] Recording starts automatically at the cue. No button press is needed to start talking.
- [ ] The answer ends after 2.5 s of silence following speech, or on `Enter`, or at 120 s. [T]
- [ ] If there is no speech within 15 s, the drill offers Say again, Bridge, or Skip. The attempt is saved as
      "no answer". [T]
- [ ] **Start time is shown right away**, before transcription finishes. [T]
- [ ] After transcription: transcript, first word time, fillers, long pauses, words per minute, Filipino slips.
      [T]
- [ ] With an AI key: one strength, one fix, and a better version of the answer in under 80 words that uses
      only facts the user said. Without a key: numbers only.
- [ ] Session summary: median start time for the session compared with your number, and phrases added to the
      bank.

### F3 Say again
- [ ] `R` or the button replays the question. First replay: same words at 0.85x speed. Second replay: reworded
      in simpler English (AI) or same words at 0.75x (no AI).
- [ ] The question is never translated into Filipino. [T] (prompt test plus output language check)
- [ ] The start time is measured from the cue after the **last** replay. The replay count is saved and shown.
      [T]

### F4 Bridge
- [ ] `B` or the button starts a Filipino/Taglish recording that uses the multilingual model.
- [ ] The user can edit the transcript before sending it.
- [ ] Output: a simple English version, a professional English version, and 1-3 key chunks (short reusable
      phrases).
- [ ] Then "Your turn, in English": the user answers again, and this second attempt is the one measured
      (marked "with Bridge"). [T]
- [ ] Key chunks are added to the phrase bank automatically (they can be undone). [T]

### F5 Phrase bank
- [ ] List with search. Add, edit, archive. Source shown (Bridge, feedback, manual, starter).
- [ ] Ships with about 40 starter phrases: answer openers, phrases that buy time, linking phrases.
- [ ] Review drill: the app says a situation prompt ("Start an answer when you need a moment to think"), and
      you say a phrase out loud. It is checked by fuzzy match against the target phrase. [T]
- [ ] Scheduling: the result (again, hard, good, easy) sets the next due date with a simple SM-2 style
      algorithm. [T]

### F6 Interview prep
- [ ] Paste a job description (plain text, max 20,000 characters) and give the set a title.
- [ ] AI creates 12 questions: 4 behavioral, 4 role or technical, 2 about the company or motivation, and
      2 curveballs. Each has 1 follow-up.
- [ ] A follow-up is asked after the answer about 50% of the time, like a real interviewer.
- [ ] A STAR hint card can be opened with `H` after the answer (never during the thinking time).
- [ ] Sets are saved and can be replayed.

### F7 Progress
- [ ] Your number (7-day median start time), with the change compared with the previous 7 days.
- [ ] Line chart of daily median start time and first word time for the last 30 days, with the baseline
      marked.
- [ ] Small numbers: sessions this week, fillers per minute, Filipino slips, Bridge use, bank size, phrases
      due.
- [ ] Every chart has a plain-language label on screen ("Lower is better").

### F8 Desktop habits
- [ ] Tray icon with: Start drill, Review phrases, Open rewire, Quit.
- [ ] Global hotkey `Ctrl+Alt+R` opens rewire and starts a drill (configurable).
- [ ] Daily reminder notification at a set time (default 8:00 PM). It is skipped if a session is already done
      today.
- [ ] Closing the window minimizes to tray (setting). Single instance only.

### F9 Settings and privacy
- [ ] Settings for: input device, voice, speech rate, session length, silence timeout, reminder time, hotkey,
      AI model, keep audio (default **off**), theme.
- [ ] Export all data as a ZIP (JSON + CSV, plus audio if kept). [T]
- [ ] "Delete everything" removes the database, audio, models (optional), and the stored key, after typing
      DELETE to confirm. [T]

## 3. Milestones

Sizes: S = 1-2 days, M = 3-5 days, L = 1-2 weeks of part-time work. Each milestone ends with a tagged
pre-release.

### M0 Foundations (M)
- [ ] Cargo workspace with crates `rewire-core`, `rewire-audio`, `rewire-stt`, `rewire-tts`, `rewire-ai`,
      `rewire-store` ([ARCHITECTURE.md](ARCHITECTURE.md#3-repository-layout)).
- [ ] Frontend: Tailwind v4, shadcn/ui (Base UI), routing, design tokens from [BRAND.md](BRAND.md), fonts
      bundled locally.
- [ ] Test runners: `cargo test`, Vitest + Testing Library, WebdriverIO + `tauri-driver` with one smoke test.
- [ ] CI workflows `ci.yml`, `e2e.yml`, `security.yml`, Dependabot ([CI-CD.md](CI-CD.md)).
- [ ] Strict CSP and minimal Tauri capabilities. The CSP is currently `null` in the scaffold; fix it here.
- [ ] `ts-rs` type generation and a CI check that the generated types are up to date.
- [ ] Placeholder app icon generated from the brand mark.

### M1 Timing engine (L), the riskiest part, so it comes first
- [ ] Mic capture (`cpal`), 16 kHz mono resampling, ring buffer, level meter event.
- [ ] Voice activity detection (Silero VAD) with tests on fixture WAVs.
- [ ] Whisper transcription with word timestamps, verbatim prompt, and model manager (download, resume,
      SHA-256).
- [ ] Metrics calculation in `rewire-core` (pure functions, with golden-file tests).
- [ ] Dev screen: "say something" then show start time, transcript, and metrics. **Exit test:** on 20 recorded
      fixtures, start time is within ±150 ms of hand-labeled truth.

### M2 Drill loop (L)
- [ ] Windows TTS rendered to a buffer and played through our own output, so the playback end time is exact.
- [ ] "Your turn" cue, session state machine in Rust, frontend renders state events.
- [ ] Bundled offline question bank (150 original questions).
- [ ] Say again (no-AI version), no-answer handling, session summary.
- [ ] Onboarding steps 1-3 and the baseline test.

### M3 AI layer (M)
- [ ] Claude client in `rewire-ai` (raw HTTPS, key from Credential Manager), structured outputs, refusal and
      error handling, `MockLlm` for tests.
- [ ] Feedback, AI Say again (rewording), AI key onboarding step.
- [ ] Prompt eval set and runner (manual, not in CI) ([AI-BEHAVIOR.md](AI-BEHAVIOR.md#7-evals)).

### M4 Bridge + phrase bank (M)
- [ ] Bridge flow, editable transcript, chunks to bank.
- [ ] Phrase bank screen, starter phrases, spoken review, scheduling.

### M5 Interview prep + progress (M)
- [ ] Job description to question set, follow-ups, STAR hint card.
- [ ] Progress screen and charts.

### M6 Desktop polish + v0.1.0 (M)
- [ ] Tray, global hotkey, reminder, minimize to tray, single instance, window state.
- [ ] Settings, export, delete everything.
- [ ] Final icon and installer images ([ASSETS.md](ASSETS.md)), About screen with third-party notices.
- [ ] Manual QA checklist ([TESTING.md](TESTING.md#7-manual-qa-checklist-before-each-release)) passes.
- [ ] Tag `v0.1.0`. The release workflow builds the NSIS installer. Install it on the founder's machine.

## 4. Definition of done (every pull request)

- CI is green: lint, type check, unit tests, integration tests, e2e smoke.
- New logic has tests. Bug fixes start with a failing test.
- UI copy follows the voice rules in [BRAND.md](BRAND.md#4-voice-and-copy) (plain English, B1 level).
- Docs are updated if behavior, data, or a decision changed.
- No new network host, permission, or data field without updating [ARCHITECTURE.md](ARCHITECTURE.md) and
  [legal/PRIVACY.md](legal/PRIVACY.md).

## 5. Out of scope (do not build in v0.1)

Accounts, sync, mobile, payments, license keys, telemetry, crash reporting, website, multiple user profiles,
pronunciation scoring, grammar lessons, recording other people, browser extension.

## 6. Post-MVP roadmap

| Version | Theme | Main items |
|---|---|---|
| v0.2 | Real-world practice | After-call debrief (re-speak what you wished you said), answer outline trainer, natural cloud voices with accents (US, UK, AU, IN, PH), auto-updater |
| v0.3 | Cross-platform | macOS and Linux builds, Ollama local AI option |
| v1.0 | Public | Signed installers, payment, website, Microsoft Store listing ([BUSINESS.md](BUSINESS.md)) |

## 7. Dogfood plan (30 days)

1. **Day 0:** Baseline test. Write down 3 real interview questions that went badly.
2. **Every day:** One 10-minute session (drill or interview prep) and phrase review when due.
3. **Every Sunday:** Baseline test again (same difficulty, different questions). Write 3 lines in
   `dogfood/week-N.md` (kept private, not committed): what felt easier, what still blocks, which feature was
   ignored.
4. **Day 30:** Compare with the targets in [PRODUCT.md](PRODUCT.md#8-success-how-we-know-it-works). Decide:
   keep building, change the drill design, or stop.
5. **After a real interview:** Note which questions caused freezing. Add them to an interview set.
