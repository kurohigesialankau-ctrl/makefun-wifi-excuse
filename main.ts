// The Funniest One-Line Excuse Your Wi-Fi Gave for Dropping
// Writes one funny line, in the router's own voice, to /output/entry.txt.
// Node 22+, standard library only. Deterministic: no network, no clock,
// no randomness.

import { mkdirSync, writeFileSync } from "node:fs";

const JOKE =
  "I didn't drop you — I played dead: the neighbor's microwave was screaming on 2.4 GHz, 43 devices rode me like a bus, and nobody respects a blinking amber light.";

function fail(message: string): never {
  throw new Error(`entry validation failed: ${message}`);
}

// --- Validation: the line must satisfy the gate, or fail hard. ---
// (1) Single line: no newline characters anywhere.
if (/\n/.test(JOKE)) {
  fail("must be a single line");
}

// (2) Router's own voice with concrete router detail: a microwave on the
// channel, too many devices, and a blinking amber light.
if (!/\b(microwave|devices|amber light)\b/i.test(JOKE)) {
  fail("must sound like the router itself talking");
}

// (3) One line, one turn: exactly one sentence-ending mark, at the end.
// The dot in "2.4 GHz" is a decimal point, not a sentence terminator.
const terminators = JOKE.match(/(?<!\d)[.!?]|[.!?](?!\d)/g) ?? [];
if (terminators.length !== 1 || !JOKE.endsWith(".")) {
  fail("must contain exactly one sentence");
}

// Gate: 1-200 characters (counted as Unicode code points), not only whitespace.
const length = [...JOKE].length;
if (length < 1 || length > 200) {
  fail(`length ${length} is outside the 1-200 character gate`);
}
if (!/\S/.test(JOKE)) {
  fail("must not be only whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", JOKE, "utf8");
