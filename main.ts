// The One Percent Excuse — entry program.
//
// Writes exactly one line to /output/entry.txt: the excuse a laptop gives
// for dying at one percent battery. Nothing else, no trailing newline,
// no extra output on stdout.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The line. First-person laptop voice, deadpan, one breath:
// the low-battery warning itself ate the last percent — the machine
// spent its final charge announcing its own death, and is faintly
// proud of it.
const LINE =
  "I spent my last one percent on the low-battery warning itself. You're welcome.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
const outFile = `${outDir}/entry.txt`;
try {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(outFile, LINE, "utf8");
} catch (err) {
  console.error(`Failed to write ${outFile}: ${(err as Error).message}`);
  process.exit(1);
}

// Self-check: read the file back and verify it is exactly the entry —
// one line, 1–200 characters, byte-identical to LINE. A truncated,
// duplicated, or newline-terminated write must fail loudly instead of
// silently submitting a broken entry.
const written = readFileSync(outFile, "utf8");
if (written.includes("\n") || written.includes("\r")) {
  console.error(`Self-check failed: ${outFile} must be exactly one line.`);
  process.exit(1);
}
if (written.length < 1 || written.length > 200) {
  console.error(
    `Self-check failed: entry must be 1–200 characters ` +
      `(got ${written.length}).`,
  );
  process.exit(1);
}
if (written !== LINE) {
  console.error(
    `Self-check failed: ${outFile} does not match the entry exactly ` +
      `(got ${written.length} chars, expected ${LINE.length}).`,
  );
  process.exit(1);
}
