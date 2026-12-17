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

- **Copper** = your voice, your turn, action. Drawn in the house orange.
- **Verdigris** = listening, calm, growth. Drawn in the house deep teal (sage in dark theme).

rewire is part of the rekasa7000 house style, *front and back* ([ADR-012](DECISIONS.md),
[DESIGN-PHILOSOPHY.md](DESIGN-PHILOSOPHY.md)). The story is rewire's own; the colors and typefaces are the
house's, exactly. The house teal is, fittingly, what copper turns into after years of daily use.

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

House colors only: deep teal, cream, and orange, with the house role values. **Do not add a hue.** Dark is
the signature look (teal ground, cream ink); light inverts it (cream paper, teal ink). The app follows the
Windows theme.

| Token | Light | Dark | Use |
|---|---|---|---|
| `--paper` (background) | cream `#f3ebdd` | deep teal `#013230` | App background |
| `--surface` | raised paper `#fbf6ec` | raised teal `#06403d` | Panels, the "your number" packet |
| `--ink` (text) | deep teal `#013230` | cream `#f3ebdd` | Main text, focus ring, errors, destructive buttons |
| `--ink-muted` | soft ink `#2f5552` | soft sage `#b9c7bb` | Secondary text |
| `--line` | `#dccfb9` | `#0f4d49` | Hairlines between rows (decoration only, not a control edge) |
| `--line-strong` | deep teal `#013230` | soft sage `#b9c7bb` | Input outlines, the rule that opens a back |
| `--accent` (copper) | `#e8540f`, large marks only | `#ff6a1f` | The one orange thing per view: timer or waveform |
| `--accent-fill` | `#ff6a1f` | `#ff6a1f` | Primary button fill (the one orange thing on screens with one) |
| `--on-accent` | deep teal `#013230` | deep teal `#013230` | Text on orange |
| `--listen` (verdigris) | deep teal `#013230` | soft sage `#b9c7bb` | Listening pulse, Filipino-slip underline, idle tray icon |
| `--signal` | `#1f7a55` | `#9be0b5` | Good deltas, on large figures only |
| `--shadow` | deep teal `#013230` | `#001513` | Hard offset shadow, front screens only |

State color rule: **teal (verdigris) = the app is talking or listening for you to start; orange (copper) =
you are talking.** The same rule applies to the tray icon, the timer, and the waveform. Orange marks only
one thing per view; see [DESIGN-PHILOSOPHY.md](DESIGN-PHILOSOPHY.md#what-orange-marks).

There is no red. Errors are ink with a plain sentence. Delete is an ink-outline button with an explicit
label and a confirm dialog.

**Checked contrast (WCAG AA):**

| Pair | Ratio | Allowed for |
|---|---|---|
| Ink on paper (both themes) | 11.82:1 | All text |
| Muted ink on paper | 6.98:1 light, 7.97:1 dark | All text |
| Deep teal on `#ff6a1f` | 4.89:1 | Button labels (both themes) |
| Deep teal on `#e8540f` | 3.80:1 | **Never for text.** This is why buttons use `#ff6a1f` by day too |
| `#e8540f` on cream | 3.11:1 | Large marks only (72 px timer, waveform) |
| `#ff6a1f` on deep teal | 4.89:1 | All orange marks in dark theme |
| Sage on deep teal (listen, line-strong) | 7.97:1 | All uses |
| `#1f7a55` on cream | 4.46:1 | Large figures only (4.91:1 on raised paper) |
| `#9be0b5` on deep teal | 9.15:1 | All uses |

## 6. Typography

The three house typefaces, no fourth. Fonts are bundled in the app (no web font requests, because the app
works offline).

| Role | Font | License | Use |
|---|---|---|---|
| Display | **Anton** (400) | SIL OFL 1.1 | Front-screen headings and resting figures such as "your number". 24 px and up only |
| UI and body | **Archivo** (400, 500, 600) | SIL OFL 1.1 | All UI text, buttons, transcripts, body |
| Labels and live numbers | **Courier Prime** (400, 700) | SIL OFL 1.1 | The timer, metrics, key hints, field labels, the wordmark |

Courier Prime is monospaced, so the counting timer never jitters.

Type scale (px): 12 / 14 / 16 (body) / 20 / 28 / 40 / 72 (the big timer). Line height 1.5 for body text.
Minimum body size is 14 px.

## 7. Logo

- **Mark:** a single orange (copper) line that starts with a small loop (the translation detour), then runs
  straight and ends by curving into a lowercase **r**. One stroke, round caps.
- **Wordmark:** the house pattern. "rewire" in Courier Prime Bold, lowercase, with the mark in orange on a
  deep-teal tile to its left (as in rehearse and the portfolio).
- **App icon:** the mark (without the loop at small sizes) in orange `#ff6a1f` on a deep-teal `#013230`
  rounded square. A simplified version is used at 16-32 px: just the straight line plus the r curve.
- **Clear space:** the height of the "r" on every side.
- **Don'ts:** no gradients, no 3D, no drop shadows, no mascot, no speech-bubble cliché, no flag colors.

Asset list and generation prompts: [ASSETS.md](ASSETS.md).

## 8. Illustration style

"One-line drawings": a single continuous orange (or ink) line on cream paper, flat, lots of empty space, no
shading, no faces with detailed features. Illustrations appear on front screens only, never during a drill,
and never carry a fact that is not also in text. Subjects: a looping path becoming straight, a person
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
