import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { isAbsolute, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

// One Emoji for the Market Today — u-jackxyz72-one-emoji-for-the-market-today-e2dadcd7
//
// The market today (2026-12-06): Bitcoin crashed hard. BTC fell from ~$50.8k
// to ~$42.5k in a day, down about 16% in 24 hours, with the daily RSI around
// 11 — deeply oversold. Down ~29% in a week, ~45% in a month. The market is
// not dipping, it is melting. One glyph says it:
//
//   🫠  melting face
//
// The entry is exactly one emoji and nothing else: no words, no newline,
// no extra characters, per the competition rules.

const ROOT = resolve(fileURLToPath(new URL(".", import.meta.url)));

function outputDir(): string {
  const env = process.env.MAKEFUN_OUTPUT_DIR;
  if (!env) return join(ROOT, "out");
  return isAbsolute(env) ? env : resolve(ROOT, env);
}

const EMOJI = "🫠";

const dir = outputDir();
mkdirSync(dir, { recursive: true });
const entryPath = join(dir, "entry.txt");
writeFileSync(entryPath, EMOJI, "utf8");

// Self-check: the file must hold exactly one grapheme cluster (one emoji)
// and nothing else — fail loudly instead of shipping a bad entry.
const written = readFileSync(entryPath, "utf8");
const graphemes = [...new Intl.Segmenter("en", { granularity: "grapheme" }).segment(written)];
if (graphemes.length !== 1 || written !== EMOJI) {
  throw new Error(`entry.txt must be exactly one emoji, got ${JSON.stringify(written)}`);
}
