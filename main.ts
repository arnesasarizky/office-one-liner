// The Office One-Liner Open — entry program.
// Writes one joke about office life to /output/entry.txt.
// Deterministic: no input, no randomness, no network, no dependencies.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "My boss asked why the deadline slipped, so I showed him the 47-slide deck he asked for to explain why the deadline slipped.";

function validate(text: string): void {
  if (text.length < 1 || text.length > 280) {
    throw new Error(`entry must be 1-280 characters, got ${text.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

function writeEntry(text: string, outDir: string): string {
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, text, "utf8");
  return outPath;
}

function main(): void {
  validate(ENTRY);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = writeEntry(ENTRY, outDir);
  console.log(`wrote ${ENTRY.length} characters to ${outPath}`);
}

main();
