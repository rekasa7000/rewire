# rewire: CI/CD (GitHub Actions)

The workflow files are created in M0. This doc is their spec. If a workflow changes, update this doc.

## 1. Branch and commit flow

- **Trunk-based:** short-lived branches → pull request → `main`. `main` is always releasable.
- **Branch protection on `main`:** require a PR, require the `ci` and `e2e` checks, linear history (squash
  merge), no force push.
- **Conventional Commits** (`feat:`, `fix:`, `docs:`, `chore:`, `refactor:`, `test:`, `ci:`). PR titles are
  checked by `amannn/action-semantic-pull-request`, because the squash commit takes the PR title.
- **Versioning:** SemVer. `0.x` until the public release. One version for the whole app.

## 2. Workflows

| File | Trigger | Runs on | Purpose |
|---|---|---|---|
| `ci.yml` | PR, push to `main` | Windows + Ubuntu | Lint, type check, unit + integration tests, coverage, type-binding check |
| `e2e.yml` | PR, push to `main` | Windows | Build the app with `test-mode`, run WebdriverIO specs |
| `security.yml` | PR, push to `main`, weekly | Ubuntu | `cargo-deny` (advisories, licenses, sources), `bun audit`, CodeQL |
| `release-please.yml` | Push to `main` | Ubuntu | Keeps a release PR with the version bump + CHANGELOG |
| `release.yml` | Tag `v*` (created by release-please) | Windows | Build and sign installers, upload to the GitHub Release |
| `models.yml` | Weekly, manual | Windows | Multilingual model tests + transcription benchmark report |
| `pr-title.yml` | PR opened or edited | Ubuntu | Conventional PR title check |

### 2.1 `ci.yml` jobs

| Job | Steps |
|---|---|
| `frontend` (ubuntu) | `oven-sh/setup-bun` (version from `packageManager` in `package.json`) → `bun install --frozen-lockfile` → `bun run lint` (ESLint) → `bun run typecheck` (`tsc --noEmit`) → `bun run test --coverage` (fails below the vitest thresholds) → upload the report |
| `rust-lint` (ubuntu) | Linux system packages (clippy compiles the Tauri crate) → `dtolnay/rust-toolchain@stable` with rustfmt and clippy → `Swatinem/rust-cache` → `cargo fmt --all --check` → `cargo clippy --workspace --all-targets -- -D warnings` |
| `rust-test` (matrix: windows-latest, ubuntu-22.04) | Linux system packages → toolchain with `llvm-tools-preview` → `Swatinem/rust-cache` → `cargo-llvm-cov` (`taiki-e/install-action`) → (M1: restore the Whisper tiny model cache) → `cargo llvm-cov --workspace --lcov` (Windows-only crates are skipped on Linux with `cfg`) → `bun scripts/ci/check-rust-coverage.ts lcov.info` (per-crate minimums) → upload lcov |
| `bindings` (ubuntu) | `bun run check:bindings`: regenerates the ts-rs types (`cargo test --workspace export_bindings`) and fails if anything in `src/bindings` changed, new files included |

Linux system packages come from the local action `.github/actions/linux-deps`: `libwebkit2gtk-4.1-dev`,
`libayatana-appindicator3-dev` (tray), `librsvg2-dev`, `libxdo-dev`, `libssl-dev`, `libasound2-dev` (audio),
`patchelf`. Jobs that compile the Tauri crate on Ubuntu use it.

Whisper (`whisper-rs`) needs CMake and Clang. Both are preinstalled on GitHub's Windows and Ubuntu runners;
from M1 the workflow prints their versions for debugging.

### 2.2 `e2e.yml`

1. Windows runner, Rust + bun + caches.
2. `cargo install tauri-driver --locked`, cached by `taiki-e/cache-cargo-install-action`.
3. Install the `msedgedriver` that matches the runner's WebView2 version (script:
   `scripts/ci/install-msedgedriver.ps1`; it falls back to the Edge version if WebView2 is not registered).
4. `bun run e2e:build` (`tauri build --debug --no-bundle --features test-mode`).
5. `bun run e2e` (WebdriverIO, `REWIRE_TEST_MODE=1`, temp `REWIRE_DATA_DIR`). After each session the config
   kills the `tauri-driver` process tree, so no app window is left behind.
6. On failure: upload the screenshots from `target/e2e/screenshots` (one per failed test). The WebDriver log
   is in the job log. The app log is added when the app writes one (M1).

### 2.3 `security.yml`

- `cargo deny check` with `deny.toml`. It allows only licenses compatible with the chosen license
  ([legal/README.md](legal/README.md#1-license)): MIT, MIT-0, Apache-2.0 (also with the LLVM exception),
  BSD-2-Clause, BSD-3-Clause, ISC, Zlib, MPL-2.0, Unicode-3.0, Unlicense, CC0-1.0, BSL-1.0, 0BSD. Our own
  crates are skipped (`publish = false`). It fails on unknown licenses, unknown sources, RustSec advisories,
  and yanked crates. Fonts are not crates; their OFL-1.1 is covered in THIRD-PARTY.md.
- `bun scripts/ci/audit.ts`: reads `bun audit --json` and fails on high and critical advisories only (not every
  bun version has a severity flag, and plain `bun audit` fails on any advisory). Lower ones are printed as
  warnings.
- GitHub CodeQL for JavaScript/TypeScript, Actions, and Rust (`build-mode: none`).
- Also turn on: Dependabot alerts, secret scanning with push protection, and private vulnerability reporting
  (repo Settings).

### 2.4 Dependabot (`.github/dependabot.yml`)

Weekly updates for `cargo` (root workspace), `bun` (root), and `github-actions`. Group minor and patch
updates into one PR per ecosystem. Majors come as separate PRs.

## 3. Releases

```
merge PRs to main ──► release-please updates "chore(main): release 0.2.0" PR
                       (bumps package.json + Cargo.toml + CHANGELOG.md)
merge that PR      ──► tag v0.2.0 ──► release.yml
                                        ├─ bun tauri build (NSIS .exe; MSI optional)
                                        ├─ sign (when signing is set up)
                                        ├─ create latest.json for the updater (v0.2+)
                                        └─ upload to a draft GitHub Release ──► founder tests ──► publish
```

- Single version source: `tauri.conf.json` uses `"version": "../package.json"`. release-please bumps
  `package.json` and the workspace `Cargo.toml` (`x-release-please-version` marker).
- Build with `tauri-apps/tauri-action@v0`. The release is created as a **draft** and published by hand after
  the manual QA checklist ([TESTING.md](TESTING.md#7-manual-qa-checklist-before-each-release)).
- Artifacts: `rewire_<version>_x64-setup.exe` (NSIS), its updater signature, and `SHA256SUMS.txt`.

## 4. Code signing (Windows)

| Phase | Plan |
|---|---|
| MVP (personal use) | Unsigned. SmartScreen will warn once; that is acceptable for the founder. |
| Public (v1.0) | Option A: **SignPath Foundation** (free code signing for qualifying open-source projects). Option B: **Microsoft's Azure Trusted Signing service** (low monthly cost, needs identity validation). Option C: ship through the **Microsoft Store**, which signs Store packages. Under GPL, option A (SignPath) is the first choice. |

Secrets for signing are stored as GitHub **environment** secrets (environment `release`, which requires manual
approval), never as plain repo secrets.

## 5. Secrets

| Secret | Used by | When |
|---|---|---|
| `TAURI_SIGNING_PRIVATE_KEY`, `TAURI_SIGNING_PRIVATE_KEY_PASSWORD` | `release.yml` (updater signatures) | v0.2 |
| Code signing credentials | `release.yml` | v1.0 |
| `RELEASE_PLEASE_TOKEN` (fine-grained PAT, optional) | release-please, so tags trigger `release.yml` | M6 |

No AI keys in CI, ever. AI tests use `MockLlm`.

## 6. Auto-update (v0.2)

`tauri-plugin-updater` checks `https://github.com/rekasa7000/rewire/releases/latest/download/latest.json` on
start (at most once a day, can be turned off). Updates are verified with the updater public key embedded in the
app. Generate the key pair with `bun tauri signer generate`, store the private key in a password manager **and**
the GitHub secret, and never commit it.

## 7. Local checks before pushing

`bun run check` runs the same fast checks as CI: lint, type check, `cargo fmt --check`, `cargo clippy`, unit
tests. It is optionally wired as a `lefthook` pre-push hook.

The bun version is pinned in `package.json` (`packageManager`), and CI installs that version. When you
upgrade bun locally, update the field in the same PR.

| Script | Runs |
|---|---|
| `bun run lint` | ESLint (`eslint.config.js`) |
| `bun run typecheck` | `tsc --noEmit` for the app, the Vite config, and `tests/e2e` |
| `bun run test` | Vitest once (`bun run test:watch` to keep it running, `--coverage` for a report in `coverage/frontend`) |
| `bun run check:rust` | `cargo fmt --all --check`, `cargo clippy --workspace --all-targets -D warnings`, `cargo test --workspace` |
| `bun run check` | All of the above |
| `bun run bindings` | Regenerate the ts-rs types in `src/bindings` (any `cargo test` also does this) |
| `bun run check:bindings` | Fail if `src/bindings` is out of date; run it on a clean tree, as CI does |
| `bun run e2e:build` | `tauri build --debug --no-bundle --features test-mode` |
| `bun run e2e` | WebdriverIO against `target/debug/rewire.exe` |

End-to-end tests locally (Windows), once per machine and again after a WebView2 update:

1. `cargo install tauri-driver --locked`
2. `pwsh scripts/ci/install-msedgedriver.ps1`: puts the driver that matches the installed WebView2 in
   `target/e2e/`. Override with `MSEDGEDRIVER_PATH`; override `tauri-driver` with `TAURI_DRIVER_PATH`.
3. `bun run e2e:build`, then `bun run e2e`.
