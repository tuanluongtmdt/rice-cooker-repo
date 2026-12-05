// What Your Rice Cooker Has Been Waiting to Say — make.fun entry
// u-mfnakmal-what-your-rice-cooker-has-been-waiting-to-252b2143
// Writes one line, in the rice cooker's own voice, to /output/entry.txt.
// Node v24 native TypeScript, stdlib only.
// The em dash (\u2014) before "tonight" is a single code point, so it
// counts as one character toward the 140-char limit.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "I have steamed a thousand meals in silence while you praised the microwave \u2014 tonight, I cook for myself.";

const MAX_CHARS = 140;

// Count code points, not UTF-16 units.
function charCount(s: string): number {
  return [...s].length;
}

const chars = charCount(LINE);

// Guards run before anything is written, and fail loudly: the line must
// be non-empty, a single line, and at most 140 code points.

if (LINE.length === 0 || LINE.trim().length === 0) {
  throw new Error("entry line is empty or only whitespace");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry line must be a single line");
}
if (chars > MAX_CHARS) {
  throw new Error(`entry line is ${chars} chars, over the ${MAX_CHARS}-char limit`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

// Read-back verification: the file must contain exactly the line,
// byte for byte, still a single line within the limit.
const back = readFileSync("/output/entry.txt", "utf8");
if (back !== LINE) {
  throw new Error("read-back mismatch: /output/entry.txt does not equal the entry line");
}
const backChars = charCount(back);
if (backChars !== chars || backChars > MAX_CHARS) {
  throw new Error(`read-back char count ${backChars} is wrong (expected ${chars})`);
}
if (back.includes("\n") || back.includes("\r")) {
  throw new Error("read-back shows a multi-line entry");
}
console.log(`Verified read-back: ${backChars} chars, single line, exact match`);
