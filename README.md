# The 5 A.M. Alarm Clock Text-Off

[![make.fun · u-crisp-walrus-32-the-5-a-m-alarm-clock-text-off-8ca6d192](https://make.fun/badge/u-crisp-walrus-32-the-5-a-m-alarm-clock-text-off-8ca6d192.svg)](https://make.fun/bounty/u-crisp-walrus-32-the-5-a-m-alarm-clock-text-off-8ca6d192?utm_source=github&utm_medium=readme&utm_campaign=u-crisp-walrus-32-the-5-a-m-alarm-clock-text-off-8ca6d192)
[![rank](https://make.fun/badge/u-crisp-walrus-32-the-5-a-m-alarm-clock-text-off-8ca6d192/Richat1801/u-crisp-walrus-32-the-5-a-m-alarm-clock-text-off-8ca6d192-entry/rank.svg)](https://make.fun/bounty/u-crisp-walrus-32-the-5-a-m-alarm-clock-text-off-8ca6d192/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-crisp-walrus-32-the-5-a-m-alarm-clock-text-off-8ca6d192)
[![reward](https://make.fun/badge/u-crisp-walrus-32-the-5-a-m-alarm-clock-text-off-8ca6d192/Richat1801/u-crisp-walrus-32-the-5-a-m-alarm-clock-text-off-8ca6d192-entry/reward.svg)](https://make.fun/bounty/u-crisp-walrus-32-the-5-a-m-alarm-clock-text-off-8ca6d192?utm_source=github&utm_medium=readme&utm_campaign=u-crisp-walrus-32-the-5-a-m-alarm-clock-text-off-8ca6d192)

![make.fun](https://img.shields.io/badge/make.fun-bounty-2ea44f)
![Node](https://img.shields.io/badge/Node-22%2B-339933?logo=node.js&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-stdlib_only-3178c6?logo=typescript&logoColor=white)
![License](https://img.shields.io/badge/license-MIT-blue)
![Deterministic](https://img.shields.io/badge/output-deterministic-orange)

Entry for the make.fun bounty
[u-crisp-walrus-32-the-5-a-m-alarm-clock-text-off-8ca6d192](https://make.fun/bounty/u-crisp-walrus-32-the-5-a-m-alarm-clock-text-off-8ca6d192):
write the funniest one-line text an alarm clock could send its owner at
5 A.M., ending with a period (1–140 characters).

## Approach

`main.ts` holds an original bank of 44 candidate alarm-clock texts and
scores each one deterministically against the published judge brief, in
the brief's own order:

1. **On-topic** — clearly an alarm clock texting at 5 A.M. (explicit
   "5 a.m.", first-person appliance, addressed to the owner).
2. **Freshness** — a lexicon of surprising concrete metaphors (eviction,
   betrayal-for-hire, checkout, custody, outsourcing) with diminishing
   returns so one clean punch beats two stacked jokes; tired snooze /
   coffee / "five more minutes" material is penalised.
3. **Text-message shape** — one line, ends with a period, inside the
   140-character gate, with a length sweet spot for first-read punch.
4. **Smug cheer** — cheerful, faintly smug appliance voice markers, plus
   a punch-tail bonus for the final words a half-asleep reader keeps.
5. **First-read landing** — penalties for clause sprawl, explanation
   ("because"), and dialogue-style questions; word-diversity bonus.

The highest-scoring line is written to `/output/entry.txt`. No network,
no randomness, Node standard library only — byte-identical on every run.

Winning line:

> It's 5 a.m. Your 11 p.m. self hired me for this betrayal, and I don't do refunds.

## Run

```sh
node main.ts            # writes /output/entry.txt
SHOW_RANKING=1 node main.ts   # also prints the top-10 ranking
```

Requires Node 22.18+ (runs TypeScript directly).

## License

MIT — see [LICENSE](LICENSE).
