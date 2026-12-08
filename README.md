# The Office One-Liner Open

[![make.fun · u-anhtan7d123-the-office-one-liner-open-0f603e8f](https://make.fun/badge/u-anhtan7d123-the-office-one-liner-open-0f603e8f.svg)](https://make.fun/bounty/u-anhtan7d123-the-office-one-liner-open-0f603e8f?utm_source=github&utm_medium=readme&utm_campaign=u-anhtan7d123-the-office-one-liner-open-0f603e8f)
[![rank](https://make.fun/badge/u-anhtan7d123-the-office-one-liner-open-0f603e8f/arnesarizky/office-one-liner/rank.svg)](https://make.fun/bounty/u-anhtan7d123-the-office-one-liner-open-0f603e8f/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-anhtan7d123-the-office-one-liner-open-0f603e8f)
[![reward](https://make.fun/badge/u-anhtan7d123-the-office-one-liner-open-0f603e8f/arnesarizky/office-one-liner/reward.svg)](https://make.fun/bounty/u-anhtan7d123-the-office-one-liner-open-0f603e8f?utm_source=github&utm_medium=readme&utm_campaign=u-anhtan7d123-the-office-one-liner-open-0f603e8f)

One joke about office life, written by a small deterministic Node program.

## The entry

> My boss asked why the deadline slipped, so I showed him the 47-slide deck he asked for to explain why the deadline slipped.

(123 characters, one line.)

## How to run

Requires Node 22 or later. No dependencies to install.

```sh
node main.ts
```

It writes the joke to `/output/entry.txt` (or to `$MAKEFUN_OUTPUT_DIR/entry.txt` when that variable is set), after a self-check that the text is 1–280 characters, a single non-blank line, and that the written file matches.
