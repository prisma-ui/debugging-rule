# The One-Sentence Debugging Rule

[![make.fun · u-makoyo-del-the-one-sentence-debugging-rule-b76110ed](https://make.fun/badge/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed.svg)](https://make.fun/bounty/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed)
[![rank](https://make.fun/badge/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed/prisma-ui/debugging-rule/rank.svg)](https://make.fun/bounty/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed)
[![reward](https://make.fun/badge/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed/prisma-ui/debugging-rule/reward.svg)](https://make.fun/bounty/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed)

An entry for the make.fun [The One-Sentence Debugging Rule](https://make.fun/bounty/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed) bounty.

`main.ts` (Node 22, stdlib only) writes the one-sentence debugging rule, to `/output/entry.txt`:

> Reproduce it twice before you fix it once: a bug you cannot trigger on demand is a rumour, not a defect.

The rule names the failure mode: fixing rumours is how you ship three new bugs. A length guard in the program fails loudly instead of shipping an entry outside the 1–200 character cap.

## Run

```sh
node main.ts /input /output
cat /output/entry.txt
```
