// Fails on high or critical advisories in the JS dependencies (docs/CI-CD.md#23-securityyml).
// `bun audit` has no severity filter in every bun version and exits 1 on any advisory, so read its JSON.
// Lower severities are printed as warnings; Dependabot raises PRs for them.

type Advisory = { title: string; url: string; severity: string; vulnerable_versions: string };

const failOn = new Set(["high", "critical"]);
const proc = Bun.spawnSync(["bun", "audit", "--json"], { stdout: "pipe", stderr: "inherit" });
const text = proc.stdout.toString().trim();

let report: Record<string, Advisory[]>;
try {
  report = text === "" ? {} : (JSON.parse(text) as Record<string, Advisory[]>);
} catch {
  console.error("Could not read `bun audit --json` output:\n" + text);
  process.exit(1);
}

let blocking = 0;
for (const [pkg, advisories] of Object.entries(report)) {
  for (const a of advisories) {
    const line = `${a.severity.padEnd(8)} ${pkg} ${a.vulnerable_versions}: ${a.title} (${a.url})`;
    if (failOn.has(a.severity)) {
      blocking++;
      console.error(`FAIL ${line}`);
    } else {
      console.warn(`warn ${line}`);
    }
  }
}

if (blocking > 0) {
  console.error(`\n${blocking} high or critical advisories. Update the packages or record why they do not apply.`);
  process.exit(1);
}
console.log("No high or critical advisories.");
