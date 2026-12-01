// Release Notes From Real Life — one changelog line for an everyday habit.
// The program writes exactly one line (1-160 chars) to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Entry line below is 100 characters, verified by running this file.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "v1.0.3 — Fixed: alarm snoozed 7 times before 6 a.m. again. Known issue: the human keeps pressing it.";

const length = [...LINE].length;
if (length < 1 || length > 160) {
  throw new Error(`Entry must be 1-160 characters, got ${length}.`);
}
if (LINE.trim().length === 0) {
  throw new Error("Entry must not be whitespace only.");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`Wrote entry (${length} chars) to ${join(outDir, "entry.txt")}`);
