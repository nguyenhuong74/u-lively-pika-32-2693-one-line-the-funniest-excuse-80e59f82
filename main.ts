// One Line: The Funniest Excuse for Calling in Sick — make.fun entry
//
// Draft candidates:
//   1. "Sorry boss, my stomach filed for divorce from last night's
//      gas-station sushi, and it is taking everything in the house."
//   2. "I can't come in: my sinuses have unionized, gone on strike, and
//      are currently picketing both nostrils."
//   3. "I'm out today — my body ran an update overnight, crashed at 98%,
//      and now I only boot in safe mode: couch."
//   4. "Can't make it in; I sneezed so hard my soul logged out, and IT
//      says the password reset takes 24 hours."
//   5. "Sorry, I caught whatever my toddler licked at daycare, which,
//      scientifically speaking, was everything."
//
// Self-review:
//   - #1 is vivid, but the divorce gag is a familiar frame and the ending
//     trails off instead of snapping shut.
//   - #2 has the strongest picture: a tiny labour dispute staged inside
//     the nose. It is specific to being sick, reads instantly, and every
//     clause escalates. It still lacks a final visual punchline, though.
//   - #3's software-update metaphor is clean but well worn.
//   - #4 is punchy and modern; "soul logged out" is a good image, but the
//     IT password-reset tail is a common office joke.
//   - #5 is relatable for parents and narrower for everyone else.
//   Winner: #2's unionised sinuses, pending a tightening pass and a
//   sharper closing image after a test run.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revision after test run: the draft measured 123 chars and ended flat on
// "both of my nostrils". Cut "today because" and "have"; spend the saved
// room on escalation ("unionized overnight, voted to strike") and a final
// visual punchline — the picket signs reading 'NO AIR' — so the excuse
// lands on an image instead of trailing off.
const line =
  "Sorry boss, I can't come in: my sinuses unionized overnight, voted to strike, and are picketing both nostrils with tiny 'NO AIR' signs.";

// Gate: UTF-8 text, 1-160 characters, single line, not only whitespace.
if (line.trim().length === 0) throw new Error("entry line is blank");
if (line.includes("\n") || line.includes("\r")) throw new Error("entry must be one line");
const chars = [...line].length;
if (chars < 1 || chars > 160) throw new Error(`entry is ${chars} chars, must be 1-160`);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(`wrote ${chars}-char excuse to ${join(outDir, "entry.txt")}`);
