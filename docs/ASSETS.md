# rewire: assets (images and sounds)

Every visual and audio asset the app, the installer, and the repo need, with the exact size, format, folder,
and a full generation prompt. Colors are the rekasa7000 house palette ([BRAND.md](BRAND.md#5-color)).

## 0. Workflow

1. **Generate a concept** with an image model (for example ChatGPT) using the full prompt below. Paste each
   prompt on its own; every prompt carries the whole style, so the set stays consistent.
2. **Save the raw output** in `assets/brand/concepts/` (see [Naming](#naming)), and add a row to
   [`assets/brand/src/PROVENANCE.md`](../assets/brand/src/PROVENANCE.md): tool, date, prompt ID (see
   [legal/README.md](legal/README.md#6-generated-assets)).
3. **Remap colors** to the exact house hexes (image models do not hit hex values exactly): orange `#E8540F`
   or `#FF6A1F`, cream `#F3EBDD`, deep teal `#013230`.
4. **Redraw the logo, icon, and illustrations as SVG** in their final folder. Generated rasters fall apart at
   16 px and are hard to keep consistent; a one-line drawing is a few SVG paths.
5. **Add all text yourself** (wordmark in Courier Prime Bold, headlines in Anton). Never let the image model
   draw text.
6. **Delete the concept** once its final file exists. Concepts are not tracked in git; the PROVENANCE row is
   the lasting record.

**Sizes:** ChatGPT makes only 1024 × 1024, 1536 × 1024, and 1024 × 1536. Each prompt names which one to ask
for; crop and resize to the final size afterwards.

## Naming

All file names are lowercase kebab-case.

- **Final files** are named by where they are used, grouped by a leading word: `onboarding-*` for onboarding
  steps, `empty-*` for empty states, `lockup-light` / `lockup-dark` for theme variants. The name says the
  screen, not the drawing (`onboarding-ai-key.svg`, not `key.svg`).
- **Concepts** are `<id>-<final-name>-v<n>.png`: the lowercase asset ID, the final file's name, and a version
  number for each new attempt. Example: `l4-onboarding-ai-key-v1.png` is the first concept for
  `onboarding-ai-key.svg`. Sorting the folder groups concepts by asset.

## Folders

| Folder | Holds |
|---|---|
| `assets/brand/concepts/` | Raw generated PNGs while you work on them (ignored by git, never shipped, deleted once the final exists) |
| `assets/brand/src/` | Master SVGs (A1-A4) and `PROVENANCE.md` |
| `app-icon.png` (repo root) | A4, the source for `bun tauri icon` |
| `src-tauri/icons/` | **Generated** by `bun tauri icon`. Never edit or add files by hand. |
| `src-tauri/tray/` | Tray icons (T1-T3) |
| `src-tauri/installer/` | Installer BMPs (I1, I2, I4, I5) |
| `src/assets/illustrations/` | In-app SVG drawings (L1-L9) |
| `src/assets/fonts/` | Bundled fonts and `OFL.txt` |
| `assets/sounds/` | UI sounds (S1-S4) |
| `docs/images/` | README and GitHub images (M1-M4); screenshots in `docs/images/screens/` |

## 1. App icon and logo

The trademark check for "rewire" is still open ([legal/README.md](legal/README.md#2-trademark-check-for-rewire)).
Until it passes, make **placeholders only**; the final mark is M6 work.

| ID | File | Size / format | Used for | Status |
|---|---|---|---|---|
| A1 | `assets/brand/src/mark.svg` | SVG | Master mark (loop → straight → r) | Placeholder drawn |
| A2 | `assets/brand/src/mark-small.svg` | SVG | Small sizes (no loop), tray icons, favicon | Placeholder drawn |
| A3 | `assets/brand/src/lockup-light.svg`, `lockup-dark.svg` | SVG | Mark tile + "rewire" in Courier Prime Bold | Placeholder drawn. The text is live; convert it to outlines once Courier Prime is bundled |
| A4 | `assets/brand/src/app-icon.svg` → `app-icon.png` | SVG master; 1024 × 1024 PNG, transparent corners | Source for `bun tauri icon app-icon.png`, which creates every file in `src-tauri/icons/` (ICO, ICNS, Square*Logo, StoreLogo) | Placeholder drawn and exported |
| A5 | `src-tauri/icons/*` | Generated from A4 | Windows taskbar, installer, Store tiles | Generated from the A4 placeholder |

**A1: master mark** (ask for 1024 × 1024)
```text
A minimal logo mark drawn as ONE single continuous line with round caps and a uniform, fairly thick stroke. The line starts on the left with one small, neat loop, then runs in a perfectly straight horizontal line to the right, and at the end curves upward to form a lowercase letter "r". Solid orange #FF6A1F line on a plain transparent background. Flat vector style, geometric, centered, balanced, with generous empty space around it. No other shapes, no text, no gradients, no shadows, no glow, no 3D, no texture.
```

**A2: simplified mark** (ask for 1024 × 1024)
```text
A minimal logo mark for very small sizes: ONE thick continuous line with round caps that runs straight up and then curves to the right at the top, forming a bold, simple lowercase letter "r". No loop. Solid orange #FF6A1F on a plain transparent background. Flat vector, geometric, very bold so it still reads at 16 pixels. Centered, no text, no gradients, no shadows, no glow, no 3D.
```

**A3: lockup tile, without the wordmark** (ask for 1536 × 1024; add "rewire" yourself to the right of the tile)
```text
A square tile with slightly rounded corners, filled solid deep teal #013230, placed on the left third of a plain cream #F3EBDD background. Inside the tile, centered: one thick continuous orange #FF6A1F line with round caps that starts with a small loop, runs straight, and ends by curving up into a lowercase "r". Leave the right two thirds of the image completely empty for a wordmark to be added later. Flat vector, no text, no gradients, no shadows, no glow, no 3D.
```
Dark version: the same prompt with the background deep teal `#013230` and the tile `#06403D`.

**A4: app icon** (ask for 1024 × 1024)
```text
An app icon: a rounded square filling most of the canvas, solid deep teal #013230, with transparent corners outside the rounded square. In the center, one thick continuous orange #FF6A1F line with round caps forms a bold lowercase letter "r" in a single stroke. Flat, high contrast, simple enough to read at 16 pixels. No glow, no gradient, no shadow, no 3D, no texture, no text, no border.
```

Check A4 at 16, 24, 32, and 48 px before accepting it. At 16 px, use A2.

## 2. Tray icons

| ID | File | State |
|---|---|---|
| T1 | `src-tauri/tray/idle.ico` | Normal: deep teal for a light taskbar; cream version for a dark taskbar: `idle-dark.ico` |
| T2 | `src-tauri/tray/due.ico` | Reminder due: idle + small orange dot top-right |
| T3 | `src-tauri/tray/live.ico` | Drill running: full orange mark |

Each `.ico` holds 16, 20, 24, and 32 px (Windows scaling at 100%, 125%, 150%, and 200%). They live outside
`src-tauri/icons/` because that folder is generated and overwritten.

Generate T1 first, then make the other states by asking the model to edit that same image, so all of them
share one shape. Resize each to 16, 20, 24, and 32 px and pack them into one `.ico`.

**T1: idle, light taskbar** (ask for 1024 × 1024)
```text
A tiny system tray icon: a bold, simple lowercase letter "r" drawn as ONE thick continuous line with round caps, solid deep teal #013230, on a plain transparent background. The shape fills most of the canvas, with very thick strokes and no fine detail, so it stays clear when shrunk to 16 pixels. Flat, geometric, centered. No other shapes, no text, no gradients, no shadows, no glow, no 3D, no outline.
```

**T1 dark: idle, dark taskbar** (edit the T1 image)
```text
Edit this exact image: keep the shape, size, and position identical, and change only the line color to solid cream #F3EBDD. Keep the background transparent.
```

**T2: reminder due** (edit the T1 image)
```text
Edit this exact image: keep the "r" shape, size, position, and deep teal #013230 color identical. Add one small solid orange #FF6A1F filled circle in the top-right corner, about one quarter of the canvas width, not touching the "r". Keep the background transparent. No other changes.
```

**T3: drill running** (edit the T1 image)
```text
Edit this exact image: keep the shape, size, and position identical, and change only the line color to solid orange #FF6A1F. Keep the background transparent. No other changes.
```

## 3. Installer images

The MVP uses the NSIS installer (`.exe`). MSI images are only needed if the MSI target is turned on.

| ID | File | Size / format | Config key | Status |
|---|---|---|---|---|
| I1 | `src-tauri/installer/nsis-header.bmp` | 150 × 57 BMP (24-bit) | `bundle.windows.nsis.headerImage` | Done, wired in `tauri.conf.json` |
| I2 | `src-tauri/installer/nsis-sidebar.bmp` | 164 × 314 BMP (24-bit) | `bundle.windows.nsis.sidebarImage` | Done, wired in `tauri.conf.json` |
| I3 | `src-tauri/icons/icon.ico` | from A4 | `bundle.windows.nsis.installerIcon` | Done, wired in `tauri.conf.json` |
| I4 | `src-tauri/installer/wix-banner.bmp` | 493 × 58 BMP | `bundle.windows.wix.bannerPath` (optional) | Not needed yet |
| I5 | `src-tauri/installer/wix-dialog.bmp` | 493 × 312 BMP | `bundle.windows.wix.dialogImagePath` (optional) | Not needed yet |

**I1: NSIS header** (ask for 1536 × 1024; crop to a thin band, resize to 150 × 57, save as 24-bit BMP)
```text
A very wide, thin horizontal banner on a plain cream #F3EBDD background. All content sits in a narrow horizontal strip across the middle of the image. On the left of that strip, a small orange #E8540F line with round caps makes one small loop and then runs straight to the right, fading out of the strip's center. Everything else is empty. Flat vector, minimal, no text, no gradients, no shadows.
```

**I2: NSIS sidebar** (ask for 1024 × 1536; resize to 164 × 314, save as 24-bit BMP)
```text
A tall, narrow vertical banner on a plain cream #F3EBDD background. A single continuous orange #E8540F line with round caps starts near the top center, makes one small loop, and then falls perfectly straight down to the bottom edge. Lots of empty space on both sides. Flat vector, calm, minimal, no text, no gradients, no shadows, no texture.
```

## 4. In-app illustrations (SVG, about 240 × 180 display size)

Ask for 1536 × 1024 and crop to 4:3. Redraw the chosen concept as SVG using the color tokens, so it follows
the light and dark themes.

All nine are drawn (`src/assets/illustrations/`). Each SVG strokes with `currentColor` and sets
`color="#E8540F"` on the root, so it shows in light-theme orange as an `<img>`, and follows the CSS `color`
(for example `#FF6A1F` in dark theme) when inlined.

| ID | File | Screen | Subject |
|---|---|---|---|
| L1 | `onboarding-welcome.svg` | Onboarding welcome | A line leaving a person's mouth, looping once, then going straight |
| L2 | `onboarding-mic.svg` | Onboarding mic | A microphone with three small sound arcs |
| L3 | `onboarding-model.svg` | Onboarding model | A line flowing into a small box with a lock |
| L4 | `onboarding-ai-key.svg` | Onboarding AI key | A key whose blade turns into a straight line |
| L5 | `baseline-intro.svg` | Baseline intro | A straight line with a small flag at its start |
| L6 | `empty-home.svg` | Home empty | A dot with a line about to start from it |
| L7 | `empty-bank.svg` | Bank empty | An open notebook with empty pages |
| L8 | `session-done.svg` | Session summary | A line that loops, finishes straight, ends in a small circle |
| L9 | `offline.svg` | Offline / no AI | A wire with a small, calm gap |

**L1: welcome**
```text
Minimal one-line drawing: a simple side profile of a person's head (no detailed facial features), with a line leaving the mouth that makes one small loop and then goes perfectly straight forward to the right. Drawn as ONE single continuous line with round caps and uniform stroke, solid orange #E8540F, on a plain cream #F3EBDD background. Flat vector, lots of empty space, calm and modern. No other colors, no gradients, no shading, no shadows, no texture, no text.
```

**L2: mic**
```text
Minimal one-line drawing: a simple microphone with three small sound arcs beside it. Drawn as ONE single continuous line with round caps and uniform stroke, solid orange #E8540F, on a plain cream #F3EBDD background. Flat vector, lots of empty space, calm and modern. No other colors, no gradients, no shading, no shadows, no texture, no text.
```

**L3: model**
```text
Minimal one-line drawing: a line flowing in from the left into a small simple box shape (a computer), with a small padlock shape drawn on the box. Drawn as ONE single continuous line with round caps and uniform stroke, solid orange #E8540F, on a plain cream #F3EBDD background. Flat vector, lots of empty space, calm and modern. No other colors, no gradients, no shading, no shadows, no texture, no text.
```

**L4: key**
```text
Minimal one-line drawing: a simple key whose blade turns into a long straight line running to the right. Drawn as ONE single continuous line with round caps and uniform stroke, solid orange #E8540F, on a plain cream #F3EBDD background. Flat vector, lots of empty space, calm and modern. No other colors, no gradients, no shading, no shadows, no texture, no text.
```

**L5: baseline**
```text
Minimal one-line drawing: a long straight horizontal line with a small flag standing at its starting point on the left. Drawn as ONE single continuous line with round caps and uniform stroke, solid orange #E8540F, on a plain cream #F3EBDD background. Flat vector, lots of empty space, calm and modern. No other colors, no gradients, no shading, no shadows, no texture, no text.
```

**L6: empty home**
```text
Minimal one-line drawing: a single small filled dot on the left, with a short line just beginning to leave it toward the right, as if about to start. Almost entirely empty space. Solid orange #E8540F line with round caps and uniform stroke, on a plain cream #F3EBDD background. Flat vector, calm and modern. No other colors, no gradients, no shading, no shadows, no texture, no text.
```

**L7: empty bank**
```text
Minimal one-line drawing: a small open notebook with blank, empty pages. Drawn as ONE single continuous line with round caps and uniform stroke, solid orange #E8540F, on a plain cream #F3EBDD background. Flat vector, lots of empty space, calm and modern. No other colors, no gradients, no shading, no shadows, no texture, no text, no writing on the pages.
```

**L8: session done**
```text
Minimal one-line drawing: a line that starts on the left with one small loop, then runs perfectly straight to the right and ends in a small open circle. Drawn as ONE single continuous line with round caps and uniform stroke, solid orange #E8540F, on a plain cream #F3EBDD background. Flat vector, lots of empty space, calm and modern. No other colors, no gradients, no shading, no shadows, no texture, no text.
```

**L9: offline**
```text
Minimal one-line drawing: a straight horizontal wire with a small, clean gap in the middle, calm and not broken-looking, no sparks. Drawn with round caps and uniform stroke, solid orange #E8540F, on a plain cream #F3EBDD background. Flat vector, lots of empty space. No other colors, no gradients, no shading, no shadows, no texture, no text.
```

## 5. Sounds

| ID | File | Spec | Source plan |
|---|---|---|---|
| S1 | `assets/sounds/your-turn.wav` | 48 kHz mono, about 120 ms, -16 LUFS, two soft rising notes | Synthesize (for example in a DAW or with a small Rust/JS synth script), so we own it |
| S2 | `assets/sounds/saved.wav` | about 80 ms soft low tick | Synthesize |
| S3 | `assets/sounds/session-done.wav` | about 600 ms, three rising notes | Synthesize |
| S4 | `assets/sounds/reminder.wav` | S1 at -6 dB | Derived |

If CC0 sounds are used instead, record the source URL and license in
[legal/THIRD-PARTY.md](legal/THIRD-PARTY.md).

## 6. Repo, store, and marketing

| ID | File | Size | Used for | Status |
|---|---|---|---|---|
| M1 | `docs/images/readme-hero.png` | 1600 × 800 | Top of README: wordmark + tagline + app screenshot | Background done; add text and a screenshot |
| M2 | `docs/images/social-preview.png` | 1280 × 640, under 1 MB | GitHub repo social preview (Settings → General) | Background done; add text |
| M3 | `docs/images/screens/*.png` | 1600 × 1000 | README screenshots: Home, Drill (your turn), Review, Bridge, Progress | After the UI exists |
| M4 | `docs/images/demo.gif` (or `.mp4`) | 1200 px wide, under 8 MB | 20-second demo: question → answer → start time | After the UI exists |
| M5 | Store screenshots (v1.0) | 1920 × 1080 (min 1366 × 768) | Microsoft Store listing | v1.0 |
| M6 | Website OG image (v1.0) | 1200 × 630 | Link previews | v1.0 |
| M7 | Favicon (v1.0) | SVG + 32 px PNG | Website. Made from A2 | v1.0 |

Screenshots and the demo (M3, M4, M5) are captured from the real app with demo data (`REWIRE_DEMO_DATA=1`),
never mocked or generated.

**M1: README hero** (ask for 1536 × 1024; crop to 2:1, resize to 1600 × 800; add the wordmark, tagline, and a
real screenshot afterwards)
```text
A wide banner on a plain solid deep teal #013230 background. Across the bottom third, a single continuous orange #FF6A1F line with round caps starts at the left edge, makes one small loop, then runs perfectly straight to the right edge. The upper two thirds are completely empty, reserved for text and an app screenshot added later. Flat vector, minimal, no text, no gradients, no shadows, no glow, no texture.
```

**M2: social preview** (ask for 1536 × 1024; crop to 2:1, resize to 1280 × 640. Afterwards add "rewire" in
Courier Prime Bold and "Stop translating. Start answering." in Anton, both in cream `#F3EBDD`)
```text
A wide banner on a plain solid deep teal #013230 background. On the left, a single continuous orange #FF6A1F line with round caps makes one small loop, then shoots perfectly straight to the right across the image. Leave a large empty area on the right half for text added later. Flat vector, minimal, calm. No text, no gradients, no shadows, no glow, no texture.
```

**M6: OG image** (v1.0): the M2 prompt, resized to 1200 × 630.

## 7. Fonts (bundled)

| File | Source | License |
|---|---|---|
| `src/assets/fonts/Anton-400-<subset>.woff2` | Google Fonts, via Fontsource 5.3.1 (`@fontsource/anton`) | SIL OFL 1.1 |
| `src/assets/fonts/Archivo-<weight>-<subset>.woff2` (400, 500, 600) | Google Fonts, via Fontsource 5.3.1 (`@fontsource/archivo`) | SIL OFL 1.1 |
| `src/assets/fonts/CourierPrime-<weight>-<subset>.woff2` (400, 700) | Google Fonts, via Fontsource 5.3.1 (`@fontsource/courier-prime`) | SIL OFL 1.1 |

`<subset>` is `latin` or `latin-ext` (Filipino and English need nothing else). The files are copied from the
npm packages, not installed as dependencies. `src/styles/fonts.css` holds the `@font-face` rules, with the
Fontsource unicode ranges. `src/assets/fonts/OFL.txt` has the license text with all three copyright lines;
it is also listed in third-party notices.

## 8. Checklist by milestone

| Milestone | Assets |
|---|---|
| M0 | A4 placeholder, fonts |
| M2 | S1-S3 |
| M4/M5 | L6, L7, L8 |
| M6 | A1-A5 final, T1-T3, I1-I3, L1-L5, L9, M1-M4 |
| v1.0 | M5-M7, I4-I5 if MSI |
