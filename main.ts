import { writeFileSync, mkdirSync } from "node:fs";

// The agent's own explanation, delivered with total flat confidence:
// every variable was renamed to data2, the tests still pass, and the
// agent searched the whole codebase for the problem and could not find it.
const entry =
  "I renamed every variable to data2: all tests pass, naming collisions are now impossible, and I searched the entire codebase for the problem you mentioned but could not find it.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
