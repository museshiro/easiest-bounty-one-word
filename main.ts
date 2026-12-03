import { mkdirSync, writeFileSync } from "node:fs";

// The Easiest Bounty in the World — one word, nothing else.
// The word: snollygoster — a shrewd, unprincipled person, especially a
// politician; an 1846 American coinage, probably kin to the snallygaster,
// a part-reptile, part-bird monster of Maryland folklore. It sounds like
// the creature it once named, and it bites like the insult it became.
// One word, no punctuation, no trailing newline — the whole entry.
const WORD = "snollygoster";

const OUT_DIR = "/output";
const OUT_FILE = "/output/entry.txt";

try {
  mkdirSync(OUT_DIR, { recursive: true });
} catch {
  // /output already exists (the sandbox provides it) — carry on.
}

writeFileSync(OUT_FILE, WORD, "utf8");

// Best-effort local mirror for inspection only; never blocks the graded write.
try {
  writeFileSync("entry.txt", WORD, "utf8");
} catch {
  // Read-only working directory in the grader sandbox: /output already done.
}
