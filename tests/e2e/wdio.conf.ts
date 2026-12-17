// WebdriverIO config for end-to-end tests against the real app (docs/TESTING.md, docs/CI-CD.md#22-e2eyml).
// Build first: `bun run e2e:build`. Get the driver: `scripts/ci/install-msedgedriver.ps1`.
import { type ChildProcess, spawn, spawnSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, rmSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { browser } from "@wdio/globals";

const root = path.resolve(import.meta.dirname, "../..");
const exe = process.platform === "win32" ? ".exe" : "";
const application = path.join(root, "target", "debug", `rewire${exe}`);
const tauriDriver =
  process.env.TAURI_DRIVER_PATH ?? path.join(os.homedir(), ".cargo", "bin", `tauri-driver${exe}`);
const nativeDriver =
  process.env.MSEDGEDRIVER_PATH ?? path.join(root, "target", "e2e", `msedgedriver${exe}`);

let driver: ChildProcess | undefined;
let dataDir: string | undefined;

function requireFile(file: string, hint: string) {
  if (!existsSync(file)) throw new Error(`Missing ${file}. ${hint}`);
}

export const config: WebdriverIO.Config = {
  runner: "local",
  hostname: "127.0.0.1",
  port: 4444,
  specs: ["./specs/**/*.e2e.ts"],
  maxInstances: 1,
  capabilities: [
    {
      // tauri-driver reads this and starts the app; there is no browser
      "tauri:options": { application },
    } as WebdriverIO.Capabilities,
  ],
  logLevel: "warn",
  framework: "mocha",
  reporters: ["spec"],
  mochaOpts: { ui: "bdd", timeout: 60_000 },

  onPrepare() {
    requireFile(application, "Run `bun run e2e:build` first.");
    requireFile(tauriDriver, "Run `cargo install tauri-driver --locked`.");
    if (process.platform === "win32") {
      requireFile(nativeDriver, "Run `pwsh scripts/ci/install-msedgedriver.ps1`.");
    }
  },

  // One app per session, in test mode, with its own temp data folder (docs/TESTING.md#2-test-mode)
  beforeSession() {
    dataDir = mkdtempSync(path.join(os.tmpdir(), "rewire-e2e-"));
    const args = process.platform === "win32" ? ["--native-driver", nativeDriver] : [];
    driver = spawn(tauriDriver, args, {
      stdio: ["ignore", "inherit", "inherit"],
      env: { ...process.env, REWIRE_TEST_MODE: "1", REWIRE_DATA_DIR: dataDir },
    });
  },

  // Keep a screenshot of every failed test for the CI artifact (docs/CI-CD.md#22-e2eyml).
  async afterTest(test, _context, { passed }) {
    if (passed) return;
    const dir = path.join(root, "target", "e2e", "screenshots");
    mkdirSync(dir, { recursive: true });
    const name = `${test.parent} ${test.title}`.replace(/[^a-z0-9]+/gi, "-").toLowerCase();
    await browser.saveScreenshot(path.join(dir, `${name}.png`));
  },

  afterSession() {
    // On Windows, killing tauri-driver leaves msedgedriver and the app running (seen after failed tests).
    // Kill only the process tree this run started, never other rewire windows.
    if (process.platform === "win32" && driver?.pid) {
      spawnSync("taskkill", ["/PID", String(driver.pid), "/T", "/F"], { stdio: "ignore" });
    } else {
      driver?.kill();
    }
    if (dataDir) rmSync(dataDir, { recursive: true, force: true });
  },
};
