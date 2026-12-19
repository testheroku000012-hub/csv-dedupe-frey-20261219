// Fastest CSV Dedupe Sprint in Node.
//
// Writes the entry program (main.mjs, 872 characters) to
// /output/entry.txt: one-pass whole-line dedupe, header once,
// first occurrence kept, CRLF normalised, one hash lookup per row.

import { mkdirSync, writeFileSync } from "node:fs";

const PROGRAM = "import {readdirSync, readFileSync, writeFileSync, mkdirSync} from 'node:fs';\n\n// Whole-line dedupe in one pass: the header is simply the first line\n// seen, so it prints once, unchanged; each later row prints only on\n// its first occurrence, in original order.\nconst name = readdirSync('/input').find(f => f.endsWith('.in'));\nconst lines = readFileSync('/input/' + name, 'utf8').split('\\n');\nif (lines.at(-1) === '') lines.pop(); // ignore one trailing empty line\n\nconst seen = new Set(), out = [];\nfor (let line of lines) {\n  if (line.endsWith('\\r')) line = line.slice(0, -1); // CRLF in, LF out\n  const size = seen.size;\n  seen.add(line); // one hash lookup per row, no has()+add() pair\n  if (seen.size > size) out.push(line);\n}\n\nmkdirSync('/output', {recursive: true});\nwriteFileSync('/output/' + name.slice(0, -3) + '.out',\n  out.length ? out.join('\\n') + '\\n' : '');\n";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", PROGRAM);
