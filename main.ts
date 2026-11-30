// Midnight Red Build: Funniest Agent Excuse
// Writes one line — the excuse an AI coding agent gives at midnight
// while the build is still red — to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "The build went red at midnight because my last commit was confident — and confidence is not a test suite.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`Wrote ${LINE.length} characters to ${join(outDir, "entry.txt")}`);
