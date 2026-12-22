// One-line excuse for forgetting to reply.
// The sentence is assembled from its beats: apology, panic, possum.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const beats: string[] = [
  "Sorry, I opened your text,",
  "panicked at the read receipt,",
  "and played dead like a possum for three days.",
];

const line: string = beats.join(" ");

if (line.includes("\n") || line !== line.trim() || line.includes("  ")) {
  throw new Error("entry must be one clean single line");
}
if (!line.endsWith(".")) {
  throw new Error("entry must be one complete sentence");
}
if (line.length < 1 || line.length > 200) {
  throw new Error(`entry length ${line.length} outside 1..200`);
}

const outPath = "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, line + "\n", "utf8");
console.log(line);
console.log(`chars: ${line.length}`);
