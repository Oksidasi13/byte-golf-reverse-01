// SPDX-License-Identifier: MIT
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const inDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const name = readdirSync(inDir).find((f) => f.endsWith(".in"));
const text = readFileSync(join(inDir, name), "utf8");

let answer = "";
if (text !== "") {
  const lines = text.split("\n");
  if (text.endsWith("\n")) lines.pop();
  answer = lines.map((l) => [...l].reverse().join("")).join("\n") + "\n";
}

writeFileSync(join(outDir, name.slice(0, -3) + ".out"), answer);
