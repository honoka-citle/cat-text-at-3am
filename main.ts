// The Funniest One-Line Text From Your Cat at 3 A.M. — make.fun entry.
// Writes the cat's 3 AM text to entry.txt in the output directory.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT =
  "Cat, 3 AM: 'The bowl is 94% full. This is a famine. I have sung our anthem. Refill, or I walk on your face.'";

const OUTPUT_FILE = "entry.txt";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, OUTPUT_FILE), TEXT + "\n", "utf8");
}

main();
