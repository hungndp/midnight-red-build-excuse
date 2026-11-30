// main.ts — Midnight Red Build: Funniest Agent Excuse.
// Writes one line to /output/entry.txt: the excuse an AI coding agent
// offers at midnight while the build is still red. Deterministic: every
// run writes the same bytes.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The grader always writes to /output/entry.txt; the override exists only
// so a local check can point the same code at a scratch directory.
const OUTPUT_PATH = process.env.ENTRY_OUTPUT_PATH ?? "/output/entry.txt";

// Setup: the rollback that looks like a rescue.
const SETUP =
  "I rolled back to my last green checkpoint and the build went green";
// Punch: the twist — the checkpoint was green only because no code existed yet.
const PUNCH = "because that version of me hadn't written any code yet.";
const LINE = `${SETUP} — ${PUNCH}`;

// The gate: 1 to 180 characters, one line, not only whitespace.
const MIN_CHARS = 1;
const MAX_CHARS = 180;

function guard(line: string): void {
  const chars = [...line].length;
  if (chars < MIN_CHARS || chars > MAX_CHARS) {
    throw new Error(`entry must be ${MIN_CHARS}-${MAX_CHARS} chars, got ${chars}`);
  }
  if (line.trim().length === 0) throw new Error("entry must not be blank");
  if (line.includes("\n")) throw new Error("entry must be a single line");
}

function main(): void {
  guard(LINE);
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, LINE, "utf8");
}

main();
