// SPDX-License-Identifier: MIT
// Bitcoin Price Tomorrow: One Number, One Reason
// Call for the Binance BTC/USDT daily close at 00:00 UTC on 2026-12-07.
//
// Context behind the number (researched 5 Dec 2026, ~23:00 WIB):
// Bitcoin crashed from ~$59k to a $50,855 low on 3 Dec, then capitulated
// again on 5 Dec to $41,541 — its lowest since January 2024 — flushing
// $3.7B of leveraged longs in 24h and driving RSI to 12. The bounce off
// that low reclaimed $42,000 and pushed toward $44,700, with the session
// high at $45,937.50 as the first resistance. With leverage flushed and
// the market extremely oversold, the dead-cat bounce grinds toward that
// session high over the next day, without enough strength to reclaim $50k.
// $45,750 sits just under the session high: a realistic close for a
// bounce that stalls at resistance.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Deterministic by design: the price is hardcoded, there is no network
// access, no randomness, and no dependence on the clock or the filesystem
// beyond the single output file. Every run writes identical bytes.

// The entry text: one exact price, one sentence of reasoning. Nothing else.
const ENTRY_TEXT =
  "$45,750. After the capitulation low flushed $3.7B of leveraged longs " +
  "and RSI hit 12, the oversold bounce retests the session high.";

// The grader runs the program with MAKEFUN_OUTPUT_DIR set; fall back to
// /output so `node main.ts` works the same way by hand.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outputPath = join(outputDir, "entry.txt");

// Write the entry exactly as-is: no trailing newline, no extra bytes.
mkdirSync(outputDir, { recursive: true });
writeFileSync(outputPath, ENTRY_TEXT, "utf8");
