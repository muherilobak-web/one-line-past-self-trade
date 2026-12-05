// One Line to Your Past Self Before That Trade
// Writes exactly one line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// Deterministic: no clock, no network, no randomness.

import { mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const LINE =
  "Don't click sell \u2014 you're about to panic-dump your Bitcoin at $16,000 the week FTX died, and in two years that same coin hits $100,000, so step away from the button and go to sleep.";

// The gate requires 1 to 280 characters of UTF-8 text, not only whitespace.
const length = [...LINE].length;
if (length < 1 || length > 280 || LINE.trim() === "" || LINE.includes("\n")) {
  throw new Error(`Entry line is invalid: ${length} characters`);
}

// Resolve the output directory: a trimmed, non-empty MAKEFUN_OUTPUT_DIR wins,
// otherwise /output. Relative values resolve against the working directory.
const rawDir = (process.env.MAKEFUN_OUTPUT_DIR ?? "").trim();
const outDir = rawDir === "" ? "/output" : resolve(rawDir);
mkdirSync(outDir, { recursive: true });
const dest = join(outDir, "entry.txt");
writeFileSync(dest, LINE, "utf8");
console.log(`Wrote ${length} characters to ${dest}`);
