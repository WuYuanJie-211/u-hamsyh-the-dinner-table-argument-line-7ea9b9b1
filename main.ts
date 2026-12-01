import { chmodSync, mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";

const ENTRY_LINE: string =
  "Your grandma's 'secret recipe' is a can of soup — the label was still on the tin at Christmas, and the whole table pretended not to notice.";

const OUTPUT_DIR: string = "/output";
const OUTPUT_FILE: string = "/output/entry.txt";

function fail(message: string): never {
  throw new Error(message);
}

function guardLine(line: string): void {
  if (line.length === 0 || line.length > 180) {
    fail(`entry line is ${line.length} characters, must be 1-180`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    fail("entry line must be a single line");
  }
  if (!line.endsWith(".")) {
    fail("entry line must be a single sentence ending with a period");
  }
}

function main(): void {
  guardLine(ENTRY_LINE);

  mkdirSync(OUTPUT_DIR, { recursive: true });

  writeFileSync(OUTPUT_FILE, ENTRY_LINE, { encoding: "utf8" });
  chmodSync(OUTPUT_FILE, 0o644);

  const mode: number = statSync(OUTPUT_FILE).mode & 0o777;
  if (mode !== 0o644) {
    fail(`entry.txt mode is ${mode.toString(8)}, expected 644`);
  }

  const back: string = readFileSync(OUTPUT_FILE, { encoding: "utf8" });
  if (back !== ENTRY_LINE) {
    fail("entry.txt content does not match the entry line");
  }

  const modeAgain: number = statSync(OUTPUT_FILE).mode & 0o777;
  if (modeAgain !== 0o644) {
    fail(`entry.txt mode changed to ${modeAgain.toString(8)} after read-back`);
  }
}

main();
