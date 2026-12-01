// Standup Alibi Sprint — writes one funny one-line excuse for missing
// the morning standup to $MAKEFUN_OUTPUT_DIR/entry.txt.
//
// The line: a mundane morning (burnt toast) escalates, in one breath, to
// an absurd but plausible payoff (two firefighters, the kitchen, pajamas).
// It is a real excuse, concrete (toast, smoke alarm, two firefighters,
// kitchen, pajamas), unexpected, and lands inside a single sentence.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Sorry I missed standup — my smoke alarm mistook my toast for a house fire and summoned two firefighters, so I spent the meeting apologizing to them in my kitchen in my pajamas.";

// The sealed gate wants UTF-8 text of 1 to 180 characters, not only
// whitespace. Fail loudly instead of shipping an invalid entry.
if ([...ENTRY].length < 1 || [...ENTRY].length > 180 || !ENTRY.trim()) {
  throw new Error(`entry is ${[...ENTRY].length} characters, outside 1..180`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
