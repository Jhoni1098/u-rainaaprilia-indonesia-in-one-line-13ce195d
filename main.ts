// Indonesia in One Line — entry for make.fun bounty
// u-rainaaprilia-indonesia-in-one-line-13ce195d
//
// Writes a single promotional line about Indonesia to /output/entry.txt.
// The competition gate requires plain UTF-8 text of 1 to 280 characters,
// not only white space, on a single line — so the line is checked against
// every one of those rules before anything is written.

import { mkdirSync, writeFileSync } from "node:fs";

const MAX_CHARS = 280;
const OUTPUT_PATH = "/output/entry.txt";

// One concrete image: dawn on Mount Bromo, crater smoke, pink sky,
// a farmer's hot ginger tea — the moment that makes the flight home
// feel like the wrong direction.
const LINE =
  "Dawn on Mount Bromo: the crater smokes under a pink sky, a farmer presses hot ginger tea into your hands, and suddenly your flight home feels like the wrong direction.";

function validateLine(line: string): string {
  const trimmed = line.trim();
  if (trimmed.length === 0) {
    throw new Error("Entry line must not be empty or only white space.");
  }
  if (trimmed.length > MAX_CHARS) {
    throw new Error(
      `Entry line is ${trimmed.length} characters, over the ${MAX_CHARS} limit.`,
    );
  }
  if (/\r|\n/.test(trimmed)) {
    throw new Error("Entry line must be a single line.");
  }
  return trimmed;
}

const entry = validateLine(LINE);

mkdirSync("/output", { recursive: true });
writeFileSync(OUTPUT_PATH, entry, "utf8");

console.log(`Wrote ${entry.length} characters to ${OUTPUT_PATH}`);
