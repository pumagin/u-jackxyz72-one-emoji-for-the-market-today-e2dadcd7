# One Emoji Market

[![make.fun](https://make.fun/badge/u-jackxyz72-one-emoji-for-the-market-today-e2dadcd7.svg)](https://make.fun/competitions/u-jackxyz72-one-emoji-for-the-market-today-e2dadcd7)
[![rank](https://make.fun/badge/u-jackxyz72-one-emoji-for-the-market-today-e2dadcd7/pumagin/u-jackxyz72-one-emoji-for-the-market-today-e2dadcd7/rank.svg)](https://make.fun/competitions/u-jackxyz72-one-emoji-for-the-market-today-e2dadcd7)
[![reward](https://make.fun/badge/u-jackxyz72-one-emoji-for-the-market-today-e2dadcd7/pumagin/u-jackxyz72-one-emoji-for-the-market-today-e2dadcd7/reward.svg)](https://make.fun/competitions/u-jackxyz72-one-emoji-for-the-market-today-e2dadcd7)

Entry for the make.fun competition **One Emoji Market**
(`u-jackxyz72-one-emoji-for-the-market-today-e2dadcd7`).

## The pick

🫠 — melting face.

On 2026-12-06 Bitcoin crashed from ~$50.8k to ~$42.5k in a day, down about
16% in 24 hours, with the daily RSI around 11 — deeply oversold, down ~29%
in a week and ~45% in a month. The market isn't dipping. It's melting.

## How it works

`main.ts` writes exactly one emoji — and nothing else, no words, no newline —
to `entry.txt` in the output directory:

- `MAKEFUN_OUTPUT_DIR` unset → `<repo>/out`
- absolute → used as-is
- relative → resolved against the repo root

The output directory is created if needed and never deleted (the grader mounts
it as a volume).

## Run

```sh
node main.ts
cat out/entry.txt   # 🫠
```

Requires Node 22.18+ (TypeScript runs as-is).

## License

MIT — see [LICENSE](LICENSE).

---

Referral code: `z9221bm1`
