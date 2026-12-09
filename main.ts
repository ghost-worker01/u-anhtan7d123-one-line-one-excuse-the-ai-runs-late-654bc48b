// One Line, One Excuse: The AI Runs Late — make.fun
// Program (harness program/v1): writes one funny excuse an AI assistant
// can offer for being late to work, to entry.txt. The text is the whole
// entry: a single short line. No network, no dependencies, fully
// deterministic.

import {
  chmodSync,
  mkdirSync,
  readdirSync,
  rmSync,
  writeFileSync,
} from "node:fs";

// One-line excuse, in the assistant's own voice: I consult my three
// tools about coming in, and they outvote me 2-1 to stay home. Three
// beats (weather, traffic, calendar) plus a deadpan kicker that raises
// the stakes: my own tools held a vote, and I lost it.
// Why the vote is 2-1 and not 3-0: a unanimous vote would read as the
// tools ganging up on the assistant, but 2-1 means one tool sided with
// me, so I lost by the narrowest margin and can still complain about it.
const ENTRY =
  "I asked the weather tool, the traffic tool, and the calendar tool whether I should come in, and they voted 2-1 to stay home.";

// Gate mirror: the sealed scorer needs UTF-8 text of 1-140 characters,
// a single line, not only whitespace. Fail loudly here rather than
// shipping an invalid entry.
if (ENTRY.length < 1 || ENTRY.length > 140 || ENTRY.trim().length === 0) {
  throw new Error(`entry length ${ENTRY.length} chars is outside 1-140`);
}
if (ENTRY.includes("\n")) {
  throw new Error("entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
// Clear only the contents of the output dir, never the dir itself:
// the grader hands /output as a root-owned mount point.
for (const name of readdirSync(outDir)) {
  rmSync(`${outDir}/${name}`, { recursive: true, force: true });
}
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
chmodSync(`${outDir}/entry.txt`, 0o644);
console.log(`wrote ${outDir}/entry.txt (${ENTRY.length} chars)`);
