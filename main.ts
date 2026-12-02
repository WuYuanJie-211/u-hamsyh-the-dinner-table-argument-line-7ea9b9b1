import { chmodSync, mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";

const LINE: string =
  "Mom's 'secret' Thanksgiving gravy is a $2 can from the supermarket — I found the empty tin in the trash, and the lid says 'just add water' right on it.";

const OUT_DIR: string = "/output";
const OUT_PATH: string = "/output/entry.txt";
const MAX_LEN: number = 180;

function checkLine(line: string): void {
  if (line.length === 0 || line.length > MAX_LEN) {
    throw new Error(`line is ${line.length} chars, must be 1-${MAX_LEN}`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("line must be a single line");
  }
  const periods: number = (line.match(/\./g) ?? []).length;
  if (periods !== 1 || !line.endsWith(".")) {
    throw new Error("line must be exactly one sentence ending with a period");
  }
}

function main(): void {
  console.log(LINE);
  console.log(`chars: ${LINE.length} / ${MAX_LEN}`);
  if (LINE.length > MAX_LEN) {
    console.error(`entry over limit: ${LINE.length} chars > ${MAX_LEN}`);
    process.exit(1);
  }

  checkLine(LINE);

  mkdirSync(OUT_DIR, { recursive: true });
  writeFileSync(OUT_PATH, LINE, { encoding: "utf8" });
  chmodSync(OUT_PATH, 0o644);

  const written: string = readFileSync(OUT_PATH, { encoding: "utf8" });
  if (written !== LINE) {
    throw new Error("entry.txt content does not match the line");
  }
  const mode: number = statSync(OUT_PATH).mode & 0o777;
  if (mode !== 0o644) {
    throw new Error(`entry.txt mode is ${mode.toString(8)}, expected 644`);
  }
}

main();
