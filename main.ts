// The Funniest One-Line Excuse Your Umbrella Gave for Vanishing in the Rain.
// Writes exactly one line (<=280 chars) to $MAKEFUN_OUTPUT_DIR/entry.txt,
// defaulting to /output/entry.txt. Zero dependencies, Node 22+.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// In the umbrella's own voice: a neglected-partner complaint built from
// concrete umbrella grievances (bucket storage, bent ribs, inside-out in
// the wind, left in a taxi), landing on the twist that it has moved in
// with the taxi and is happier there.
const LINE =
  "I didn't vanish — you only love me when you're wet, you stored me dripping in a bucket all winter, and the wind bent two of my ribs flipping me inside-out, so I moved into that taxi's back seat and we're very happy.";

function validate(line: string): void {
  if (line.length < 1 || line.length > 280) {
    throw new Error(`entry must be 1-280 characters, got ${line.length}`);
  }
  if (line.trim().length === 0) throw new Error("entry must not be only whitespace");
  if (/[\r\n]/.test(line)) throw new Error("entry must be a single line");
}

validate(LINE);
const outFile = join(process.env.MAKEFUN_OUTPUT_DIR ?? "/output", "entry.txt");
mkdirSync(dirname(outFile), { recursive: true });
writeFileSync(outFile, LINE, "utf8");
console.log(`wrote ${LINE.length} chars to ${outFile}: ${LINE}`);
