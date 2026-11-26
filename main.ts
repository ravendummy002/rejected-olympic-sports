// Rejected Olympic Sports — one line about an Olympic sport
// that was rejected. make.fun entry for
// u-motasimfuad-rejected-olympic-sports-9d83e7da.
// Writes the line, one line, to /output/entry.txt.
//
// The sport is competitive napping, and it was rejected for
// the obvious reason: the athletes train for years, the judges
// fall asleep first, and the gold medal goes to whoever wakes
// up last. The competition cannot be watched, because watching
// it is also competing in it.

import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Rejected Olympic sport: competitive napping. The athletes train for years, the judges fall asleep first, and the gold medal goes to whoever wakes up last.";

const TOP = 200;

if (line.length < 1 || line.length > TOP) {
  throw new Error(`line must be 1-${TOP} characters; got ${line.length}`);
}
const parts = line.split("\n");
if (parts.length !== 1 || line.trim().length === 0) {
  throw new Error("line must be a single non-blank line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(`wrote /output/entry.txt (${line.length} characters)`);
console.log(line);
