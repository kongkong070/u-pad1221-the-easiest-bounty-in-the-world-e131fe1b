// The Easiest Bounty in the World — entry program.
//
// Writes exactly one word to /output/entry.txt: "apricity" — the warmth of
// the sun on a cold winter's day. A single rare word that lands in one
// breath: beautiful in sound, warm in meaning, fresh enough that no one
// reaches for it first, and complete on its own with no context needed.
//
// The gate requires /output/entry.txt to be UTF-8 text of 1 to 280
// characters, not only white space. "apricity" is 8 characters.

import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const WORD = "apricity";

// Guard: the entry must be exactly one word, 1-280 chars, not blank.
function validate(word: string): void {
  if (!/^[^\s]+$/.test(word)) {
    throw new Error("entry must be exactly one word");
  }
  if (word.length < 1 || word.length > 280) {
    throw new Error("entry must be 1-280 characters");
  }
}

// The grader mounts /output as a bind mount, so never remove the output
// directory itself — clear only its children.
function clearOutputChildren(dir: string): void {
  mkdirSync(dir, { recursive: true });
  for (const child of readdirSync(dir)) {
    rmSync(join(dir, child), { recursive: true, force: true });
  }
}

function main(): void {
  validate(WORD);
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  clearOutputChildren(outDir);
  writeFileSync(join(outDir, "entry.txt"), WORD + "\n", "utf8");
}

main();
