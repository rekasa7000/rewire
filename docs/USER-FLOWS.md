# rewire: user flows and screens

Wireframes are rough ASCII drawings that show **what is on screen**, not final visuals. The visual rules are
in [DESIGN.md](DESIGN.md). Keys in `[brackets]` are keyboard shortcuts.

## 1. App map

```
Tray icon ──┬── Start drill ─────────────► Drill
            ├── Review phrases ──────────► Phrase review
            ├── Open rewire ─────────────► Home
            └── Quit

Main window
 ├── Home            (your number, start buttons, phrases due)
 ├── Practice
 │    ├── Drill               (general questions)
 │    ├── Interview prep      (job description sets)
 │    └── Baseline test
 ├── Phrase bank     (list + review)
 ├── Progress
 └── Settings        (audio, voice, practice, AI, reminders, data, about)

First launch ──► Onboarding (Welcome → Mic → Speech model → AI key → Baseline) ──► Home
```

## 2. Onboarding (first launch only)

```
┌──────────────────────────────────────────────────────────────┐
│  rewire                                          step 2 of 5 │
│                                                              │
│  Let's check your microphone.                                │
│                                                              │
│  Microphone   [ Headset (USB)              ▾ ]               │
│  Level        ▮▮▮▮▮▮▯▯▯▯▯▯   Say something.                  │
│                                                              │
│  [ Record 3 seconds ]   [ Play it back ]                     │
│                                                              │
│  Tip: a headset works best. Laptop mics hear the fan.        │
│                                                [ Next  → ]   │
└──────────────────────────────────────────────────────────────┘
```

| Step | Content | Can skip? |
|---|---|---|
| 1 Welcome | One illustration, the promise, "Your voice stays on this computer." | No |
| 2 Microphone | Device picker, level meter, 3-second test | No |
| 3 Speech model | "rewire needs a speech model to understand you (about 190 MB, one time)." Download with progress. | No |
| 4 AI key | What it is used for, link to get a Claude API key, paste field, Test button, cost note | Yes |
| 5 Baseline | "8 questions. No help this time. This is your starting point." | No (can do later from Home) |

## 3. Home

```
┌───────┬──────────────────────────────────────────────────────┐
│ ◉ Home│  Good evening.                                       │
│ ▶ Prac│                                                      │
│ ≡ Bank│   YOUR NUMBER                                        │
│ ↗ Prog│   1.9 s     ↓ 0.4 s from last week                   │
│ ⚙ Set │   Seconds before you start answering. Lower is better│
│       │                                                      │
│       │   [ ▶ Start drill  (Ctrl+Alt+R) ]                    │
│       │   [   Interview prep          ]                      │
│       │                                                      │
│       │   6 phrases due today          [ Review → ]          │
│       │   Last session: yesterday, 10 questions              │
└───────┴──────────────────────────────────────────────────────┘
```

Empty state (no sessions yet): an illustration plus "Take the baseline test to get your number."

## 4. Drill: the core flow

The drill screen has **one big state area** in the middle. The nav rail is hidden during a drill, so there is
nothing to read while listening.

```
State machine (owned by Rust, rendered by React):

 Preparing ─► Speaking ─► YourTurn ─► Answering ─► Processing ─► Review ─► (next) Preparing
                 ▲            │            │                        │
                 │       [R] Say again     │ no speech 15 s         └─► Summary (after last)
                 └────────────┘            ▼
                                       Stuck ─► [R] Say again
                                             ─► [B] Bridge ─► BridgeRecording ─► BridgeResult ─► YourTurn (again)
                                             ─► [S] Skip
```

### 4.1 Speaking (question playing)

```
┌──────────────────────────────────────────────────────────────┐
│  Question 3 of 10                                 [Esc] Pause│
│                                                              │
│                                                              │
│                        ((  ·  ))                             │
│                        Listen.                               │
│                                                              │
│                                                              │
│                                          [R] Say again       │
└──────────────────────────────────────────────────────────────┘
```

No question text. A calm pulse in **listen color** (verdigris).

### 4.2 Your turn / Answering

```
┌──────────────────────────────────────────────────────────────┐
│  Question 3 of 10                                 [Esc] Pause│
│                                                              │
│                         0.8                                  │
│                      Your turn.                              │
│                 ▁▂▅▇▅▂▁▂▃▅▃▂  (your voice)                   │
│                                                              │
│                                                              │
│   [R] Say again    [B] Bridge (Filipino)    [Enter] Done     │
└──────────────────────────────────────────────────────────────┘
```

The timer counts up in **copper** (the house orange) until voice is detected, then freezes as your start
time and turns to ink. From then on the waveform is the one orange thing, showing that the mic is hearing you. The timer stays visible but does not pulse, to avoid stress.

### 4.3 Review (after each answer)

```
┌──────────────────────────────────────────────────────────────┐
│  Question 3 of 10                                            │
│  "Tell me about a time you disagreed with a teammate."       │
│                                                              │
│   START       FIRST WORD     FILLERS     LONG PAUSES         │
│   0.8 s       1.6 s          3           1                   │
│   (lower is better for all four)                             │
│                                                              │
│  What you said                                               │
│  "Uhm, so, in my last project, parang the backend guy..."    │
│        ^^^ filler        ^^^^^^ Filipino slip                │
│                                                              │
│  ✓ Good: you gave a real example right away.                 │
│  → Try: "In my last project, I disagreed with our backend    │
│     developer about..."                                      │
│                                                              │
│  [ + Save "I disagreed with ... about ..." ]                 │
│  [Space] Next question     [A] Answer again                  │
└──────────────────────────────────────────────────────────────┘
```

The start time appears **immediately**. The transcript, numbers, and tip fill in as they arrive (with a
skeleton loader, never a blocking spinner).

### 4.4 Bridge

```
┌──────────────────────────────────────────────────────────────┐
│  Bridge: say it in Filipino or Taglish.                      │
│                                                              │
│  You said:                                                   │
│  [ Nagkaroon kami ng disagreement sa API design, tapos... ]  │
│                                          (you can edit this) │
│                                                              │
│  Simple:        "We disagreed about the API design, so..."   │
│  Professional:  "We had different views on the API design."  │
│                                                              │
│  Key chunks (saved to your bank):                            │
│   • "We had different views on ..."      [undo]              │
│   • "So we agreed to ..."                [undo]              │
│                                                              │
│  [Space] Now say it in English  (timer restarts)             │
└──────────────────────────────────────────────────────────────┘
```

### 4.5 Session summary

Session median start time compared with your number, a list of the 10 questions with start times (the slowest
is highlighted, with "Practice this again"), and phrases added. Buttons: `Done` and `One more round`.

## 5. Interview prep

1. **Interview prep** → `New set` → paste the job description → title (for example "Acme, Backend Engineer")
   → `Create questions`.
2. Preview the 12 questions **as text** (this is the one place where questions are shown before the drill,
   because preparing for the content is part of the job). Remove or regenerate any question.
3. `Start`. It runs like a drill, plus follow-ups and the `[H]` STAR hint card in Review.

## 6. Phrase bank

```
┌───────┬──────────────────────────────────────────────────────┐
│       │  Phrase bank (48)          [ Search… ]   [ + Add ]   │
│       │  6 due today                    [ ▶ Review now ]     │
│       │  ──────────────────────────────────────────────────  │
│       │  We had different views on …    Bridge   due today   │
│       │  That's a good question. …      Starter  in 3 days   │
│       │  The way I see it, …            Feedback in 9 days   │
└───────┴──────────────────────────────────────────────────────┘
```

**Review:** the app speaks a situation prompt ("You need a second to think. Start your answer.") → you say a
phrase → the target phrase is shown with a match score → you rate it [1] Again [2] Hard [3] Good [4] Easy.

## 7. Progress

Your number, a 30-day line chart (start time and first word time, with a baseline marker and the label "Lower
is better"), and a row of small numbers. Every chart has a one-line plain explanation under its title.

## 8. Settings sections

| Section | Settings |
|---|---|
| Audio | Microphone, test, silence timeout (1.5-4 s), max answer length |
| Voice | Voice, speech rate (0.75-1.25), preview |
| Practice | Questions per session, question categories, follow-up chance |
| AI | Provider (Claude), model, key (stored in Windows Credential Manager), test, "What is sent?" explanation |
| Reminders | Daily reminder on/off and time, global hotkey |
| Data | Keep audio (off by default), data folder, export ZIP, delete everything |
| About | Version, license, privacy policy, third-party notices, "Report a problem" (opens GitHub issues) |

## 9. Keyboard map

| Key | Where | Action |
|---|---|---|
| `Ctrl+Alt+R` | Anywhere (global) | Open rewire and start a drill |
| `Space` | Drill review, Bridge result | Next / continue |
| `Enter` | Answering | Done answering |
| `R` | Speaking, Your turn, Stuck | Say again |
| `B` | Your turn, Stuck | Bridge |
| `S` | Stuck | Skip question |
| `A` | Review | Answer again |
| `H` | Review (interview prep) | STAR hint card |
| `Esc` | Drill | Pause menu (Resume, End session) |
| `1`-`4` | Phrase review | Again / Hard / Good / Easy |
| `Ctrl+,` | Main window | Settings |
