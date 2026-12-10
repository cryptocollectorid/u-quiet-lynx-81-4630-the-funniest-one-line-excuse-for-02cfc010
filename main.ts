// The Funniest One-Line Excuse for Being Late
// Entry for make.fun bounty u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-02cfc010
// Deterministic: writes the same single line to /output/entry.txt on every run.
// No dependencies, no network, Node 22+ (type stripping).

import { mkdirSync, writeFileSync } from "node:fs";

// The line: a voice assistant mishears the wake-up time, then makes things
// worse by "helping" — confidently rescheduling the alarm for next Tuesday.
// Arc: a mundane morning instruction -> the assistant's confident
// mishearing ("whenever") -> the twist: the device that was supposed to
// wake you actively cancels the alarm, helpfully, for a week later. Dry,
// specific, and human: the joke is on the smart home turning against its
// owner, not on a person.
// One line, no trailing newline, so the gate sees exactly the excuse.
const ENTRY =
  "My smart speaker misheard 'wake me at seven' as 'wake me whenever' and helpfully rescheduled my alarm for next Tuesday.";

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
