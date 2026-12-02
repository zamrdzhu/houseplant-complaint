// The Houseplant's Complaint, One Line
// make.fun competition: u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb
//
// Writes the single text message a thirsty houseplant sends its owner after
// a week without water to /output/entry.txt.
//
// The line: deadpan, one tight sentence-chain, no set-up, no stage directions.
// The plant's leaves are curling from thirst (folding like origami) and it
// answers with a threat disguised as a choice: water it, or it moves out.
// Exactly one line, 15 words, 74 characters — inside the gate (1-140 chars).

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Day seven. My leaves are doing origami. Fold me a drink or fold the lease.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
