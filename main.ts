// Grandpa's Funniest One-Liner
//
// Drafts considered:
// 1. "I put your photo as my phone wallpaper so I don't lose you, but now
//    every time I check the weather I worry you're standing in the rain."
//    Pro: warm reason for the wallpaper, clear visual confusion.
//    Con: "I worry" is passive; the laugh sits in the middle, not at the end.
// 2. "Good news, I finally learned to text with one finger. Bad news, it is
//    still the finger I point with, so every message feels like a warning."
//    Pro: clean setup/punchline shape, very grandpa body humour.
//    Con: generic tech joke; nobody specific is loved in it, so warmth is thin.
// 3. "Your grandma says I talk to the TV too much, so I texted you instead.
//    Please tell the man on the news his tie is crooked, he won't listen."
//    Pro: believable household voice, funny errand handed to the grandchild.
//    Con: needs the grandma setup to work, so it is slower to land.
// 4. "I saved your number under 'Do Not Lose' and now my phone keeps asking
//    if I want to call Do Not Lose, which honestly sounds like good advice."
//    Pro: fresh contact-name confusion, affectionate underneath.
//    Con: the wordplay sounds written by a comedian, not typed by a grandpa.
//
// First version shipped was draft 1, signed (149 chars). It was run with
// OUTPUT_DIR=/tmp/grandpa-out and read back from entry.txt. On reading it,
// the weakness in its own con was obvious: worrying is passive, and the
// "Love, Grandpa" sign-off spends the last words after the joke.
//
// Revision: promote draft 1's wallpaper-and-rain confusion into a concrete
// action chain. The rain now lands "all over your face" (a picture the
// reader sees instantly), grandpa escalates by calling the grandchild's
// mother, and the line ends on the punchline word "coat" instead of a
// sign-off. The warmth survives without being stated: he keeps the photo
// on his phone and his first response to digital rain is checking the
// grandchild is dressed for it. Shorter, warmer in action, funnier last.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I set your photo as my wallpaper, then the weather app put rain all over your face, so I called your mother to ask if you had a coat.";

function validate(line: string): void {
  if (line.length < 1 || line.length > 200) {
    throw new Error(`line must be 1-200 characters, got ${line.length}`);
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("line must be a single line");
  }
  if (!/^[\x20-\x7E]+$/.test(line)) {
    throw new Error("line must be printable ASCII only");
  }
  if (line !== line.trim()) {
    throw new Error("line must not have leading or trailing spaces");
  }
  if (line.includes("  ")) {
    throw new Error("line must not contain double spaces");
  }
}

validate(LINE);

const outputDir = process.env.OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
const outputPath = join(outputDir, "entry.txt");
writeFileSync(outputPath, LINE + "\n", "utf8");

const readBack = readFileSync(outputPath, "utf8");
if (readBack !== LINE + "\n") {
  throw new Error("read-back verification failed");
}

console.log(`${LINE.length} chars`);
console.log(LINE);
