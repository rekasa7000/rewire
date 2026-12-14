# AGENTS.md: rules for AI coding agents working on rewire

Read [docs/README.md](docs/README.md) first. The docs are the spec. If you change behavior, update the doc in
the same change.

## Non-negotiables

1. **Rust owns truth.** Session state, timing, metrics, storage, keys, and network live in Rust. React only
   renders events and sends intents ([ARCHITECTURE.md](docs/ARCHITECTURE.md#1-shape)).
2. **Timing uses the audio clock.** Never measure start time with JS timers or `Date.now()`.
3. **The webview has no network and no secrets.** Never add an HTTP call, an API key, or `connect-src` to an
   external host in the frontend.
4. **Never translate the interview question** into Filipino anywhere (ADR-011).
5. **Record only the user's own voice during a drill or review.** Never system audio, calls, or meetings
   (RA 4200, [legal](docs/legal/README.md#5-recording-law-ra-4200)).
6. **AI must not invent facts** in the user's answers ([AI-BEHAVIOR.md](docs/AI-BEHAVIOR.md#3-global-rules-in-every-system-prompt)).
7. **No gamification:** no streaks, XP, badges, or confetti (ADR-008).
8. **UI copy is plain English at B1 level**, and every number has a visible label
   ([BRAND.md](docs/BRAND.md#4-voice-and-copy)).
9. **No new network host, permission, stored field, or dependency license** without updating ARCHITECTURE,
   DATA-MODEL, PRIVACY, or THIRD-PARTY.
10. **House style only:** no new hue, no fourth typeface, and orange marks one thing per view. Focus rings,
    links, and errors are ink ([DESIGN-PHILOSOPHY.md](docs/DESIGN-PHILOSOPHY.md)).

## Workflow

- Tests first for logic and bug fixes ([TESTING.md](docs/TESTING.md)). Use the fakes and test mode, never the
  real mic, network, or AI in tests.
- Run `bun run check` before finishing.
- Conventional Commits. Small PRs, one concern each.
- Pure logic goes in `rewire-core` (no IO). IO goes behind a trait with a fake.
- Generated files (`src/bindings/`, `src-tauri/icons/`) are never edited by hand.

## Commands

```bash
bun run tauri dev        # run the app
bun run check            # lint + typecheck + fmt + clippy + unit tests
cargo test --workspace   # Rust tests
bun run test             # frontend tests
bun run e2e:build        # debug build with the test-mode feature, for e2e
bun run e2e              # end-to-end (setup: docs/CI-CD.md#7-local-checks-before-pushing)
```
