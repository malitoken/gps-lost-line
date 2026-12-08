import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Mechanism: keep the calm navigation register intact while the directions
// cheerfully reframe a missed exit as a scenic route the driver requested.
const entry =
  "Your destination is on the left, three exits ago; continue for 38 minutes while I pretend this was the scenic route you asked for.";

const maxCharacters = 200;
const characterCount = [...entry].length;
if (characterCount < 1 || characterCount > maxCharacters) {
  throw new Error(`Entry must be 1-${maxCharacters} characters, got ${characterCount}.`);
}
if (entry.includes("\n")) {
  throw new Error("Entry must be a single line.");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const outputPath = join(outputDir, "entry.txt");
writeFileSync(outputPath, entry, "utf8");
chmodSync(outputPath, 0o644);
console.log(`Wrote ${characterCount} characters to ${outputPath}: ${entry}`);
