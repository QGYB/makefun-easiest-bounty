// make.fun entry: The Easiest Bounty in the World.
// Writes exactly one word (9 characters, gate allows 1 to 280) and a newline
// to /output/entry.txt. The word is fixed: it was picked by the tournament
// recorded in TOURNAMENT.md, so the program has nothing to compute.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const WORD = "moonblind";

// The grader reads /output; OUT_DIR only redirects the file for local testing.
const outDir = process.env.OUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), WORD + "\n", "utf8");
