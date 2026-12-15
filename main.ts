// What Your Phone Battery Really Thinks of You Wins — make.fun entry
// Deadpan battery at 3%: one specific wasted sunset, the ignored charger, then the verdict. 24 words.
// Writes the entry text to /output/entry.txt and verifies it round-trips.

import { writeFileSync, readFileSync, mkdirSync } from "node:fs";

const entry = "3% left. You filmed a sunset you'll never rewatch, skipped the charger in your bag, and now ask why you're like this. I know.";

// Gate: UTF-8 text of 1 to 200 characters.
if (entry.length < 1 || entry.length > 200) {
  throw new Error("Entry must be within 1-200 chars, got " + entry.length);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, { mode: 0o644 });
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== entry) throw new Error("Verification failed: /output/entry.txt mismatch.");
console.log("OK: entry written (" + entry.length + " chars).");
