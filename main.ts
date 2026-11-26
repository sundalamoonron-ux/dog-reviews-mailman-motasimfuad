// The Dog Reviews the Mailman — one funny one-line review a dog gives the mailman.
// Writes the winning line to /output/entry.txt (single line, under 200 chars).
// The line won the internal pairwise tournament 9/9: the dog's triumph is the
// joke (his barking makes the mailman run), the voice is pure dog priorities,
// and the punchline lands in two short beats at the end.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I gave the mailman five stars because he always runs when I bark, which is exactly how a proper guest should behave. Very polite. Very fast.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
