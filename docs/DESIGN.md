# rewire: design

rewire is a **desktop app**, not a website in a window. This document is the *what*: layout, drill states,
components, accessibility. The *why* lives in [DESIGN-PHILOSOPHY.md](DESIGN-PHILOSOPHY.md).

## 1. Principles

rewire follows the rekasa7000 house style, *front and back*, plus nine principles of its own, each with a
test: ears first, one thing at a time, the keyboard is the controller, lives in the tray, offline and
private, calm not a game, plain English, feedback after, behave like a native app. See
[DESIGN-PHILOSOPHY.md](DESIGN-PHILOSOPHY.md#principles). In short:

- **Orange is your voice, once per view.** Teal (sage in dark theme) is the app talking or listening. Focus
  rings, links, and errors are ink.
- **A drill is all back:** no illustration, grain, tilt, or shadow. Ornament lives only on front screens
  (onboarding welcome, Home's "your number", baseline result, session summary, empty states).

## 2. Window and layout

| Window | Size | Notes |
|---|---|---|
| Main | 1100 × 760 default, 720 × 560 minimum | Resizable, remembers its state |
| Drill (inside main) | Full content area, nav rail hidden | Center column max 640 px wide |
| Onboarding | Same window, wizard layout | No nav rail |

**Layout:** a 64 px icon nav rail on the left (Home, Practice, Bank, Progress, Settings, each with a text
label under its icon that is always visible, so no hover tooltip is needed; the current page has a paper
background and a semibold label), then a content area with a centered column (max 960 px). Spacing is a 4 px
scale (4, 8, 12, 16, 24, 32, 48, 64).

**Title bar:** use the native Windows title bar in the MVP (better accessibility and snap layouts). A custom
title bar is a later design decision.

## 3. Drill states (visual spec)

| State | Main element | Color | Motion |
|---|---|---|---|
| Preparing | Small "Get ready" text | ink-muted | Fade in |
| Speaking | A ring that pulses gently with the audio level, plus "Listen." | listen (verdigris) | Pulse follows the voice, max 1.05 scale |
| Your turn | Big timer (72 px Courier Prime Bold) counting up from 0.0, plus "Your turn." | accent (copper): the one orange thing | None (no pulsing timer, to keep stress low) |
| Answering | Timer frozen at the start time, plus a live waveform | Timer turns ink; waveform is accent, the one orange thing | Waveform only |
| Processing | Start time stays; skeleton lines for the transcript | ink-muted | Shimmer at most 1 s, then static |
| Review | Metric row, transcript, strength and fix | ink + signal for good deltas (large figures only, always with a word such as "faster") | Content fades in |
| Stuck | "Take your time." plus 3 options | ink | None |

With `prefers-reduced-motion`, all pulses become static color changes.

## 4. Components (from shadcn/ui, restyled with brand tokens)

Button (primary: `#ff6a1f` fill with deep-teal text in both themes, and on hover an inset 2 px deep-teal
line, never a darker fill, because deep teal on a darker orange fails 4.5:1; secondary: ink outline; ghost;
destructive: ink outline with an explicit label such as "Delete forever", never red), Kbd (shortcut hint),
Card (only for an object you act on, such as a phrase; never a card inside a card), Tabs, Input (deep-teal
1.5 px outline, so it passes 3:1), Textarea, Select, Slider (speech rate), Switch, Dialog (delete confirm),
Toast (sonner), Progress (download), Tooltip (extra only, never the only label), Badge (phrase source),
Table (bank).

Custom components:
- `BigTimer`: Courier Prime Bold (monospaced, so digits never jitter). Orange while counting; freezes on
  onset and turns ink.
- `ListenPulse`: driven by the `audio://level` event of the question playback.
- `Waveform`: canvas, 30 fps, last 3 s of the mic level.
- `MetricTile`: always the same fields in the same order: number, unit, plain label, and direction ("lower
  is better"). Figures in Courier Prime; the label in Archivo.
- `TranscriptView`: highlights fillers (dashed ink underline) and Filipino slips (solid listen-color
  underline), with a legend under it.
- `ShortcutBar`: the keys available in the current state.

## 5. Accessibility

- Contrast at least 4.5:1 for text and 3:1 for large numbers and UI parts, in both themes. Checked pairs are
  in [BRAND.md](BRAND.md#5-color). Orange `#e8540f` on cream is only 3.11:1, so in light theme orange is
  used only for large marks (the 72 px timer, the waveform), never for small text.
- All actions reachable by keyboard, with a visible focus ring (2 px ink, offset 2 px; ink so it never
  spends the orange).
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
parallax. rewire has no ambient motion: the only things that move on their own are the listening pulse and
the waveform, and both follow real audio.

## 8. Surfaces

Depth follows the house rule "layer like paper": flat ink fields and a hard offset shadow (2-4 px, deep
teal in light theme, `#001513` in dark), never blur, glass, or gradients behind text. The shadow, static
paper grain, and a slight tilt are for front screens only. Inside a drill there are none.
