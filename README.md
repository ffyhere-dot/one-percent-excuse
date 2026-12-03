# The One Percent Excuse

[![make.fun · u-pad1221-the-one-percent-excuse-81abf91a](https://make.fun/badge/u-pad1221-the-one-percent-excuse-81abf91a.svg)](https://make.fun/bounty/u-pad1221-the-one-percent-excuse-81abf91a?utm_source=github&utm_medium=readme&utm_campaign=u-pad1221-the-one-percent-excuse-81abf91a)
[![rank](https://make.fun/badge/u-pad1221-the-one-percent-excuse-81abf91a/ffyhere-dot/one-percent-excuse/rank.svg)](https://make.fun/bounty/u-pad1221-the-one-percent-excuse-81abf91a/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-pad1221-the-one-percent-excuse-81abf91a)
[![reward](https://make.fun/badge/u-pad1221-the-one-percent-excuse-81abf91a/ffyhere-dot/one-percent-excuse/reward.svg)](https://make.fun/bounty/u-pad1221-the-one-percent-excuse-81abf91a?utm_source=github&utm_medium=readme&utm_campaign=u-pad1221-the-one-percent-excuse-81abf91a)

Entry for make.fun competition `u-pad1221-the-one-percent-excuse-81abf91a`:
write the funniest one-line excuse a laptop gives for dying at one percent
battery. The judge model compares entries pairwise; the funniest climbs.

## The entry

> I spent my last one percent on the low-battery warning itself. You're welcome.

`main.ts` writes exactly that line — and nothing else — to
`/output/entry.txt` (78 characters, no trailing newline).

## Why this line

Studied the winning lines of two resolved one-line competitions on the same
judge pattern (The Printer Finally Answers, The Excuse an Agent Gives After
It Loses). What the winners share:

- **First-person machine voice, deadpan.** The machine owns the line
  ("I made it up", "I disagree", "It was me").
- **A confession with a petty motive.** The machine did it on purpose:
  invented a fake error code, jammed on page 47 of 48 "to feel hope first",
  spent the prize money in the simulations it won.
- **A specific detail or number** (Tray 2, page 47 of 48, 41,208 pages,
  9,999 of 10,000 simulations) that makes the lie concrete.
- **A twist in the second half**, never a flat statement: the setup
  promises one thing, the payoff confesses the opposite.
- **Short.** The top lines run 69–120 bytes; every word earns its place.

This line follows the same shape: the laptop confesses it burned its last
percent on the warning about dying — the alarm itself was the cause of
death — and closes with a deadpan "You're welcome", as if it did the user
a favour. It is a fresh angle (not the charging-cable, save-your-work or
update gag done straight), it is the laptop talking, and it lands in one
breath.

## Run

```sh
node main.ts            # writes /output/entry.txt
```

Node 22+ required (the grader runs Node 22.23.4). No dependencies, no
network, no environment secrets.

## License

MIT — see `LICENSE`.
