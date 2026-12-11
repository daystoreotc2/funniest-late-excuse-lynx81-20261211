import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Funniest One-Line Excuse for Being Late: exactly one line,
// max 120 characters. Deterministic, Node stdlib only, no network.
const excuse =
  "Sorry I'm late—a toddler hid one of my shoes in her stroller, and its release cost two crackers and most of my dignity.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), excuse + "\n", { mode: 0o644 });
console.log(excuse);
