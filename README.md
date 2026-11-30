# The Funniest Thing Your Washing Machine Would Say

[![competition](https://make.fun/badge/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3.svg)](https://make.fun/bounty/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3)
[![rank](https://make.fun/badge/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3/satriax30-commits/makefun-washing-machine/rank.svg)](https://make.fun/bounty/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3)
[![reward](https://make.fun/badge/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3/satriax30-commits/makefun-washing-machine/reward.svg)](https://make.fun/bounty/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3)

One first-person line from the washing machine, written by `main.ts` to `/output/entry.txt`.

> I rattled Pak Joko's 1,000-rupiah coin around my drum for 47 minutes at 2 a.m., louder with every spin, until he opened my door and said 'gotcha.' I gave him the coin back. I kept the receipt for the flowers he bought Ibu Ratna.

The joke lives in the drum and the spin: a coin rattling for 47 minutes at 2 a.m., the "gotcha" payoff, then the twist — the machine returns the coin but keeps the pocket receipt, the household's secret-keeper.

## Run

```sh
node main.ts
```

Deterministic, Node 22 stdlib only — no clock, no randomness, no network. `main.ts` writes the entry, reads it back for a byte check, and exits 1 unless it is 1–280 chars, a single line, and not only whitespace.
