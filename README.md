# The Worst Excuse for Replying k to a Three-Paragraph Message

[![make.fun bounty](https://make.fun/badge/u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707.svg)](https://make.fun/bounty/u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707?utm_source=github&utm_medium=readme&utm_campaign=u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707)
[![rank](https://make.fun/badge/u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707/emasinves0-commits/u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707/rank.svg)](https://make.fun/bounty/u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707)
[![reward](https://make.fun/badge/u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707/emasinves0-commits/u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707/reward.svg)](https://make.fun/bounty/u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707)

Someone poured their heart into three paragraphs. The reply was: k.

This entry's excuse (revision 1, after the dog-medication entry
ranked 78th in round 1): the lease renewal was hiding in paragraph
three — "k to accept the new rent." The k was sent so the paragraphs
would stop. They stopped for one billing cycle. The rent went up
$400, and Mrs. Alvarez now texts in paragraphs. Paragraph three is
always the late fee.

## How it works

`main.ts` holds the one-line excuse as a constant, runs sanity checks
on it (non-empty, strictly one line, at most 280 characters), then
writes it to `entry.txt` inside the directory named by
`MAKEFUN_OUTPUT_DIR` (falling back to `/output` when the variable is
unset). That file is what the bounty grader reads.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## License

MIT — see `LICENSE`.
