# rewire: brand

## 1. Name

**rewire**, always lowercase, including at the start of a sentence. It belongs to the founder's "re-" family
(rehearse, rezorb, rekap, reliva, rebudget).

**Meaning:** you are not missing English; your brain sends it the long way round (English → Filipino →
English). rewire trains a direct wire: thought → English.

**Relationship to rehearse:** rehearse is for a script you prepared ("say it right"). rewire is for answers
you did not prepare ("think it fast").

> **Trademark check pending.** "ReWire" is a known audio-software name (Reason Studios), and there are
> "Rewire" habit apps. Search before any public release, see
> [legal/README.md](legal/README.md#2-trademark-check-for-rewire). Backup names: **respond**, **reflex**
> (note: Reflex is also a Python framework), **reply**, **recall**.

## 2. Promise

| | |
|---|---|
| Tagline | **Stop translating. Start answering.** |
| One-liner | A desktop trainer that makes your spoken English as fast as your thinking. |
| For the README | You write English fine. Out loud, your brain takes the long way round. rewire trains the short way. |
| Proof point | "From 4 seconds to 1." (Only use real numbers from the founder's own data.) |

## 3. Brand idea: the copper wire

A wire carries a signal **straight**. Copper is the metal of wire. Over time copper grows verdigris (green
patina), the sign of something used every day. So the brand uses two colors:

- **Copper** = your voice, your turn, action.
- **Verdigris** = listening, calm, growth.

The visual motif is **one continuous line**. The detour (a loop) is drawn, then cut straight.

## 4. Voice and copy

rewire's own words must practice what it preaches. The users are English learners under stress.

| Rule | Do | Don't |
|---|---|---|
| Plain English, CEFR B1 | "Your turn." | "Commence your response." |
| Short sentences (max about 15 words) | "Say it in Filipino. Then say it in English." | Long, nested explanations |
| No idioms in the UI | "You started faster today." | "You're on fire!" |
| Honest, calm | "Slower than usual. That's normal on tired days." | "Oops! You broke your streak 😢" |
| Explain numbers on screen | "1.9 s, seconds before you start answering. Lower is better." | A bare number with a tooltip |
| Filipino is welcome, not a mistake | "Filipino slip: *parang*" | "Error: non-English word" |
| Second person, present tense | "You said..." | "The user stated..." |

Tone sliders: **calm** over hype, **direct** over polite filler, **warm** over formal, **coach** over teacher.

Words to avoid: streak, XP, level up, crush it, oops, fail, wrong (use "try" instead), native speaker (use
"fluent speaker").

## 5. Color

Values are starting points. Check every text pair for at least 4.5:1 contrast (WCAG AA) in M0.

| Token | Light | Dark | Use |
|---|---|---|---|
| `--paper` (background) | `#F7F4EE` | `#121417` | App background |
| `--surface` | `#FFFFFF` | `#1B1E23` | Cards, panels |
| `--ink` (text) | `#16181D` | `#ECE8E1` | Main text |
| `--ink-muted` | `#5C6068` | `#9DA1A8` | Secondary text |
| `--line` | `#E4DED3` | `#2A2E34` | Borders, dividers |
| `--copper` | `#C2551F` | `#F08A4B` | Your turn, record, primary button, the timer |
| `--copper-soft` | `#F6E1D5` | `#3A2418` | Copper backgrounds |
| `--verdigris` | `#276E64` | `#4FB3A4` | Listening state, success, "better" deltas |
| `--verdigris-soft` | `#DCEDEA` | `#16302C` | Listening backgrounds |
| `--danger` | `#B3261E` | `#F2B8B5` | Errors, delete |

State color rule: **verdigris = the app is talking or listening for you to start; copper = you are talking.**
The same rule applies to the tray icon, the timer, and the waveform.

## 6. Typography

Fonts are bundled in the app (no web font requests, because the app works offline).

| Role | Font | License | Use |
|---|---|---|---|
| UI and body | **Instrument Sans** (400, 500, 600) | SIL OFL 1.1 | Everything |
| Numbers and timer | **JetBrains Mono** (500), tabular figures | SIL OFL 1.1 | Start time, metrics, timer |

Type scale (px): 12 / 14 / 16 (body) / 20 / 28 / 40 / 72 (the big timer). Line height 1.5 for body text.
Minimum body size is 14 px.

## 7. Logo

- **Mark:** a single copper line that starts with a small loop (the translation detour), then runs straight and
  ends by curving into a lowercase **r**. One stroke, round caps.
- **Wordmark:** "rewire" in Instrument Sans SemiBold, lowercase, slightly tight tracking (-1%). The mark sits
  left of the wordmark.
- **App icon:** the mark (without the loop at small sizes) in copper on an ink rounded square. A simplified
  version is used at 16-32 px: just the straight line plus the r curve.
- **Clear space:** the height of the "r" on every side.
- **Don'ts:** no gradients, no 3D, no drop shadows, no mascot, no speech-bubble cliché, no flag colors.

Asset list and generation prompts: [ASSETS.md](ASSETS.md).

## 8. Illustration style

"One-line drawings": a single continuous copper (or ink) line on a paper background, flat, lots of empty
space, no shading, no faces with detailed features. Subjects: a looping path becoming straight, a person
speaking with a line leaving their mouth, a thread connecting two points.

## 9. Sound

The app is audio-first, so sound is part of the brand.

| Sound | Character | Length |
|---|---|---|
| Your turn | Soft, warm two-note rising tone (copper) | about 120 ms |
| Answer saved | Single low soft tick | about 80 ms |
| Session done | Three-note rising chime | about 600 ms |
| Reminder | Same as "your turn", quieter | about 120 ms |

No buzzers or "wrong" sounds, ever.
