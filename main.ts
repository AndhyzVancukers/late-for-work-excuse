// One Line Only: The Late-for-Work Excuse Contest
// Entry program: picks the funniest single-line excuse for being late to work
// from a list of candidates I wrote myself, scores each against the judge's
// five criteria (in the judge's own order of importance), and writes the
// winner to /output/entry.txt.
//
// Judge criteria, most important first:
//   1. On subject: an excuse for being late to work (lateness / office / morning).
//   2. A real laugh: twist, absurd escalation, or unexpected comparison (no "late" pun).
//   3. Sounds like something said at the office door, one concrete detail selling it.
//   4. Tight single line, no unpaid setup.
//   5. Fresh angle: no traffic jam, dead alarm, flat tyre, oversleeping.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

type Scores = {
  // 1: on subject as a late-to-work excuse
  onSubject: number;
  // 2: twist / absurd escalation / unexpected comparison
  laugh: number;
  // 3: sounds spoken at the office door, one concrete detail
  believable: number;
  // 4: tight single line, setup paid off in a breath
  tight: number;
  // 5: fresh angle, away from the dead routines
  fresh: number;
};

type Candidate = { text: string; scores: Scores; note: string };

// Each score is 0-5. Weighted in the judge's order: subject first, then the
// laugh, then believability, then tightness, then freshness.
const WEIGHTS: Scores = { onSubject: 5, laugh: 4, believable: 3, tight: 2, fresh: 1 };

const candidates: Candidate[] = [
  {
    text: "Sorry I'm late — my cat filed a formal complaint against my 6 a.m. alarm and HR is still reviewing it.",
    scores: { onSubject: 5, laugh: 5, believable: 4, tight: 4, fresh: 5 },
    note: "Best of the set: on subject, the cat-vs-HR twist escalates absurdly ('against' makes it a real grievance), 'formal complaint' is one concrete detail, fresh.",
  },
  {
    text: "Sorry I'm late — a pigeon claimed my parking spot this morning and I lost the negotiation.",
    scores: { onSubject: 5, laugh: 4, believable: 4, tight: 5, fresh: 5 },
    note: "Tight and fresh, but the twist (losing a negotiation to a pigeon) lands a notch below the cat's HR complaint.",
  },
  {
    text: "Sorry I'm late — my washing machine finished at 8:58 and held my only clean shirt hostage.",
    scores: { onSubject: 5, laugh: 4, believable: 5, tight: 4, fresh: 4 },
    note: "Very believable, concrete 8:58 detail; the 'hostage' image is fun but a step less absurd than the winner.",
  },
  {
    text: "Sorry I'm late — my barista spelled my name so wrong I spent twenty minutes proving I exist.",
    scores: { onSubject: 4, laugh: 4, believable: 4, tight: 4, fresh: 5 },
    note: "Fresh and funny, but the lateness is implied rather than named; weaker on criterion 1.",
  },
  {
    text: "Sorry I'm late — I stopped to help a goose cross the road and it followed me here demanding a job.",
    scores: { onSubject: 5, laugh: 4, believable: 3, tight: 4, fresh: 5 },
    note: "Absurd escalation (goose demanding a job) is strong, but nobody says this straight-faced at the door.",
  },
  {
    text: "Sorry I'm late — my neighbour's parrot learned my ringtone and has been answering my phone since 7.",
    scores: { onSubject: 4, laugh: 4, believable: 3, tight: 3, fresh: 5 },
    note: "Fresh and charming, but 'since 7' is a loose detail and the lateness link is indirect.",
  },
  {
    text: "Sorry I'm late — my smart fridge locked me out of the kitchen until I apologised to the milk.",
    scores: { onSubject: 4, laugh: 4, believable: 2, tight: 4, fresh: 5 },
    note: "Funny image, but apologising to milk is too surreal to sound like a real excuse at the door.",
  },
  {
    text: "Sorry I'm late — the dog ate my shoes, my backup shoes, and then my confidence, in that order.",
    scores: { onSubject: 4, laugh: 3, believable: 3, tight: 4, fresh: 3 },
    note: "The rule-of-three escalation works, but 'the dog ate it' is a tired excuse family; freshness suffers.",
  },
  {
    text: "Sorry I'm late — I got into a staring contest with my reflection and lost, twice.",
    scores: { onSubject: 3, laugh: 3, believable: 2, tight: 5, fresh: 4 },
    note: "Tight and odd, but it never explains the lateness or the office; fails criterion 1.",
  },
  {
    text: "Sorry I'm late — the lift broke down between floors and the stranger inside gave a better pitch than my 9 a.m. meeting.",
    scores: { onSubject: 5, laugh: 3, believable: 4, tight: 2, fresh: 4 },
    note: "On subject with a nice office comparison, but too long and the setup is not fully paid off.",
  },
];

function total(s: Scores): number {
  return (
    s.onSubject * WEIGHTS.onSubject +
    s.laugh * WEIGHTS.laugh +
    s.believable * WEIGHTS.believable +
    s.tight * WEIGHTS.tight +
    s.fresh * WEIGHTS.fresh
  );
}

function main(): void {
  // Gate check: 1-120 characters, not only whitespace, single line.
  const valid = candidates.filter((c) => {
    const t = c.text;
    return t.length >= 1 && t.length <= 120 && t.trim().length > 0 && !t.includes("\n");
  });
  if (valid.length === 0) throw new Error("no candidate passes the gate");

  const ranked = [...valid].sort((a, b) => total(b.scores) - total(a.scores));
  const winner = ranked[0];
  console.log(`winner (${winner.text.length} chars, score ${total(winner.scores)}): ${winner.text}`);

  const outDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), winner.text, "utf8");
}

main();
