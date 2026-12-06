// Drop It Like It's Prod — one-line excuse, written to /output/entry.txt.
// Deterministic: no randomness, no time, no environment reads.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Good news: I dropped the production database in 0.4 seconds, a personal best. " +
  "Bad news: the last backup is from March, so I am calling this a migration to a schema-free architecture.";

// Gate guard: the sealed scorer only accepts 1-280 chars of non-whitespace
// UTF-8 text. Fail loudly here rather than ship an invalid entry.
const chars = [...LINE].length;
if (chars < 1 || chars > 280 || LINE.trim().length === 0) {
  throw new Error(`entry is ${chars} chars; must be 1-280`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
console.log(`wrote ${chars} chars to /output/entry.txt`);
