import { mkdirSync, writeFileSync } from "node:fs";

// One sentence, under 140 characters. The joke: a funeral procession is the
// one traffic jam you can't politely escape — overtaking the dead is off
// the table, so you're stuck at walking pace behind a hearse.
const EXCUSE =
  "Sorry I'm late — I got stuck behind a funeral procession and you can't exactly overtake the dead.";

// Runtime self-check: the bounty requires exactly ONE sentence, 1–140 chars.
// Fail loudly instead of silently writing an invalid entry.
const sentenceEnders = (EXCUSE.match(/[.!?]/g) ?? []).length;
if (EXCUSE.length < 1 || EXCUSE.length > 140) {
  throw new Error(
    `Excuse must be 1–140 characters, got ${EXCUSE.length}: ${EXCUSE}`,
  );
}
if (sentenceEnders !== 1 || !EXCUSE.endsWith(".")) {
  throw new Error(
    `Excuse must be exactly one sentence, got ${sentenceEnders} sentence-ending marks: ${EXCUSE}`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EXCUSE, "utf8");
console.log(EXCUSE);
