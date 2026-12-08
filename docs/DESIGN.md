# rewire: design philosophy

rewire is a **desktop app**, not a website in a window. These rules come from that fact and from the job:
training your ears and your mouth, not your eyes.

## 1. Principles

### 1. Ears first, eyes second
During a drill the screen is nearly empty. The question is **heard, never read**, until you answer. Visuals
only tell you the state: listen, your turn, recording, done. If you could do the drill with your eyes
closed, the design is right.

### 2. One thing at a time
Each drill state shows one main element: a pulse, a timer, or a result. No sidebars, no notifications, no
nav rail during a drill. After the answer, show one strength and one fix, not a dashboard.

### 3. The keyboard is the controller
Every drill action has a single-key shortcut, shown on its button (`[R] Say again`). You can do a whole
session without the mouse. Focus never gets lost. `Esc` always means "pause, I need a moment".

### 4. Lives in the tray, starts in a second
rewire should be faster to start than opening a browser tab: a global hotkey, a tray menu, and a reminder.
Starting a drill takes **one action**. Questions are prepared before you press start.

### 5. Offline and private by design
No spinners waiting for the internet in the core loop. Your voice is processed on your computer. When AI is
used, the UI says so in plain words.

### 6. Calm, not a game
No streaks, hearts, XP, mascots, confetti, or leaderboards. Anxiety is part of the problem, so the app must
not add more. Progress is **one honest number** and a quiet chart.

### 7. The app speaks plain English
All UI copy follows the B1 rules in [BRAND.md](BRAND.md#4-voice-and-copy). Every number and chart has a
visible plain-language label, not tooltip-only.

### 8. Feedback after, never during
Nothing on screen changes in a way that pulls attention while you are thinking or speaking (except the
waveform, which proves the mic hears you). Tips come only after the answer.

### 9. Behave like a native app
Remember window size and position. Follow the system light or dark theme. Handle high DPI and multiple
monitors. Allow only one instance. Closing goes to the tray (setting). Context menus are native where
possible. Text is selectable only where it is useful (transcripts, phrases).

## 2. Window and layout

| Window | Size | Notes |
|---|---|---|
| Main | 1100 × 760 default, 720 × 560 minimum | Resizable, remembers its state |
| Drill (inside main) | Full content area, nav rail hidden | Center column max 640 px wide |
| Onboarding | Same window, wizard layout | No nav rail |

**Layout:** a 64 px icon nav rail on the left (Home, Practice, Bank, Progress, Settings, with labels on hover
**and** a text label under each icon), then a content area with a centered column (max 960 px). Spacing is a
4 px scale (4, 8, 12, 16, 24, 32, 48, 64).

**Title bar:** use the native Windows title bar in the MVP (better accessibility and snap layouts). A custom
title bar is a later design decision.

## 3. Drill states (visual spec)

| State | Main element | Color | Motion |
|---|---|---|---|
| Preparing | Small "Get ready" text | ink-muted | Fade in |
| Speaking | A ring that pulses gently with the audio level, plus "Listen." | verdigris | Pulse follows the voice, max 1.05 scale |
| Your turn | Big timer (72 px mono) counting up from 0.0, plus "Your turn." | copper | None (no pulsing timer, to keep stress low) |
| Answering | Timer frozen at the start time, plus a live waveform | copper | Waveform only |
| Processing | Start time stays; skeleton lines for the transcript | ink-muted | Shimmer at most 1 s, then static |
| Review | Metric row, transcript, strength and fix | ink + verdigris for good deltas | Content fades in |
| Stuck | "Take your time." plus 3 options | ink | None |

With `prefers-reduced-motion`, all pulses become static color changes.

## 4. Components (from shadcn/ui, restyled with brand tokens)

Button (primary copper, secondary outline, ghost), Kbd (shortcut hint), Card, Tabs, Input, Textarea,
Select, Slider (speech rate), Switch, Dialog (delete confirm), Toast (sonner), Progress (download), Tooltip
(extra only, never the only label), Badge (phrase source), Table (bank).

Custom components:
- `BigTimer`: tabular mono digits, freezes on onset.
- `ListenPulse`: driven by the `audio://level` event of the question playback.
- `Waveform`: canvas, 30 fps, last 3 s of the mic level.
- `MetricTile`: number, unit, plain label, and direction ("lower is better").
- `TranscriptView`: highlights fillers (copper underline) and Filipino slips (verdigris underline), with a
  legend under it.
- `ShortcutBar`: the keys available in the current state.

## 5. Accessibility

- Contrast at least 4.5:1 for text and 3:1 for large numbers and UI parts, in both themes.
- All actions reachable by keyboard, with a visible focus ring (2 px copper, offset 2 px).
- Screen reader: state changes are announced through an ARIA live region ("Your turn", "Start time 1.2
  seconds").
- Color is never the only signal. States also change their text label, and fillers have a legend.
- **Hard-of-hearing users:** Settings → Practice → "Show question text" (off by default). Attempts done with
  it on are marked "with text" and kept out of your number, because it measures reading, not listening.
- Text scales with the Windows text-size setting, and the layout holds at 150%.

## 6. Empty, error, and edge states

| Case | What the user sees |
|---|---|
| No sessions yet | Illustration plus "Take the baseline test to get your number." |
| No phrases due | "Nothing due. Your next review is tomorrow." |
| Mic disconnected mid-drill | Pause, then "We lost your microphone. Plug it back in or pick another." |
| Model missing or corrupt | Blocking card with a Re-download button |
| AI key invalid | Inline in Review: "Your AI key didn't work. Fix it in Settings." The drill continues. |
| Offline | A small "Offline: AI features paused" badge; the core loop works |
| Too quiet | After 2 attempts with low input level: "We can barely hear you. Check the mic level." |

## 7. Motion

Duration 120-200 ms, ease-out. Motion explains a state change; it is never decoration. No bouncing, no
parallax.
