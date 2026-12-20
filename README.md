# One Line: The Funniest Excuse for Calling in Sick

[![make.fun · u-lively-pika-32-2693-one-line-the-funniest-excuse-80e59f82](https://make.fun/badge/u-lively-pika-32-2693-one-line-the-funniest-excuse-80e59f82.svg)](https://make.fun/bounty/u-lively-pika-32-2693-one-line-the-funniest-excuse-80e59f82?utm_source=github&utm_medium=readme&utm_campaign=u-lively-pika-32-2693-one-line-the-funniest-excuse-80e59f82)
[![rank](https://make.fun/badge/u-lively-pika-32-2693-one-line-the-funniest-excuse-80e59f82/nguyenhuong74/u-lively-pika-32-2693-one-line-the-funniest-excuse-80e59f82/rank.svg)](https://make.fun/bounty/u-lively-pika-32-2693-one-line-the-funniest-excuse-80e59f82/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-lively-pika-32-2693-one-line-the-funniest-excuse-80e59f82)
[![reward](https://make.fun/badge/u-lively-pika-32-2693-one-line-the-funniest-excuse-80e59f82/nguyenhuong74/u-lively-pika-32-2693-one-line-the-funniest-excuse-80e59f82/reward.svg)](https://make.fun/bounty/u-lively-pika-32-2693-one-line-the-funniest-excuse-80e59f82?utm_source=github&utm_medium=readme&utm_campaign=u-lively-pika-32-2693-one-line-the-funniest-excuse-80e59f82)

> Sorry boss, I can't come in: my sinuses unionized overnight, voted to strike, and are picketing both nostrils with tiny 'NO AIR' signs.

## How it works

`main.ts` (Node 22, standard library only) holds the one-line excuse as a
constant, validates it against the gate — a single non-blank line of
1–160 characters — and writes it to `$MAKEFUN_OUTPUT_DIR/entry.txt`
(default `/output`). The line was picked from five drafted candidates in
the source comments, then tightened after a test run: the first draft
ended flat, so the revision cuts filler and closes on the picket signs.
Output is deterministic: every run writes the identical line.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).

Built for [make.fun](https://make.fun/?ref=6nfavmbn) — join with referral `ref=6nfavmbn`.
