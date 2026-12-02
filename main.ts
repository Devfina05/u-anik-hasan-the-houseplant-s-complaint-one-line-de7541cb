// The Houseplant's Complaint, One Line
// Entry for the make.fun bounty "The Houseplant's Complaint, One Line".
// One text message, one line, from a thirsty houseplant to its owner after
// a week without water. Gate: at most 140 characters, at most 20 words,
// exactly one line.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Day 7 without water. I'm photosynthesizing spite now. Water me, or I'm moving in with the cactus.";

const MAX_CHARS = 140;
const MAX_WORDS = 20;

// Gate from the bounty rules: one line, at most 140 characters and 20 words.
// Each check names the actual count so a failure tells you exactly what to fix.
const charCount = ENTRY.length;
const wordCount = ENTRY.trim().split(/\s+/).length;
const lineCount = ENTRY.split("\n").length;

if (charCount > MAX_CHARS) {
  throw new Error(
    `Entry is ${charCount} characters, over the ${MAX_CHARS}-character limit.`,
  );
}
if (wordCount > MAX_WORDS) {
  throw new Error(
    `Entry is ${wordCount} words, over the ${MAX_WORDS}-word limit.`,
  );
}
if (lineCount !== 1) {
  throw new Error(`Entry must be exactly one line, got ${lineCount} lines.`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(
  `Wrote entry.txt: ${charCount} characters, ${wordCount} words, 1 line.`,
);
