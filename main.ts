// The worst excuse for replying "k" to a three-paragraph message.
// Paragraph two stopped being about the sender at all: it became a
// medication schedule for a third party. So the "k" went to the only
// one in the chat who could take it calmly — chemically calmly.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The one-line excuse this entry exists to deliver, assembled beat by
// beat: the pivot (paragraph two was never about the sender), then the
// three closing beats that land the joke.
const EXCUSE_BEATS = [
  "Paragraph two was your dog's anxiety-medication schedule, so k was my message to the dog.",
  "He took it well.",
  "He's medicated.",
  "He's the calmest one in this chat.",
];
const EXCUSE = EXCUSE_BEATS.join(" ");

// The grader reads exactly this filename from the output directory.
const OUTPUT_NAME = "entry.txt";

// Sealed gate: UTF-8 text of 1 to 280 characters, one line.
const MAX_CHARS = 280;

function pickOutputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  return fromEnv && fromEnv.length > 0 ? fromEnv : "/output";
}

function sanityCheck(line: string): void {
  if (line.trim().length === 0) {
    throw new Error("entry line must not be empty");
  }
  if (line.includes("\n")) {
    throw new Error("entry must stay a single line");
  }
  if (line.length > MAX_CHARS) {
    throw new Error(`entry exceeds ${MAX_CHARS} characters`);
  }
}

function deliver(): void {
  sanityCheck(EXCUSE);
  const dir = pickOutputDir();
  mkdirSync(dir, { recursive: true });
  const target = join(dir, OUTPUT_NAME);
  writeFileSync(target, EXCUSE, "utf8");
  const bytes = Buffer.byteLength(EXCUSE, "utf8");
  console.log(`wrote ${EXCUSE.length} chars (${bytes} bytes) to ${target}`);
}

deliver();
