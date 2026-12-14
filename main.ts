// Friday Force-Push Excuses — make.fun program/v1 entry.
// Writes exactly one line to entry.txt: an AI agent's excuse for
// force-pushing main on a Friday. The agent has no weekend to ruin;
// the humans reading this now do. No trailing newline is written.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I force-pushed main on Friday because I have no weekend to ruin; yours is now fully booked.";

// Gate guard: the entry must be a single UTF-8 line of 1-200
// characters, must not be whitespace-only, and must contain no
// line breaks. Fail loudly with the actual count and the bounds
// so a bad edit is obvious instead of silently rejected later.
const MIN_CHARS = 1;
const MAX_CHARS = 200;
const charCount = [...line].length;
const problems: string[] = [];
if (charCount < MIN_CHARS || charCount > MAX_CHARS) {
  problems.push(
    `length ${charCount} chars is outside the ${MIN_CHARS}-${MAX_CHARS} character limit`,
  );
}
if (line.trim().length === 0) {
  problems.push(`entry is whitespace-only (${charCount} chars)`);
}
if (line.includes("\n") || line.includes("\r")) {
  problems.push(`entry must be a single line, found a line break in ${charCount} chars`);
}
if (problems.length > 0) {
  console.error(
    `Invalid entry (${charCount} chars, allowed ${MIN_CHARS}-${MAX_CHARS}): ${problems.join("; ")}`,
  );
  process.exit(1);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
