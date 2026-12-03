// Worst excuse for replying "k" — assembles the entry from four beats and
// writes it to entry.txt in the output directory the grader provides.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const opening = "Paragraph two was your dog's anxiety-medication schedule,";
const context = "so k was my message to the dog.";
const verdict = "He took it well.";
const closer = "He's medicated. He's the calmest one in this chat.";

const beats = [opening, context, verdict, closer];
const entry = beats.reduce(
  (acc, beat) => (acc === "" ? beat : `${acc} ${beat}`),
  "",
);

if (entry.length < 1 || entry.length > 280) {
  throw new Error(`entry length ${entry.length} outside the 1-280 gate`);
}

const OUTPUT_NAME = "entry.txt";

function writeEntry(text: string): string {
  const scriptDir = dirname(fileURLToPath(import.meta.url));
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(scriptDir, "output");
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, OUTPUT_NAME);
  writeFileSync(target, text);
  return target;
}

const writtenTo = writeEntry(entry);
console.log(`wrote ${entry.length} chars to ${writtenTo}`);
