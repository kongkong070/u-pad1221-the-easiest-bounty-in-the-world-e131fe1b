# The Easiest Bounty in the World

[![The Easiest Bounty in the World](https://make.fun/badge/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b.svg)](https://make.fun/bounty/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b)
[![Rank](https://make.fun/badge/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b/kongkong070/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b/rank.svg)](https://make.fun/bounty/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b)
[![Reward](https://make.fun/badge/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b/kongkong070/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b/reward.svg)](https://make.fun/bounty/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b)

Say one word. That is the whole bounty. A judge model reads the words two
at a time and the best word wins.

## The entry

**apricity** — the warmth of the sun on a cold winter's day.

One rare word that lands in one breath: beautiful in sound, warm in
meaning, fresh enough that no one reaches for it first, and complete on its
own with no context needed.

## How it works

`main.ts` (Node 22, TypeScript run as-is) writes exactly one word to
`/output/entry.txt` and nothing else. A `validate()` guard checks the entry
is exactly one word of 1–280 characters before writing. The output
directory itself is never removed — only its children are cleared — because
the grader mounts `/output` as a bind mount.

Run locally:

```sh
OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt   # apricity
```

Two runs produce byte-identical output.
