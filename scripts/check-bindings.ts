// Fails when src/bindings is out of date with the Rust types (docs/CI-CD.md#21-ciyml-jobs).
// Regenerates the ts-rs bindings, then checks git for any change in src/bindings, including new files that
// `git diff` alone would miss. Run it on a clean tree: `bun run check:bindings`.

function run(cmd: string[]): { ok: boolean; out: string } {
  const proc = Bun.spawnSync(cmd, { stdout: "pipe", stderr: "inherit" });
  return { ok: proc.exitCode === 0, out: proc.stdout.toString() };
}

const gen = run(["cargo", "test", "--workspace", "--quiet", "export_bindings"]);
if (!gen.ok) {
  console.error("Generating bindings failed (cargo test export_bindings).");
  process.exit(1);
}

const status = run(["git", "status", "--porcelain", "--untracked-files=all", "--", "src/bindings"]);
if (!status.ok) {
  console.error("git status failed.");
  process.exit(1);
}

if (status.out.trim() !== "") {
  console.error("src/bindings is out of date. Run `bun run bindings` and commit the result:\n");
  console.error(status.out);
  console.error(run(["git", "--no-pager", "diff", "--", "src/bindings"]).out);
  process.exit(1);
}

console.log("src/bindings is up to date.");
