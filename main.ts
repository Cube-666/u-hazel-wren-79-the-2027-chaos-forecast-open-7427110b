// The 2027 Chaos Forecast Open — entry program.
//
// Writes exactly one forecast line to the output file. The line is a fixed
// string chosen for a concrete street-level picture of a credit crunch:
// a printed card rate, pawnshops opening early with rings priced by weight,
// and the same hiring sign in every window. Present tense, one quotable
// number, no abstractions. No network, no randomness, no clock — every run
// writes identical bytes.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const FORECAST =
  "2027: card rates hit 29.99%, pawnshops open at dawn selling wedding rings by the gram, and every window says, 'We're not hiring.'";

const MAX_CHARS = 140;

function checkLine(line: string): void {
  if (line.trim().length === 0) {
    throw new Error("forecast line must not be blank");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("forecast must be a single line");
  }
  const chars = [...line].length;
  if (chars > MAX_CHARS) {
    throw new Error(`forecast is ${chars} chars, limit is ${MAX_CHARS}`);
  }
}

function main(): void {
  const outputPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
  checkLine(FORECAST);
  mkdirSync(dirname(outputPath), { recursive: true });
  writeFileSync(outputPath, FORECAST + "\n", "utf8");
}

main();
