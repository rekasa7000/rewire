# rewire: product

> **Stop translating. Start answering.**

## 1. One line

rewire is a desktop app that trains you to answer spoken English questions **fast**: from thought to English,
without going through Filipino first.

## 2. Who it is for

**Customer #1 is the founder.** A Filipino software developer who writes English fluently but lost an
interview because every spoken answer had to pass through Filipino first. rewire is built to fix that for one
person before it is built for anyone else.

**Later customers** (only after it works for customer #1):

- developers and VAs applying for remote or foreign jobs
- BPO applicants and agents preparing for promotion interviews
- nurses and caregivers facing interviews abroad
- fresh graduates entering English-speaking workplaces

What they share: they can read and write English well, but they think in Filipino and get judged in spoken
English.

## 3. The problem

Bilingual Filipino professionals can write English fluently but freeze in live English conversation. They
hear a question, translate it into Filipino, form the answer in Filipino, translate it back, and then search
for the English words. In an interview, that loop shows up as missed questions, long pauses, and answers that
are shallower than what they actually think.

| Pain point | What it really is | Why typing hides it |
|---|---|---|
| Vocabulary | Recall under time pressure. The words are known but come too slowly. It feels like a multiple-choice exam where too many options compete. | Typing gives unlimited time to pick |
| Listening / processing | Understanding at real speed, with no rewind | Text stays on the screen |
| Thinking | Translation lag. Filipino to English adds a delay before every answer. | Nobody sees you pause while typing |

### The key insight

**This is a speed problem, not a knowledge problem.** You already know the English. Duolingo-style apps teach
more knowledge (more words, more grammar). rewire trains **speed**: the time between hearing a question and
starting a real answer.

So the product is built around one honest number: **start time**.

## 4. What rewire is, and is not

| rewire is | rewire is not |
|---|---|
| A speaking-speed trainer | A grammar course or a vocabulary course |
| Listen-first: questions are spoken, not shown | A chat app you type into |
| A private desktop tool that works offline | A cloud service that stores your voice |
| Calm and honest: one number, no games | Streaks, hearts, mascots, leaderboards |
| Built for people who think in Filipino | A generic app for all learners |

rewire works next to Duolingo, not against it. Duolingo can grow vocabulary; rewire makes the vocabulary you
already have come out faster. For the founder, rewire replaces Duolingo as the daily English habit.

## 5. Core loop

```
 hear a question  ->  your turn (timer starts)  ->  answer out loud  ->  see your numbers + one tip
        ^                     |                                                |
        |                stuck? Say again / Bridge                             |
        +---------------------------  next question  <-------------------------+
```

One session is about 10 questions and about 10 minutes.

## 6. Features

The MVP list, with acceptance criteria, is in [MVP.md](MVP.md). In short:

**MVP (v0.1)**

1. **Onboarding:** mic check, speech model download, optional AI key, baseline test.
2. **Drill:** listen-only spoken questions, answer timer, transcript, numbers, one tip.
3. **Say again:** reworded or slower question, never translated.
4. **Bridge:** say it in Filipino or Taglish, get natural English, say it again yourself.
5. **Phrase bank:** missed phrases saved automatically, reviewed as spoken drills.
6. **Interview prep:** paste a job description, get a question set with follow-ups.
7. **Progress:** start time trend, fillers, Filipino slips, bank size.
8. **Desktop habits:** tray icon, global hotkey, daily reminder.
9. **Settings and privacy:** mic, voice, speed, AI key, export and delete data.

**Later (not MVP):**
- after-call debrief
- answer outline trainer (STAR, PREP)
- natural cloud voices with different accents
- auto-update
- macOS and Linux builds
- Ollama (local AI)
- public release and payment

## 7. The numbers

The full definitions are in [ARCHITECTURE.md](ARCHITECTURE.md#5-timing-and-metrics).

| Metric | Plain meaning | Good direction |
|---|---|---|
| **Start time** | Seconds until any sound of your voice after "your turn" | Down |
| **First word time** | Seconds until your first real word (fillers don't count) | Down |
| **Fillers per minute** | "uhm", "uh", "parang", "ano", "kasi", "like"... | Down |
| **Long pauses** | Silences over 1 second inside your answer | Down |
| **Filipino slips** | Filipino words inside an English answer | Down |
| **Bridge use** | How often you needed the Bridge | Down over weeks |
| **Words per minute** | Speaking speed, fillers removed | Toward 120-150 |

**Your number** = median start time over the last 7 days. The median is used, not the average, so one bad
question does not ruin the week.

## 8. Success: how we know it works

For customer #1, after 30 days of daily use (protocol in [MVP.md](MVP.md#7-dogfood-plan-30-days)):

| Measure | Target |
|---|---|
| Baseline start time | At least 40% lower than day 0 |
| Baseline first word time | Under 2.5 seconds median |
| Bridge use per session | Less than half of week 1 |
| Sessions | 5 or more per week |
| Real interview | Self-rated "I understood the questions and answered what I meant" |

If the numbers do not move after 30 days, the product idea is wrong or the drill design is wrong. Find out
which before building more features.

## 9. Product principles

1. **Measure speed, not knowledge.** Every feature must help start time, first word time, or listening.
2. **Ears first.** Questions are heard, not read. Text appears only after you answer.
3. **Never translate the question.** Rewording is allowed. Filipino is only for *your* side (the Bridge).
4. **Your words, your story.** AI suggestions improve how you say things. They never invent experience you
   did not mention.
5. **One tip at a time.** After each answer, show one strength and one fix. Not a report card.
6. **Private by default.** Your voice stays on your computer. Only text goes to the AI, and only with your key.
7. **Honest progress.** No streak guilt, no fake points. One number that goes down when you get better.

## 10. Non-goals for the MVP

- Pronunciation or accent scoring. ELSA does this; it is not the bottleneck.
- Grammar lessons.
- Accounts, cloud sync, or a mobile app.
- Recording other people. rewire only ever records your own voice. See
  [legal/README.md](legal/README.md#5-recording-law-ra-4200).

## 11. Risks

| Risk | Why it matters | Plan |
|---|---|---|
| Whisper hides fillers | Whisper often cleans up "uhm" and "uh", so filler counts would be too low | Prompt Whisper for verbatim text, and also count voiced sounds with no word (see [DECISIONS.md](DECISIONS.md) ADR-009). Test with recorded fixtures. |
| Filipino and Taglish speech-to-text is weaker than English | The Bridge depends on understanding Taglish | Use a multilingual model for the Bridge, let the user correct the transcript, and test with real Taglish fixtures |
| Robotic OS voices | Listening practice is less realistic | MVP uses Windows voices; natural cloud voices with accents come in v0.2 |
| Speech-to-text is slow on CPU | Waiting kills the flow | Benchmark `base` vs `small`. Run transcription while showing the start time (which needs no transcription). |
| Founder stops using it | No customer #1 means no product | The 30-day dogfood plan, tray reminder, and a 10-minute session cap |
