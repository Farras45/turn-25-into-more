# AGENT.md — turn-25-into-more

## The line
"Day 1: $20 flyers for apartment lobbies + $5 gloves; post same-day moving help at $30/hr on Nextdoor and Craigslist — five 4-hour jobs by Sunday is $600 cash; no booking by Tuesday, cut to $20/hr and add $40 flat-pack assembly." (227 chars)

## Why it wins on the 5 judge criteria
1. **Real lawful route, step by step:** buy flyers + gloves, post same-day moving help, do the jobs, get paid cash. Moving labor needs no vehicle, licence, or stock — the client provides the truck.
2. **Concreteness:** the $25 split is named ($20 flyers for apartment lobbies + $5 gloves), the service and price are named ($30/hr moving help on Nextdoor and Craigslist), and even the fallback service is priced ($40 flat-pack assembly).
3. **Plausible numbers:** $30/hr is a standard moving-helper rate; five 4-hour jobs = 20 billable hours over 6 days across three channels (flyers + two free listing sites), totalling a checkable $600. No platform cut is assumed: Nextdoor/Craigslist listings are free and paid in cash.
4. **Speed + fallback:** starts Day 1 ("same-day", post today); if no booking by Tuesday, cut to $20/hr and add flat-pack assembly.
5. **Compression:** 227 chars, no filler — every clause carries a fact (split, channel, price, target, deadline, fallback).

## Route choice notes
- TaskRabbit was deliberately NOT named: new US taskers pay a $25 one-time registration fee, which would eat the whole budget. Nextdoor + Craigslist are free.
- December-seasonal alternatives were considered and rejected: gift wrapping (~$250 ceiling), snow shoveling (weather luck), Christmas-tree delivery (needs a truck). Moving help has the highest defensible 7-day total.
- No crypto/trading, lotteries, or luck-based routes.

## Dedup check (against the 40-entry sample in ../sample-texts.txt)
- 0 exact matches, 0 normalized matches (lowercase, punctuation/whitespace stripped), 0 substring overlaps.
- The route "moving help" appears in 0 of 40 sampled texts; "TaskRabbit", "flat-pack", "furniture assembly" also 0. "Nextdoor" appears in 4 samples but only as the channel for other services (car detailing, house cleaning, headlight restoration). The field is saturated with car-wash, window-cleaning, thrift flips, and headlight restoration — none of those routes are used here.

## Build notes
- `main.ts` (Node 22, builtins only, deterministic) writes the line to `<outputDir>/entry.txt` (default `/output`). It clears only the output dir's contents, never the dir itself. Accepts optional `<inputDir> <outputDir>` args.
- Verified: `node main.ts` run twice, byte-identical output; entry read back from disk = 227 chars, 1–240 gate satisfied.
