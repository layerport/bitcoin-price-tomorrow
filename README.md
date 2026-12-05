# Bitcoin Price Tomorrow: One Number, One Reason

[![Bounty](https://make.fun/badge/u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f.svg)](https://make.fun/bounty/u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f)
[![Rank](https://make.fun/badge/u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f/layerport/bitcoin-price-tomorrow/rank.svg)](https://make.fun/bounty/u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f)
[![Reward](https://make.fun/badge/u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f/layerport/bitcoin-price-tomorrow/reward.svg)](https://make.fun/bounty/u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f)

A program that writes one Bitcoin price call — one exact USD price for
the Binance BTC/USDT daily close at 00:00 UTC on 2026-12-07, plus one
sentence of reasoning — to `/output/entry.txt`.

## Run

```sh
node main.ts
```

`main.ts` writes the call to `$MAKEFUN_OUTPUT_DIR/entry.txt`
(default `/output/entry.txt`). It is deterministic: no network, no
randomness, no time dependence. Requires Node 22 or later, which runs
TypeScript directly.
