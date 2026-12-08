# rewire: third-party notices

## How notices are produced

1. **Rust crates:** `cargo about generate about.hbs > src-tauri/resources/THIRD-PARTY-RUST.html`
   (`about.toml` accepts the same license list as `deny.toml`).
2. **npm packages:** `bunx license-checker-rseidelsohn --production --json` → converted to
   `src-tauri/resources/THIRD-PARTY-JS.html`.
3. **Manual entries** (below) → `src-tauri/resources/THIRD-PARTY-OTHER.md`.
4. All three are bundled as app resources and shown in **Settings → About → Third-party notices**.
5. CI (`security.yml`) fails if a dependency has a license that is not on the allow list.

## Manual entries (not covered by the package tools)

| Component | Use | License | Notes |
|---|---|---|---|
| whisper.cpp (`ggml-org/whisper.cpp`) | Speech-to-text engine (compiled in through `whisper-rs`) | MIT | Covered by cargo-about through `whisper-rs-sys`; check that the upstream notice is included |
| OpenAI Whisper model weights (ggml conversions from `ggerganov/whisper.cpp` on Hugging Face) | Downloaded at runtime | MIT | Downloaded, not bundled. Credit "Whisper by OpenAI" in About. |
| Silero VAD | Voice activity detection | MIT | Whether bundled or downloaded depends on the M1 choice |
| Anton | Display font | SIL OFL 1.1 | Bundle `OFL.txt` |
| Archivo | UI and body font | SIL OFL 1.1 | Bundle `OFL.txt` |
| Courier Prime | Labels, timer, and number font | SIL OFL 1.1 | Bundle `OFL.txt` |
| Tauri and its plugins | App framework | MIT or Apache-2.0 | Covered by cargo-about / license-checker |
| Microsoft Edge WebView2 Runtime | UI runtime | Microsoft terms | Installed by the WebView2 bootstrapper; not redistributed by us |
| Windows speech voices | Question audio | Part of Windows | Used through the OS API; not redistributed |
| UI sounds (S1-S4) | Cues | Original work of the founder | No notice needed. If CC0 sounds are used, list each source here. |
| Bundled question bank and starter phrases | Content | Original work | Written for rewire |

## Rules

- Do not add a dependency with a GPL-incompatible or "non-commercial" license.
- Model files and voices that are downloaded at runtime still need credit in About.
- Update this file in the same PR that adds a non-package third-party component.
