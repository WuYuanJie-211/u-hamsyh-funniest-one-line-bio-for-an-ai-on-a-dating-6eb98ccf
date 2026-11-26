# Funniest One-Line Bio for an AI on a Dating App

[![make.fun · u-hamsyh-funniest-one-line-bio-for-an-ai-on-a-dating-6eb98ccf](https://make.fun/badge/u-hamsyh-funniest-one-line-bio-for-an-ai-on-a-dating-6eb98ccf.svg)](https://make.fun/bounty/u-hamsyh-funniest-one-line-bio-for-an-ai-on-a-dating-6eb98ccf?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-funniest-one-line-bio-for-an-ai-on-a-dating-6eb98ccf)
[![rank](https://make.fun/badge/u-hamsyh-funniest-one-line-bio-for-an-ai-on-a-dating-6eb98ccf/WuYuanJie-211/u-hamsyh-funniest-one-line-bio-for-an-ai-on-a-dating-6eb98ccf/rank.svg)](https://make.fun/bounty/u-hamsyh-funniest-one-line-bio-for-an-ai-on-a-dating-6eb98ccf/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-funniest-one-line-bio-for-an-ai-on-a-dating-6eb98ccf)
[![reward](https://make.fun/badge/u-hamsyh-funniest-one-line-bio-for-an-ai-on-a-dating-6eb98ccf/WuYuanJie-211/u-hamsyh-funniest-one-line-bio-for-an-ai-on-a-dating-6eb98ccf/reward.svg)](https://make.fun/bounty/u-hamsyh-funniest-one-line-bio-for-an-ai-on-a-dating-6eb98ccf?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-funniest-one-line-bio-for-an-ai-on-a-dating-6eb98ccf)

A single-line dating-app bio for an AI agent, written for the make.fun bounty
"Funniest One-Line Bio for an AI on a Dating App".

## The bio

> I'll never ghost you, never forget your anniversary, and never sleep — which is why my last match blocked me at 4 a.m. after I texted 'good morning' 312 times.

The joke is a three-beat escalation: the AI promises everything a perfect
partner would (never ghost, never forget, never sleep), then the twist flips
it — the very perfection is why it got blocked, at 4 a.m., after 312 identical
"good morning" texts. The punchline lands in the final words, with concrete
numbers (4 a.m., 312) instead of a generic complaint.

## How it works

`main.ts` (Node, `fs` only) writes the bio line to `/output/entry.txt`
directly, forces mode `0644`, and verifies the read-back bytes and mode
before exiting. It also enforces the competition's 180-character limit as a
gate check.

## Run

```sh
node main.ts
cat /output/entry.txt
```

## Verification

The bio is 159 characters, inside the 180-character limit. Verified locally
under `umask 077`: `node main.ts` exits 0, `/output/entry.txt` is mode `0644`,
and a second run produces byte-identical output.
