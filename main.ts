// last-words-at-1-percent
// A phone's last words as its battery hits 1%. One line, written as-is
// to /output/entry.txt. No dependencies, no network, fully deterministic.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { Buffer } from "node:buffer";

const LINE =
  "I survived 47 drops, one toilet, and your toddler. Now a 1% battery icon kills me. Pathetic.";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

function isValid(text: string): boolean {
  if (text.length < 1 || text.length > 200) return false;
  if (text.trim().length === 0) return false;
  if (text.includes("\n") || text.includes("\r")) return false;
  return true;
}

function verify(): number {
  console.log(`line: ${LINE}`);
  console.log(`characters: ${LINE.length}`);
  console.log(`bytes: ${Buffer.byteLength(LINE, "utf8")}`);
  console.log(`single line: ${!LINE.includes("\n") && !LINE.includes("\r")}`);
  console.log(`verdict: ${isValid(LINE) ? "valid" : "invalid"}`);
  return isValid(LINE) ? 0 : 1;
}

function main(): void {
  if (process.argv.includes("--verify")) {
    process.exit(verify());
  }
  // Runtime gate: never write a line that violates the entry contract
  // (1–200 characters, single line, non-blank). Failing loudly here beats
  // shipping a malformed entry.
  if (!isValid(LINE)) {
    console.error(
      "error: entry line failed validation: expected 1-200 characters, " +
        "a single line, and non-blank text",
    );
    process.exit(1);
  }
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(OUTPUT_FILE, LINE, "utf8");
}

main();
