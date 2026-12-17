import * as fs from "node:fs";
import * as path from "node:path";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = path.join(OUTPUT_DIR, "entry.txt");
const MAX_CHAR_LIMIT = 200;
const MAX_WORD_LIMIT = 25;

const resignationLine =
  "Please accept my resignation effective immediately; I have accepted a competing offer two doors down, where I have already been dining since October.";

function assertValidResignation(text: string): void {
  const trimmed = text.trim();
  const codePoints = Array.from(text).length;
  const words = trimmed.split(/\s+/).filter(Boolean).length;
  if (trimmed.length === 0) {
    throw new Error("Resignation letter must not be empty.");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("Resignation letter must stay on a single line.");
  }
  if (codePoints > MAX_CHAR_LIMIT) {
    throw new Error(`Resignation length ${codePoints} exceeds limit ${MAX_CHAR_LIMIT}.`);
  }
  if (words > MAX_WORD_LIMIT) {
    throw new Error(`Resignation words ${words} exceeds limit ${MAX_WORD_LIMIT}.`);
  }
}

function writeResignation(text: string): void {
  assertValidResignation(text);
  fs.mkdirSync(OUTPUT_DIR, { recursive: true, mode: 0o755 });
  fs.writeFileSync(OUTPUT_FILE, text, { encoding: "utf8", mode: 0o644 });
  fs.chmodSync(OUTPUT_FILE, 0o644);
}

writeResignation(resignationLine);

