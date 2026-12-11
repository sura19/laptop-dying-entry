// The Funniest One-Line Thing Your Laptop Said Before Dying — make.fun entry.
// A Node 22 program (stdlib only, no network) that writes one line to
// /output/entry.txt. The line is the entry: a dying laptop's last words.
// It ignores stdin and the environment.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const OUT_DIR = "/output";
const OUT_FILE = OUT_DIR + "/entry.txt";

// The one line, exactly 53 characters, no trailing newline.
const LINE = "Are you still watching? Yes, Netflix. At 1%. Goodbye.";

// The sealed scorer only judges /output/entry.txt when it is UTF-8 text
// of 1 to 120 characters and not only white space, so the program checks
// the same gate itself and refuses to leave an invalid entry behind
// instead of silently producing one that can never be judged.
if (LINE.length < 1 || LINE.length > 120 || LINE.trim().length === 0) {
  throw new Error("entry line fails the 1-120 character gate");
}

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_FILE, LINE, "utf8");

// Verify the file on disk is byte-for-byte the line we meant to write.
if (readFileSync(OUT_FILE, "utf8") !== LINE) {
  throw new Error("output entry.txt does not match the entry line");
}
