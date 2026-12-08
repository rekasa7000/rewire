# rewire: design philosophy

> **A straight wire.** Your brain sends English the long way round. rewire draws the loop, then cuts it
> straight. The drill is the back of the packet: almost nothing on screen, because the work happens in your
> ears and your mouth.

This document explains *why* rewire looks the way it does. [DESIGN.md](DESIGN.md) is the *what*: layout,
drill states, components, accessibility. [BRAND.md](BRAND.md) holds the name, voice, colors, type, and
logo. When they disagree, fix whichever is wrong.

**rewire is in the house.** It follows the rekasa7000 house style,
[*front and back*](https://github.com/rekasa7000/rekasa7000/blob/main/DESIGN-PHILOSOPHY.md#the-house-style):
the house palette and typefaces exactly, and house principles 2 to 9 with their tests. This document only
answers what the house leaves to each product: its front and back, its metaphor, what orange marks, its
ambient moment, its own principles, and its exceptions.

---

## Lineage

| Date | Event |
|---|---|
| 2026-12-08 | The plan is written with its own palette (copper `#C2551F`, verdigris `#276E64`, neutral paper and ink) and its own type (Instrument Sans, JetBrains Mono). The nine principles live in DESIGN.md without tests. |
| 2026-12-08 | The owner asks for one uniform design across their own products. The portfolio's *front and back* becomes the house style ([ADR-012](DECISIONS.md)). rewire keeps its copper-wire story and moves onto the house colors and typefaces: copper becomes the house orange, verdigris becomes the house teal. The principles move here and each one gets a test. |

---

## The metaphor: copper wire and its patina

Copper is the usual metal for electrical wire because it carries a signal well and bends without breaking.
Left out in the weather, copper changes color over the years from orange-brown to a green-blue patina, often
called verdigris. Old copper roofs and the Statue of Liberty are the familiar examples.

That gives rewire its two colors, and they are already the house's two colors:

| Story | House color | Means in rewire |
|---|---|---|
| **Copper**, the bright new wire | Orange | **You.** Your turn, your voice, the action you take. |
| **Verdigris**, the patina of daily use | Deep teal (sage in dark theme) | **The app.** It is talking, or listening for you to start. |

The visual motif is **one continuous line**: a small loop (the detour through Filipino), then a straight run.
The line is the only illustration style, and it is drawn in orange or in ink, on cream.

---

## Front and back in rewire

| | **Front**: house ornament allowed | **Back**: plain, still branded |
|---|---|---|
| Where | Onboarding welcome, Home's "your number" packet, baseline result, session summary, empty states, About | Every drill state, Review, Bridge, the phrase bank, Progress charts, Settings |
| Allowed | Anton display type, the one-line illustration, a hard offset shadow, static paper grain, a slight tilt (−1° to 2°) on the "your number" packet | House colors, hairline rules, Courier Prime labels, fixed-field metric rows |
| Never | A fact that exists only inside a drawing; anything that loops or moves on its own | Illustration, grain, tilt, shadow, or any motion that is not audio |

A drill is all back. If you only ever drill, you see almost no ornament, and that is correct.

---

## What orange marks

Orange is **your voice**, and it marks one thing per view (house principle 2):

| View | The one orange thing |
|---|---|
| Home, Practice, onboarding | The primary button ("Start drill", "Next") |
| Drill: your turn | The timer, while it counts |
| Drill: answering | The live waveform. The timer freezes and turns to ink: it is now a printed figure. |
| Review, Bridge, summary | The primary button ("Next question", "Your turn, in English") |
| Tray icon | The dot or mark that says "due" or "drill running" |

Focus rings, links, filler underlines, form errors, and destructive buttons are drawn in **ink**, so they
never spend the orange.

---

## Principles

House principles 2 to 9 apply as written. These are rewire's own. Each has a test; a screen that fails its
test is not finished.

### 1. Ears first, eyes second
During a drill the screen is nearly empty. The question is **heard, never read**, until you answer. Visuals
only tell you the state: listen, your turn, recording, done.
*Test:* turn the monitor off and do a five-question drill using only sound and the keyboard. Every state
change has a sound or a screen-reader announcement, and you finish without looking.

### 2. One thing at a time
Each drill state shows one main element: a pulse, a timer, or a result. No sidebars, no notifications, no
nav rail during a drill. After the answer, show one strength and one fix, not a dashboard.
*Test:* screenshot each drill state. Each has one main element and no nav rail. Review shows exactly one
strength and one fix.

### 3. The keyboard is the controller
Every drill action has a single-key shortcut, shown on its button (`[R] Say again`). Focus never gets lost.
`Esc` always means "pause, I need a moment".
*Test:* unplug the mouse and go from Home to the session summary. Focus is always visible, and `Esc` pauses
in every drill state.

### 4. Lives in the tray, starts in a second
rewire should be faster to start than opening a browser tab: a global hotkey, a tray menu, and a reminder.
Questions are prepared before you press start.
*Test:* with the app closed to the tray, one action (the hotkey or one click) starts a drill, and the first
question plays with no loading screen.

### 5. Offline and private by design
No spinners waiting for the internet in the core loop. Your voice is processed on your computer. When AI is
used, the UI says so in plain words.
*Test:* turn off the network and do a drill. Nothing in the core loop waits or fails, and every AI feature
says plainly that it is paused.

### 6. Calm, not a game
No streaks, hearts, XP, mascots, confetti, or leaderboards (ADR-008). Anxiety is part of the problem, so the
app must not add more. Progress is **one honest number** and a quiet chart.
*Test:* search the UI copy and assets for the words to avoid in [BRAND.md](BRAND.md#4-voice-and-copy) and for
any reward animation. There are none.

### 7. The app speaks plain English
All UI copy follows the B1 rules in [BRAND.md](BRAND.md#4-voice-and-copy). Every number and chart has a
visible plain-language label, not tooltip-only.
*Test:* hover nothing. Every number on screen still shows what it measures, its unit, and which way is better.

### 8. Feedback after, never during
Nothing on screen changes in a way that pulls attention while you are thinking or speaking. Tips come only
after the answer.
*Test:* record the screen during an answer. The only things that move are the waveform and, before you start,
the timer.

### 9. Behave like a native app
Remember window size and position. Follow the system light or dark theme. Handle high DPI and multiple
monitors. Allow only one instance. Closing goes to the tray (setting). Context menus are native where
possible. Text is selectable only where it is useful (transcripts, phrases).
*Test:* move, resize, close, and reopen: same size and place. Switch the Windows theme: the app follows.
Launch it twice: one window.

---

## Exceptions to house rules

| House rule | rewire's exception | Why |
|---|---|---|
| 5. Printed, not counted | The "your turn" timer counts up while it waits for your voice. | It is not a figure being revealed; it is a live clock measuring you, true at every frame. The moment you speak it freezes, turns to ink, and becomes a printed figure. |
| 6. One ambient moment | rewire has **no** ambient moment. The listening pulse and the waveform move, but they are not ambient. | They follow real audio, so they are information, like the portfolio's live cursors. With `prefers-reduced-motion` they become static color changes. |
| 7. Three typefaces | None, but the jobs are fixed: Anton for display and resting figures (24 px and up), Archivo for all UI and body text, Courier Prime for the timer, live numbers, metrics, labels, and key hints. | Courier Prime is monospaced, so a counting timer never jitters. |

---

## Anti-references (what rewire must not look like)

- **A streak-and-mascot language app.** Flames, hearts, owls, level-ups, guilt notifications.
- **An exam.** Red crosses, green ticks, a score out of 100, "wrong".
- **A recording studio.** Meters, knobs, and waveforms as wallpaper. The one waveform proves the mic hears
  you; it is not decoration.
- **A dashboard after every answer.** Ten metrics at once. Review is one strength and one fix.
- **A chat window.** The question is heard, not typed into a bubble.
- **Generic AI shine.** Sparkles, purple gradients, glowing "AI" badges. Off palette, and the house says no.

---

## References

- rekasa7000, [`DESIGN-PHILOSOPHY.md`](https://github.com/rekasa7000/rekasa7000/blob/main/DESIGN-PHILOSOPHY.md):
  the house style, *front and back*.
- [BRAND.md](BRAND.md): the copper wire, voice, colors, type, logo, sound.
- [DECISIONS.md](DECISIONS.md): ADR-008 (no gamification), ADR-011 (never translate the question), ADR-012
  (join the house style).
