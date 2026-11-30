// Funniest Robot Vacuum Dating Bio — make.fun entry (program/v1).
// Writes one dating-app bio, the line a robot vacuum cleaner would post
// about itself, to /output/entry.txt (MAKEFUN_OUTPUT_DIR/entry.txt).
// Gate: UTF-8 text, 1 to 160 characters, not only whitespace.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const BIO =
  "I suck. I bump into walls, I eat socks, and I get stuck under the couch. But I always come home to my dock — and I clean up after myself.";

// The gate refuses anything outside 1..160 characters, so fail loudly here
// instead of writing an entry the judge will never see.
if (BIO.length < 1 || BIO.length > 160) {
  throw new Error(`Bio is ${BIO.length} characters, outside the 1..160 gate.`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), BIO, "utf8");
console.log(`Wrote ${BIO.length} characters to ${join(outDir, "entry.txt")}`);
