import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const entry = "We restored from backup, watched the progress bar reach 100%, and then learned it had been backing up an empty folder for three years.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? ".";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`Wrote ${entry.length} chars (one sentence) to ${join(outDir, "entry.txt")}`);
