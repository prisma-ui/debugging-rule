// The One-Sentence Debugging Rule — one sentence, a rule a debugger
// can actually use.
//
// The rule is worth following because it names the failure mode:
/// a bug you cannot trigger on demand is a rumour, and fixing rumours
// is how you ship three new bugs. Reproduce twice, fix once — the
// second reproduction is the one that proves the first was not luck.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Reproduce it twice before you fix it once: a bug you cannot trigger on demand is a rumour, not a defect.";

const outputDir = process.argv[3] ?? "/output";

// The gate refuses anything outside 1 to 200 characters, so fail
// loudly here rather than ship an invalid entry.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`debug line is ${LINE.length} characters, outside the 1-200 cap`);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, LINE, "utf8");
