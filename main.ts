// Worst excuse for replying "k" \u2014 assembles the entry from four beats and
// writes it to entry.txt in the output directory the grader provides.
//
// Revision 1 (after R1 rank 78/2472): the dog-medication entry's third party
// never acted on anyone and its consequence was soft ("calmest"). This
// revision switches mechanism family: the k is a binding acceptance. The
// lease renewal hid in paragraph three, the k sent to stop the paragraphs
// accepted the new rent, and the landlord now retaliates in the very format
// the sender was fleeing \u2014 paragraph three is always the late fee.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const opening = "Mrs. Alvarez put the lease renewal in paragraph three: \"k to accept the new rent.\"";
const refusal = "I sent k so the paragraphs would stop.";
const reversal = "They stopped for one billing cycle.";
const closer = "My rent went up $400, and Mrs. Alvarez now texts me in paragraphs \u2014 paragraph three is always the late fee.";

const beats = [opening, refusal, reversal, closer];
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
