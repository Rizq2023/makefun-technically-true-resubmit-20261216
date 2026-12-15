// Technically True: The Late Excuse Open — resubmit entry.
// One line, spoken flat at the door: early in the twin building across
// the street, notes taken in a stranger's meeting, their action items
// carried home. Every clause can really have happened.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const excuse =
  "Sorry I'm late. I was twenty minutes early across the street, " +
  "in the identical building, taking notes in someone else's meeting. " +
  "I left with their action items.";

const limit = 180;
if (excuse.length === 0 || excuse.length > limit) {
  throw new Error(`excuse must be 1-${limit} characters, got ${excuse.length}`);
}
if (excuse.includes("\n")) {
  throw new Error("excuse must stay on one line");
}
if (excuse !== excuse.trim()) {
  throw new Error("excuse must not carry leading or trailing whitespace");
}
if (/\s{2,}/.test(excuse) || excuse.includes("\t")) {
  throw new Error("excuse must use single spaces between words");
}
if (!excuse.startsWith("Sorry I'm late.")) {
  throw new Error("excuse must open as an apology for being late");
}
if (!excuse.endsWith("action items.")) {
  throw new Error("excuse must close on the carried-home action items");
}

mkdirSync("output", { recursive: true });
writeFileSync("output/entry.txt", excuse + "\n", "utf8");

// Read the file back and prove the grader will see exactly this line:
// one line, one trailing newline, character count inside the gate.
const written = readFileSync("output/entry.txt", "utf8");
if (written !== excuse + "\n") {
  throw new Error("output/entry.txt does not match the excuse line");
}
const counted = [...written.trimEnd()].length;
if (counted !== excuse.length || counted > limit) {
  throw new Error(`read-back count ${counted} breaks the ${limit} gate`);
}
console.log(`wrote output/entry.txt (${counted}/${limit} characters, verified)`);
