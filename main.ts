// The 2024 TODO Alibi (make.fun entry)
// Gate 1-200 characters, one line. Deadpan ownership: the TODO is
// load-bearing now, with a countable inventory and a short kicker.
// Verified 2026-12-16: entry is 114 chars, gate check static + run PASS.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "That 2024 TODO is load-bearing now: 14 services, 2 dashboards and my whole personality depend on nobody fixing it.";

const n = [...line].length;
if (n < 1 || n > 200 || line.includes("\n")) {
  throw new Error(`entry must be one line of 1-200 chars, got ${n}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
