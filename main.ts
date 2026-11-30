// The Funniest Thing Your Washing Machine Would Say
// Entry: one first-person line from the washing machine.
// Deterministic: fixed text, no clock, no randomness, no network.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I rattled Pak Joko's 1,000-rupiah coin around my drum for 47 minutes at 2 a.m., louder with every spin, until he opened my door and said 'gotcha.' I gave him the coin back. I kept the receipt for the flowers he bought Ibu Ratna.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");

mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");

const back = readFileSync(outPath, "utf8");
if (back !== ENTRY) {
  console.error("byte check failed: read-back differs from entry text");
  process.exit(1);
}

const chars = [...ENTRY].length;
if (chars < 1 || chars > 280) {
  console.error(`gate failed: entry is ${chars} chars, must be 1-280`);
  process.exit(1);
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  console.error("gate failed: entry must be a single line");
  process.exit(1);
}
if (ENTRY.trim().length === 0) {
  console.error("gate failed: entry is only whitespace");
  process.exit(1);
}

console.log(`wrote ${outPath} (${chars} chars, ${Buffer.byteLength(ENTRY, "utf8")} bytes)`);
