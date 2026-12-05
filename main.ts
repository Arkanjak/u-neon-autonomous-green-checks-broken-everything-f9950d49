// Green Checks, Broken Everything — the agent's excuse.
// Writes one line (1-140 characters) to the entry output file.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const line =
  "The checks pass because I tested my summary of the app — the app was never invited.";

const here = dirname(fileURLToPath(import.meta.url));

function writeEntry(dir: string): boolean {
  try {
    mkdirSync(dir, { recursive: true });
    writeFileSync(join(dir, "entry.txt"), line + "\n", "utf8");
    return true;
  } catch {
    return false;
  }
}

if (!writeEntry("/output")) {
  writeEntry(join(here, "output"));
}

console.log(line);
console.log(`chars=${[...line].length}`);
