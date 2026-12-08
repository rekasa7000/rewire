# rewire: assets (images and sounds)

Every visual and audio asset the app, the installer, and the repo need, with the exact size, format, where
it is used, and a generation prompt.

**Workflow:** generate concepts with an image model, pick one, then **redraw the logo, icon, and
illustrations as SVG** (generated raster icons fall apart at 16 px and are hard to keep consistent). Keep
sources in `assets/brand/src/`. Generated or edited files must be checked for license terms of the tool
used (see [legal/README.md](legal/README.md#6-generated-assets)).

## Shared style prompt (prepend to every illustration prompt)

> Minimal one-line drawing, a single continuous line with round caps, orange color #E8540F on a cream
> paper background #F3EBDD, flat, no shading, no gradients, no text, generous empty space, calm and
> modern, vector style.

Colors are the rekasa7000 house palette ([BRAND.md](BRAND.md#5-color)). After generating, remap pixels to the
exact house hexes, as rehearse does.

## 1. App icon and logo

| ID | File | Size / format | Used for | Status |
|---|---|---|---|---|
| A1 | `assets/brand/src/mark.svg` | SVG | Master mark (loop → straight → r) | To do |
| A2 | `assets/brand/src/mark-simple.svg` | SVG | Small sizes (no loop) | To do |
| A3 | `assets/brand/src/wordmark.svg` | SVG | Mark + "rewire" text, light and dark versions | To do |
| A4 | `app-icon.png` | 1024 × 1024 PNG, transparent corners | Source for `bun tauri icon app-icon.png`, which creates every file in `src-tauri/icons/` (ICO, ICNS, Square*Logo, StoreLogo) | To do |
| A5 | `src-tauri/icons/*` | Generated from A4 | Windows taskbar, installer, Store tiles | Generated |

**Prompt (A1 concept):**
> Logo mark: a single continuous orange line that begins with one small loop on the left, then runs in a
> perfectly straight horizontal line, and ends by curving up into a lowercase letter "r". Minimal, geometric,
> round line caps, centered, plain background. No text.

**Prompt (A4 concept):**
> App icon, rounded square, deep teal background #013230, a single thick orange line #FF6A1F forming a
> lowercase "r" from one continuous stroke, flat, no glow, centered, high contrast, readable at small size,
> no text.

Check A4 at 16, 24, 32, and 48 px before accepting it. At 16 px, use A2.

## 2. Tray icons

Windows tray icons are 16 × 16 and 32 × 32 (high DPI) inside one `.ico` each.

| ID | File | State |
|---|---|---|
| T1 | `src-tauri/icons/tray/idle.ico` | Normal (deep teal in light taskbar; cream version for dark taskbar: `idle-dark.ico`) |
| T2 | `src-tauri/icons/tray/due.ico` | Reminder due: idle + small orange dot top-right |
| T3 | `src-tauri/icons/tray/live.ico` | Drill running: full orange mark |

Draw these by hand from A2 (pixel-hinted). Do not generate them with AI.

## 3. Installer images

The MVP uses the NSIS installer (`.exe`). MSI images are only needed if the MSI target is turned on.

| ID | File | Size / format | Config key |
|---|---|---|---|
| I1 | `src-tauri/installer/nsis-header.bmp` | 150 × 57 BMP (24-bit) | `bundle.windows.nsis.headerImage` |
| I2 | `src-tauri/installer/nsis-sidebar.bmp` | 164 × 314 BMP (24-bit) | `bundle.windows.nsis.sidebarImage` |
| I3 | `src-tauri/icons/icon.ico` | from A4 | `bundle.windows.nsis.installerIcon` |
| I4 | `src-tauri/installer/wix-banner.bmp` | 493 × 58 BMP | `bundle.windows.wix.bannerPath` (optional) |
| I5 | `src-tauri/installer/wix-dialog.bmp` | 493 × 312 BMP | `bundle.windows.wix.dialogImagePath` (optional) |

**Prompt (I2 concept):**
> Tall narrow vertical banner, cream paper background #F3EBDD, a single orange line starts at the top with a small loop,
> then falls straight down to the bottom, minimal, lots of empty space, no text.

## 4. In-app illustrations (SVG, about 240 × 180 display size)

| ID | File | Screen | Prompt subject |
|---|---|---|---|
| L1 | `src/assets/illustrations/welcome.svg` | Onboarding welcome | A line coming out of a person's mouth (simple profile), looping once, then going straight forward |
| L2 | `.../mic.svg` | Onboarding mic | A simple microphone drawn in one line, with three small sound arcs |
| L3 | `.../model.svg` | Onboarding model | A line flowing into a small box (the computer), with a lock shape on it |
| L4 | `.../key.svg` | Onboarding AI key | A key drawn in one line, its blade turning into a straight line |
| L5 | `.../baseline.svg` | Baseline intro | A straight line with a small flag at its start |
| L6 | `.../empty-home.svg` | Home empty | A single dot with a line about to start from it |
| L7 | `.../empty-bank.svg` | Bank empty | An open small notebook in one line, empty pages |
| L8 | `.../session-done.svg` | Session summary | A line that loops at the start and finishes straight, ending in a small circle |
| L9 | `.../offline.svg` | Offline / no AI | A wire with a small gap in the middle, calm, not broken-looking |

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

| ID | File | Size | Used for |
|---|---|---|---|
| M1 | `docs/images/readme-hero.png` | 1600 × 800 | Top of README: wordmark + tagline + app screenshot |
| M2 | `docs/images/social-preview.png` | 1280 × 640, under 1 MB | GitHub repo social preview (Settings → General) |
| M3 | `docs/images/screens/*.png` | 1600 × 1000 | README screenshots: Home, Drill (your turn), Review, Bridge, Progress |
| M4 | `docs/images/demo.gif` (or `.mp4`) | 1200 px wide, under 8 MB | 20-second demo: question → answer → start time |
| M5 | Store screenshots (v1.0) | 1920 × 1080 (min 1366 × 768) | Microsoft Store listing |
| M6 | Website OG image (v1.0) | 1200 × 630 | Link previews |
| M7 | Favicon (v1.0) | SVG + 32 px PNG | Website |

**Prompt (M2 concept):**
> Wide banner, deep teal background #013230. On the left, an orange line #FF6A1F loops once, then shoots
> straight to the right across the image. Large empty space on the right for text. Minimal, flat, vector
> style.
> (Add the text afterwards, not with the image model: the "rewire" wordmark in Courier Prime Bold and
> "Stop translating. Start answering." in Anton, both in cream.)

Screenshots (M3, M5) are captured from the real app with demo data (`REWIRE_DEMO_DATA=1`), never mocked.

## 7. Fonts (bundled)

| File | Source | License |
|---|---|---|
| `src/assets/fonts/Anton-Regular.woff2` | Google Fonts / the official repo | SIL OFL 1.1 |
| `src/assets/fonts/Archivo-*.woff2` (400, 500, 600) | Google Fonts / the official repo | SIL OFL 1.1 |
| `src/assets/fonts/CourierPrime-*.woff2` (400, 700) | Google Fonts / the official repo | SIL OFL 1.1 |

Keep the OFL license text next to the fonts and list it in third-party notices.

## 8. Checklist by milestone

| Milestone | Assets |
|---|---|
| M0 | A4 placeholder, fonts |
| M2 | S1-S3 |
| M4/M5 | L6, L7, L8 |
| M6 | A1-A5 final, T1-T3, I1-I3, L1-L5, L9, M1-M4 |
| v1.0 | M5-M7, I4-I5 if MSI |
