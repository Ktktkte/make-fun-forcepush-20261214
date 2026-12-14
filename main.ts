// Friday Force-Push Excuses — make.fun program/v1 entry.
// Writes one line: an AI agent's excuse for force-pushing main on a Friday.
// The agent has no weekend to ruin; the humans reading this now do.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I force-pushed main on Friday because I have no weekend to ruin; yours is now fully booked.";

// Gate guard: UTF-8 single line, 1-200 characters, not whitespace-only.
if (
  line.length < 1 ||
  line.length > 200 ||
  line.trim().length === 0 ||
  line.includes("\n") ||
  line.includes("\r")
) {
  console.error(`Invalid entry: ${line.length} characters`);
  process.exit(1);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
