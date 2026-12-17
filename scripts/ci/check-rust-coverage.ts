// Per-crate line coverage minimums for Rust (docs/TESTING.md#5-coverage). Reads an lcov file from
// `cargo llvm-cov --lcov` and fails if a crate with code is below its minimum.
// Usage: bun scripts/ci/check-rust-coverage.ts lcov.info

const minimums: Record<string, number> = {
  "rewire-core": 90,
  "rewire-store": 80,
  "rewire-ai": 80,
  "rewire-audio": 70,
  "rewire-stt": 70,
};

// Device code is measured by manual QA, not unit tests (docs/TESTING.md#5-coverage). Add paths here when it
// exists, for example "crates/rewire-audio/src/device/".
const excluded: string[] = [];

const file = process.argv[2];
if (!file) {
  console.error("Usage: bun scripts/ci/check-rust-coverage.ts <lcov file>");
  process.exit(2);
}

const totals = new Map<string, { found: number; hit: number }>();
let crate: string | null = null;
let skip = false;

for (const raw of (await Bun.file(file).text()).split(/\r?\n/)) {
  if (raw.startsWith("SF:")) {
    const source = raw.slice(3).replaceAll("\\", "/");
    crate = /\/crates\/(rewire-[a-z]+)\//.exec(source)?.[1] ?? null;
    skip = excluded.some((prefix) => source.includes(`/${prefix}`));
  } else if (crate && !skip && raw.startsWith("LF:")) {
    const t = totals.get(crate) ?? { found: 0, hit: 0 };
    t.found += Number(raw.slice(3));
    totals.set(crate, t);
  } else if (crate && !skip && raw.startsWith("LH:")) {
    const t = totals.get(crate) ?? { found: 0, hit: 0 };
    t.hit += Number(raw.slice(3));
    totals.set(crate, t);
  }
}

let failed = false;
for (const [name, min] of Object.entries(minimums)) {
  const t = totals.get(name);
  if (!t || t.found === 0) {
    console.log(`${name.padEnd(14)} no code yet (minimum ${min}%)`);
    continue;
  }
  const pct = (100 * t.hit) / t.found;
  const ok = pct >= min;
  failed ||= !ok;
  console.log(
    `${name.padEnd(14)} ${pct.toFixed(1).padStart(5)}% of ${t.found} lines (minimum ${min}%) ${ok ? "ok" : "BELOW MINIMUM"}`,
  );
}

if (failed) process.exit(1);
