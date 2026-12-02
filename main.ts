// Entry program for the make.fun bounty "Sell Sunscreen to a Vampire"
// (u-azazex-sell-sunscreen-to-a-vampire-77171bae).
//
// The whole entry is a single line that sells sunscreen to a vampire.
// The grader runs this program and reads the line it writes to
// entry.txt inside the output directory.
//
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for the /output mount:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Revised line: the draft was wordy — "avoiding daylight" and "the
// sun" said the same thing twice, and it ended on "face" instead of
// the payoff. The revision opens with the vampire's age ("Six
// centuries undead"), makes one bottle of SPF 100 sunscreen the
// ticket in, and ends on the reason to buy: a front-row seat at his
// daughter's noon wedding. The sun is still the only guest he never
// faced, but now it is the setup, not the punchline, and the wedding
// is the last word. No coffin, mirror or garlic joke — the angle is
// a family occasion at noon, which the field is unlikely to reach
// for first, and the sunscreen is unmistakable in the line.
// 1. On subject first: sunscreen (SPF 100, one bottle) sold to a
//    vampire (six centuries undead, never faced the sun).
// 2. The laugh is the sun as an uninvited guest: the vampire has
//    faced everything for six centuries except the daylight.
// 3. Convincing: the purchase buys a front-row seat at his
//    daughter's noon wedding — a once-in-centuries reason to buy.
// 4. Original on purpose: a daytime family wedding, not the
//    standard coffin, mirror or garlic gag.
// 5. Tight and retellable: one line, one breath, and the punch
//    ("noon wedding") lands last.
export const ENTRY_LINE =
  "Six centuries undead, and the sun is the only guest you never faced — one bottle of SPF 100 sunscreen, and you're front row at your daughter's noon wedding.";

// Self-check against the gate before writing anything: the entry must
// be one line of 1 to 199 characters, not only white space.
if (
  ENTRY_LINE.length < 1 ||
  ENTRY_LINE.length > 199 ||
  ENTRY_LINE.trim().length === 0 ||
  ENTRY_LINE.includes('\n') ||
  ENTRY_LINE.includes('\r')
) {
  throw new Error(
    `entry line must be a single line of 1 to 199 characters, got ${ENTRY_LINE.length} characters`,
  );
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), ENTRY_LINE + '\n', 'utf8');

console.log(`wrote entry.txt (${ENTRY_LINE.length} characters)`);
