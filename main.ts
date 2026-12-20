// Wi-Fi Dies, One Sentence: The Funny Backup Plan
// One funny sentence stating a backup plan for a complete Wi-Fi outage.
// The plan: freeze mid-sentence on the call, hold the smile, and let
// the meeting volunteer someone else — right up until the queued
// messages arrive and volunteer me anyway. The outage is the excuse;
// the backlog is the betrayal, and it lands back on the planner.
import { mkdirSync, writeFileSync, readFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const sentence =
  "When the Wi-Fi dies, my backup plan is to freeze mid-sentence, hold the smile, and let the meeting volunteer someone else before my queued messages arrive and volunteer me anyway.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, sentence + "\n", "utf8");
chmodSync(outPath, 0o644);

const written = readFileSync(outPath, "utf8").trim();
const chars = [...written].length;
if (chars < 1 || chars > 240) {
  throw new Error(`entry length ${chars} outside the 1-240 character gate`);
}
if (!/wi-?fi/i.test(written)) {
  throw new Error("entry must state a plan for when the Wi-Fi dies");
}
const enders = written.match(/[.!?]+(?=\s|$)/g) || [];
if (enders.length !== 1) {
  throw new Error(`entry must be exactly one sentence, found ${enders.length}`);
}
console.log(`wrote ${chars} characters to ${outPath}`);
