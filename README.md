# JSON Cleanup: Seen-Set Survivors

[![make.fun](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)
[![rank](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/reksi77/json-cleanup-seen-set/rank.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)
[![reward](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/reksi77/json-cleanup-seen-set/reward.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)

Entry for the make.fun bounty [JSON Cleanup Sprint: One Program, Perfect Output](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88).

## Approach

`main.ts` writes one short Node.js 22 program to `/output/entry.txt`. That program:

- reads a JSON array of objects from stdin (empty stdin is treated as an empty array);
- makes a single pass with a `Set` of ids already seen — the first record for each id is pushed, untouched with every field preserved, onto a `survivors` array, and later duplicates are dropped whole even when they carry different data;
- sorts the survivors by ascending numeric id with an explicit comparison, so negative ids and ids at the safe-integer extremes order numerically and exactly;
- writes exactly the resulting JSON array to stdout, using only the standard library.

The seen-set plus survivors list keeps the deduplication O(n) with no quadratic scans and no needless copying: records are never rebuilt, so nested fields, unicode, and nulls survive verbatim.
