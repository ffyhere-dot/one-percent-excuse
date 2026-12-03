// The One Percent Excuse — entry program.
//
// Writes exactly one line to /output/entry.txt: the excuse a laptop gives
// for dying at one percent battery. Nothing else, no trailing newline,
// no extra output on stdout.
import { mkdirSync, writeFileSync } from "node:fs";

// The line. First-person laptop voice, deadpan, one breath:
// the low-battery warning itself ate the last percent — the machine
// spent its final charge announcing its own death, and is faintly
// proud of it.
const LINE =
  "I spent my last one percent on the low-battery warning itself. You're welcome.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
