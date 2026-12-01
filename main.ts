// Funniest One-Line Programmer Horoscope — make.fun bounty u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7
// Writes a single-line programmer horoscope to /output/entry.txt.
// Gate: UTF-8 text, 1–159 characters, not only whitespace, one line.

import { mkdirSync, writeFileSync } from "node:fs";

const horoscope =
  "Mercury retrograde enters your sprint: the bug you closed on Friday returns on Monday, promoted to a feature and assigned to you.";

// The joke in one beat: a horoscope forecast whose sting is that the "bug"
// is not gone at all — it survived the weekend, got promoted, and the
// promotion lands on you. Friday/Monday beats yesterday/tomorrow: concrete,
// and every developer knows the Monday return.
if (horoscope.trim() !== horoscope) {
  throw new Error("horoscope must not start or end with whitespace");
}
if (horoscope.length < 1 || horoscope.length > 159) {
  throw new Error(`horoscope is ${horoscope.length} chars, gate needs 1–159`);
}
if (!horoscope.trim() || horoscope.includes("\n")) {
  throw new Error("horoscope must be a single non-blank line");
}

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, horoscope, "utf8");
console.log(`Wrote ${horoscope.length} chars to /output/entry.txt`);
console.log(horoscope);
