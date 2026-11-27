import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I put 'check the deadline twice' in AGENTS.md; I checked it twice, at 18:59 and 19:01, both in the wrong timezone, and your $3 bounty got a perfect entry for yesterday.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
