// 15-Minute Roast Sprint — make.fun program/v1 entry (Node 22).
// Blind tournament winner D (5-0); extra-mile revision ships (concrete 1.2M views vs $0 revenue).
// Finisher pass: gate hardened (control chars, padding, UTF-8 byte length) + brief guard; shipped line unchanged. Gate fuzz: 86 chars / 86 UTF-8 bytes, single line, inside the kit's 1-180 char gate.
// Writes the line to $MAKEFUN_OUTPUT_DIR/entry.txt (fallback /output).

import { mkdirSync, readFileSync, renameSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ROAST_LINE =
  "Day 214 of building in public: $0 revenue, 1.2M views on the thread explaining the $0.";

const CHAR_LIMIT = 180;

function assertGate(candidate: string): void {
  const trimmed = candidate.trim();
  if (trimmed.length === 0) throw new Error("gate: entry is empty");
  if (candidate !== trimmed) throw new Error("gate: entry has padding whitespace");
  if (/[\n\r]/.test(candidate)) throw new Error("gate: entry must be a single line");
  if (/[\u0000-\u001f\u007f]/.test(candidate)) throw new Error("gate: entry has control characters");
  if (candidate.length > CHAR_LIMIT) {
    throw new Error(`gate: ${candidate.length} chars exceeds ${CHAR_LIMIT}`);
  }
  const byteLength = Buffer.byteLength(candidate, "utf8");
  if (byteLength > CHAR_LIMIT) {
    throw new Error(`gate: ${byteLength} UTF-8 bytes exceeds ${CHAR_LIMIT}`);
  }
  // Brief guard: the roast must target hustle-culture clichés, not generic corporate life.
  if (!/building in public/i.test(trimmed)) {
    throw new Error("brief: entry must name the build-in-public cliché");
  }
  if (!/\$0 revenue/i.test(trimmed) || !/thread/i.test(trimmed)) {
    throw new Error("brief: entry must keep the revenue-vs-thread contrast");
  }
}

function emitEntry(): void {
  assertGate(ROAST_LINE);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  const staging = join(outDir, ".entry.txt.tmp");
  writeFileSync(staging, ROAST_LINE, "utf8");
  renameSync(staging, target);
  const onDisk = readFileSync(target, "utf8");
  if (onDisk !== ROAST_LINE) throw new Error("verify: entry.txt content mismatch");
  assertGate(onDisk);
}

emitEntry();
