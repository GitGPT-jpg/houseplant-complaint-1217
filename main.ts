import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const opener = "Day 7 without water:";
const punch = "the cactus is doing wellness checks on me, and his concern is the only moisture I've received.";

function validate(line: string): void {
  if (!line.trim()) throw new Error("empty entry");
  if (line.length > 160) throw new Error(`too long: ${line.length}`);
  if (line.includes("\n")) throw new Error("must be one line");
}

const line = `${opener} ${punch}`;
validate(line);
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
