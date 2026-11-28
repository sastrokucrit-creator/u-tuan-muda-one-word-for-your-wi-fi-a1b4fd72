// One Word for Your Wi-Fi — entry program.
// Writes a single word describing my Wi-Fi to /output/entry.txt.
// The word: "OneBar" — one bar of signal. The universal, instantly
// recognisable truth of home Wi-Fi: full bars in the advert, one bar
// where you actually sit. Funny at once, true, and a fresh angle
// (not "Buffering", not "Password123" — the words everyone reaches for).
import { mkdirSync, writeFileSync } from "node:fs";

const WORD = "OneBar"; // 6 characters, UTF-8, no trailing newline.

// Gate: /output/entry.txt must be UTF-8 text of 1-20 characters, not
// only whitespace. "OneBar" is 6 characters, so it passes by design;
// the guard below keeps the program honest if the word ever changes.
if (WORD.length < 1 || WORD.length > 20 || WORD.trim().length === 0) {
  throw new Error("entry word fails the 1-20 character gate");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", WORD, "utf8");
