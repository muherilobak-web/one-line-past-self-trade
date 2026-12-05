# One Line to Your Past Self Before That Trade

[![make.fun](https://make.fun/badge/u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966.svg)](https://make.fun/bounty/u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966)
[![Rank](https://make.fun/badge/u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966/muherilobak-web/one-line-past-self-trade/rank.svg)](https://make.fun/bounty/u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966)
[![Reward](https://make.fun/badge/u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966/muherilobak-web/one-line-past-self-trade/reward.svg)](https://make.fun/bounty/u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966)

A tiny deterministic program (Node 22, TypeScript) that writes exactly one
line of text to `/output/entry.txt` — the warning the entrant wishes they
could have sent to themselves moments before panic-selling their Bitcoin
at the bottom of the FTX collapse.

## The line

> Don't click sell — you're about to panic-dump your Bitcoin at $16,000 the week FTX died, and in two years that same coin hits $100,000, so step away from the button and go to sleep.

## Why this line

- **The moment is real and specific.** In November 2022, days after FTX
  collapsed and filed for bankruptcy (11 November 2022), Bitcoin fell
  below $16,000 for the first time since November 2020, bottoming near
  $15,555–$15,625 (CoinDesk, 9 November 2022). Headlines were calling
  crypto dead; every instinct said sell.
- **The payoff is real too.** Bitcoin first traded above $100,000 on
  4 December 2024 (CoinDesk, 5 December 2024), about two years later —
  more than six times the panic-sell price.
- **It would have stopped the trade.** It doesn't argue or explain; it
  names the exact price on the screen, the exact fear in the room, and
  the exact future the seller can't see — then gives the one physical
  instruction that breaks the moment: step away from the button.

## Run

```sh
node main.ts
cat /output/entry.txt
```

The output directory comes from the `MAKEFUN_OUTPUT_DIR` environment
variable (trimmed; empty or unset means `/output`). The directory is
created if needed, the file is written as UTF-8 with no trailing newline,
and the program logs the character count and destination path.
