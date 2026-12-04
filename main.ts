// Turn $25 Into More in 7 Days: One Line
// Writes the single entry line to <outputDir>/entry.txt (default /output).
// Deterministic, Node builtins only. Never removes the output directory
// itself (the grader's /output is a mount) — clears its contents only.

import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Day 1: $20 flyers for apartment lobbies + $5 gloves; post same-day moving help at $30/hr on Nextdoor and Craigslist \u2014 five 4-hour jobs by Sunday is $600 cash; no booking by Tuesday, cut to $20/hr and add $40 flat-pack assembly.";

const inputDir = process.argv[2] ?? "/input";
const outputDir = process.argv[3] ?? "/output";
void inputDir;

// Clear the output directory's CONTENTS only; never remove the dir itself.
mkdirSync(outputDir, { recursive: true });
for (const name of readdirSync(outputDir)) {
  rmSync(join(outputDir, name), { recursive: true, force: true });
}

writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");
