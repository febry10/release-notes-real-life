import * as fs from "node:fs";
import * as path from "node:path";

// Release Notes From Real Life — one brutally honest changelog line for
// the everyday habit of never replying to messages. Flat release-note
// voice: a version bump, a silent upgrade to "never", and the unread
// messages reclassified as decor. The joke lands on the last phrase
// and is never explained.
const ENTRY =
  "v2.0: 'I'll reply later' silently upgraded to never. 14 unread messages now classified as decor.";

function main(): void {
  // The gate counts characters, not UTF-16 code units, so count code
  // points: an astral character (emoji, some punctuation) is one char
  // to the gate but two to String.length.
  const charCount = [...ENTRY].length;
  if (charCount === 0 || charCount > 160) {
    throw new Error(`entry must be 1-160 chars, got ${charCount}`);
  }
  if (ENTRY.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  // A changelog line reads as one finished note: no leading/trailing
  // whitespace, at least one letter, and terminal punctuation.
  if (ENTRY !== ENTRY.trim()) {
    throw new Error("entry must not start or end with whitespace");
  }
  if (!/[A-Za-z]/.test(ENTRY)) {
    throw new Error("entry must contain at least one letter");
  }
  if (!/[.!?]$/.test(ENTRY)) {
    throw new Error("entry must end with terminal punctuation");
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  fs.mkdirSync(outDir, { recursive: true, mode: 0o755 });
  const outPath = path.join(outDir, "entry.txt");
  fs.writeFileSync(outPath, ENTRY, { encoding: "utf8", mode: 0o644 });
  process.stdout.write(ENTRY + "\n");
  process.exit(0);
}

main();
