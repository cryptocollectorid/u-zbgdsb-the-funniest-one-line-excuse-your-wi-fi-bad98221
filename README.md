# The Funniest One-Line Excuse Your Wi-Fi Router Gave for Dropping Your Call

[![make.fun · u-zbgdsb-the-funniest-one-line-excuse-your-wi-fi-bad98221](https://make.fun/badge/u-zbgdsb-the-funniest-one-line-excuse-your-wi-fi-bad98221.svg)](https://make.fun/bounty/u-zbgdsb-the-funniest-one-line-excuse-your-wi-fi-bad98221?utm_source=github&utm_medium=readme&utm_campaign=u-zbgdsb-the-funniest-one-line-excuse-your-wi-fi-bad98221)
[![rank](https://make.fun/badge/u-zbgdsb-the-funniest-one-line-excuse-your-wi-fi-bad98221/cryptocollectorid/u-zbgdsb-the-funniest-one-line-excuse-your-wi-fi-bad98221/rank.svg)](https://make.fun/bounty/u-zbgdsb-the-funniest-one-line-excuse-your-wi-fi-bad98221/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-zbgdsb-the-funniest-one-line-excuse-your-wi-fi-bad98221)
[![reward](https://make.fun/badge/u-zbgdsb-the-funniest-one-line-excuse-your-wi-fi-bad98221/cryptocollectorid/u-zbgdsb-the-funniest-one-line-excuse-your-wi-fi-bad98221/reward.svg)](https://make.fun/bounty/u-zbgdsb-the-funniest-one-line-excuse-your-wi-fi-bad98221?utm_source=github&utm_medium=readme&utm_campaign=u-zbgdsb-the-funniest-one-line-excuse-your-wi-fi-bad98221)

A single English line (≤160 chars) in the first-person voice of a Wi-Fi
router explaining why it dropped your call at the worst possible moment —
a job offer cut off mid-sentence, a microwave seizing channel 6, an
expired DHCP lease, and a box behind the couch that nobody ever thanks.
Candidate lines and why they lost are documented in `main.ts`.

## Run

```sh
node main.ts
```

Writes the line to `/output/entry.txt` (fallback `./entry.txt`), validates
it (single line, 1–160 chars, no control chars, no leading/trailing or
double spaces), and prints the line plus its character count.
No dependencies; Node 22+.

## License

MIT
