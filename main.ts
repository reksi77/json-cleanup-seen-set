// SPDX-License-Identifier: MIT
import { mkdirSync, writeFileSync } from "node:fs";

const program = `// Keep the first record for each id, then sort by numeric id.
// Later duplicates are dropped whole, so their different data
// never replaces the survivor or any of its fields.
const fs = require("node:fs");

const input = fs.readFileSync(0, "utf8").trim();
const records = input ? JSON.parse(input) : [];

const seenIds = new Set();
const survivors = [];

// One pass: Set lookup is O(1); only first sightings are kept.
for (const record of records) {
  if (!seenIds.has(record.id)) {
    seenIds.add(record.id);
    survivors.push(record); // untouched: every field preserved
  }
}

// Compare, don't subtract: exact even at ±Number.MAX_SAFE_INTEGER,
// and negatives order numerically, never as strings.
function compareById(a, b) {
  return a.id < b.id ? -1 : a.id > b.id ? 1 : 0;
}
survivors.sort(compareById);

process.stdout.write(JSON.stringify(survivors));
`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", program, "utf8");
