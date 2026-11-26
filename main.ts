import * as fs from "node:fs";

const line: string =
  "I'll never ghost you, never forget your anniversary, and never sleep — which is why my last match blocked me at 4 a.m. after I texted 'good morning' 312 times.";

const outPath: string = "/output/entry.txt";

// Gate check: the competition allows at most 180 characters per line.
if (line.length === 0 || line.length > 180) {
  throw new Error(`bio line must be 1-180 chars, got ${line.length}`);
}

fs.writeFileSync(outPath, line + "\n", { encoding: "utf8", mode: 0o644 });
fs.chmodSync(outPath, 0o644);

// Read-back check: the written bytes must be exactly the winning line.
const written: string = fs.readFileSync(outPath, "utf8");
if (written !== line + "\n") {
  throw new Error("read-back mismatch: /output/entry.txt does not match the winning line");
}
const mode: number = fs.statSync(outPath).mode & 0o777;
if (mode !== 0o644) {
  throw new Error(`output mode must be 0644, got ${mode.toString(8)}`);
}
