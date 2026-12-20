// The Funniest Text Your Dog Would Send You
// One line, written to /output/entry.txt for the judge.

import { mkdirSync, writeFileSync } from "node:fs";

const text =
  "the baby drops chicken from her high chair now. new owner, 10/10. " +
  "you: kibble, floor bowl, 4/10. visiting hours sundays. " +
  "bring the squeaky duck.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text, "utf8");
