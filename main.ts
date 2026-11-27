// Monday, Reviewed in One Line — make.fun entry.
// Writes one line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// Node 22+, stdlib only. No trailing newline: the file holds exactly the line.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE = "Monday: a software update nobody asked for, installed overnight, that deleted my weekend and restarted my will to live.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
