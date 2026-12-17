import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Please accept my resignation effective immediately; I have accepted a competing offer two doors down, where I have already been dining since October.";

const MAX_CHARS = 200;
const MAX_WORDS = 25;
const charLength = [...entry].length;
const wordCount = entry.trim().split(/\s+/).length;
if (!entry.trim() || /[\r\n]/.test(entry) || charLength > MAX_CHARS || wordCount > MAX_WORDS) {
  throw new Error(`Invalid cat resignation (${charLength} chars, ${wordCount} words)`);
}

if (typeof process.umask === "function") {
  process.umask(0o022);
}
mkdirSync("/output", { recursive: true, mode: 0o755 });
writeFileSync("/output/entry.txt", entry, { encoding: "utf8", mode: 0o644 });
chmodSync("/output/entry.txt", 0o644);
