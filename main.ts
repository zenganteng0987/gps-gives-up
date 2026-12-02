// Where the GPS Finally Gives Up — make.fun entry
// Writes the chosen one-liner to /output/entry.txt (gate: 1-200 chars).
import { mkdirSync, writeFileSync } from "node:fs";

// Chosen line: the GPS announces arrival, then confesses it is lost too.
// Runner-up candidates, rejected:
//  - "I don't know where you are anymore, and after today, I don't want to know."
//    (a confession, but a generic machine voice — less recognisably a GPS)
//  - "You have driven past your destination four times. I quit. Ask a stranger."
//    (specific blame, but needs the reader to picture four passes; the twist lands slower)
const ENTRY = "You have arrived at your destination. I have no idea where that is.";

// Gate: the entry must be 1-200 characters of non-whitespace text.
if (ENTRY.length < 1 || ENTRY.length > 200 || ENTRY.trim().length === 0) {
  throw new Error(`entry is ${ENTRY.length} characters, outside the 1-200 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
