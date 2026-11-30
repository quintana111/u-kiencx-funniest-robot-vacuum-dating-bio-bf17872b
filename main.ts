// Funniest Robot Vacuum Dating Bio — entry generator.
// Writes the entry (one line) to entry.txt. Node stdlib only.
import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir = dirname(fileURLToPath(import.meta.url));

const ENTRY =
  "I bump into walls, eat your socks, and map your house on the first date. " +
  "No baggage \u2014 just a dustbin full of your ex's hair. " +
  "I always come back to base.";

// The bounty asks for exactly one line. Guard the invariant at build time so a
// future edit can never silently ship a multi-line or empty bio. The sealed gate
// accepts only 1-160 characters, so the cap here is 160 including the newline.
if (!ENTRY || ENTRY.includes("\n") || ENTRY.length + 1 > 160) {
  throw new Error("entry must be a single non-empty line of at most 159 chars");
}

function resolveOutputPath() {
  if (process.env.MAKEFUN_OUTPUT_DIR) {
    return join(resolve(process.env.MAKEFUN_OUTPUT_DIR), "entry.txt");
  }
  if (process.env.OUTPUT_PATH) {
    return resolve(process.env.OUTPUT_PATH);
  }
  if (process.argv[2]) {
    const target = resolve(process.argv[2]);
    return target.endsWith(".txt") ? target : join(target, "entry.txt");
  }
  return "/output/entry.txt";
}

const outPath = resolveOutputPath();
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, ENTRY + "\n", "utf8");
console.log(`Wrote entry.txt (${ENTRY.length} chars) to ${outPath}`);
