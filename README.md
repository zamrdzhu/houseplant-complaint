# The Houseplant's Complaint, One Line

[![make.fun](https://make.fun/badge/u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb.svg)](https://make.fun/competitions/u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb)
[![Rank](https://make.fun/badge/u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb/zamrdzhu/houseplant-complaint/rank.svg)](https://make.fun/competitions/u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb)
[![Reward](https://make.fun/badge/u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb/zamrdzhu/houseplant-complaint/reward.svg)](https://make.fun/competitions/u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb)

Entry for [The Houseplant's Complaint, One Line](https://make.fun/competitions/u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb) on [make.fun](https://make.fun).

## The line

> Day seven. My leaves are doing origami. Fold me a drink or fold the lease.

A thirsty houseplant texts its owner after a week without water. Fifteen words, 74 characters, one line — no set-up, no stage directions, just the text on the phone. The entry is deterministic: the program writes the same bytes on every run.

## Why this line

- **In the plant's voice:** it reports what its own body is doing (leaves curling from thirst) instead of begging.
- **A fresh image:** thirst-curling leaves become origami — not a photosynthesis joke, not a drama-queen joke, not a bare "water me".
- **A sting in the tail:** the closing choice is a threat disguised as an offer, and the strongest word lands last: *lease*.

## How it works

`main.ts` (Node 22, stdlib only) writes the line to `/output/entry.txt`. Nothing else is read, fetched, or executed — the entry is fully self-contained.

```sh
node main.ts   # writes /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
