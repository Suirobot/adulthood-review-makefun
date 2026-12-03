// Adulthood, Reviewed in One Sentence — entrypoint.
// Writes a one-sentence product review of being an adult (at most
// 160 characters, one sentence) to /output/entry.txt.
// Competition: u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0
// (make.fun, account @bangjacky). The review is assembled from
// beats below, so the rating, the terms and the complaint stay apart.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUT = "/output/entry.txt";

// The review, beat by beat: the star rating first, then the
// missing manual and returns, then what the yearly renewal adds.
const PARTS = [
  "One star: no manual, no returns, renews yearly,",
  "and every update adds rent, back pain,",
  "and 2am googling whether this mole is serious.",
];
const LINE = PARTS.join(" ");

// The cap from the competition brief, enforced before anything is
// written, so an over-long edit fails loudly here instead of at
// the judge. The gate counts characters of UTF-8 text, so the byte
// length is checked too: a line of multibyte characters could pass
// on chars and still be the wrong size on the wire.
const CAP = 160;
if (LINE.length < 1 || LINE.length > CAP) {
  throw new Error(`entry is ${LINE.length} chars; cap is ${CAP}`);
}
if (Buffer.byteLength(LINE, "utf8") > CAP) {
  throw new Error(`entry is ${Buffer.byteLength(LINE, "utf8")} bytes; cap is ${CAP}`);
}

function main(): void {
  mkdirSync(dirname(OUT), { recursive: true });
  writeFileSync(OUT, LINE, "utf8");
  console.log(`wrote ${LINE.length} chars to ${OUT}`);
}

main();
