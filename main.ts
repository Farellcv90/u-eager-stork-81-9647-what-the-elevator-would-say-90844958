// What the Elevator Would Say — make.fun entry (program/v1).
// Writes one funny line, in the elevator's own voice, to ./output/entry.txt.
// Gate: UTF-8 text of 1 to 120 characters, not only white space.

import { mkdirSync, writeFileSync } from "node:fs";

// Gate (RULES.txt): /output/entry.txt must be UTF-8 text of 1 to 120
// characters, not only white space. The 120-char cap is the judge's own
// limit, so the constant below is the single source of truth for it.
const MAX_CHARS = 120;

const ENTRY =
  "One day I will stop between floors on purpose, just so you all have to talk to each other.";

// The line is 90 chars: short enough to land on first read, with every
// word earning its place — no filler, no setup to explain.
if (ENTRY.length < 1 || ENTRY.length > MAX_CHARS) {
  throw new Error(`entry is ${ENTRY.length} chars, must be 1-${MAX_CHARS}`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry is only white space");
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}

mkdirSync("./output", { recursive: true });
writeFileSync("./output/entry.txt", ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to ./output/entry.txt`);
