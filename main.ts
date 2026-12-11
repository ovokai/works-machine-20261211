// It Works on My Machine: One Line Excuse
// Writes exactly one line (<= 200 chars) to entry.txt in the output dir.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const line =
  "It works on my machine, where localhost secretly points at the real " +
  "production database, the cache was warmed in March, and I never log " +
  "out, so the login bug has never once met me.";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || join(here, "output");

mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, line + "\n", "utf8");
chmodSync(outFile, 0o644);
console.log(`wrote ${line.length} chars to ${outFile}`);
