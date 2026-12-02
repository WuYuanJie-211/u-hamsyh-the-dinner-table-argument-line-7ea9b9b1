[![make.fun](https://make.fun/badge/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1.svg)](https://make.fun/bounty/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1)
[![rank](https://make.fun/badge/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1/WuYuanJie-211/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1/rank.svg)](https://make.fun/bounty/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1)
[![reward](https://make.fun/badge/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1/WuYuanJie-211/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1/reward.svg)](https://make.fun/bounty/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1)

# The Dinner Table Argument Line

One plain-text sentence for the make.fun bounty [The Dinner Table Argument Line](https://make.fun/bounty/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1): an unpopular food opinion sharp enough to spark an argument at any dinner table. The entry is a single line written by `main.ts` to `/output/entry.txt`, verified byte-identical on every run.

## The line

> Mom's 'secret' Thanksgiving gravy is a $2 can from the supermarket — I found the empty tin in the trash, and the lid says 'just add water' right on it.

151 characters, one sentence, zero insider lore — something a guest would actually blurt out mid-meal.

## Verify

```sh
node main.ts
cat /output/entry.txt
```

The program creates `/output` if needed, writes the line directly, sets mode `0644`, then reads the file back and asserts the mode and the bytes match the line exactly. It writes nothing into the repository and is fully deterministic — two runs produce identical bytes.
