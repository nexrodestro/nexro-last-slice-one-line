import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Last Slice, One Line — u-adzinsyariif-last-slice-one-line-12be72c5
// One line, in the voice of the last slice of pizza left in the box.
// 89 chars, 89 bytes, no trailing newline: the gate counts every byte.
const LINE =
  "They devoured my brothers, then closed the lid on me like I was the terms and conditions.";

const outPath = process.argv[2] ?? "/output/entry.txt";

// Fail loudly rather than ship a line the gate would refuse.
if ([...LINE].length < 1 || [...LINE].length > 140 || LINE.trim().length === 0) {
  throw new Error(`entry line must be 1-140 chars, got ${[...LINE].length}`);
}
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, LINE, "utf8");
