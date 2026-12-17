---
title: "How auto-copy works, and its limits"
description: "What you control in Arkhestra auto-copy, its built-in guards, how to stop it, and what it cannot do."
date: 2026-12-17
order: 5
---

Auto-copy repeats the trades of people whose tickets you hold, within limits you set. It copies both ticket and token trades. It currently runs on testnet.

## What you control

- **Size.** For tickets, the same number as the trader or a fixed number. For tokens, a fixed amount or a share of your balance.
- **Daily budget.** $200 by default, shared or per trader. Only buys count. It resets at 00:00 UTC.
- **Daily loss stop.** 15% per trader by default. Once reached, new buys from that trader stop until the reset.
- **Take-profit and stop-loss.** +50% and −20% by default. You can turn them off.
- **Slippage.** 1% by default.

## Built-in guards

- A ticket copy never spends more than the trader spent.
- All copies of one ticket trade together spend at most twice that amount.
- Unverified tokens and tokens younger than 24 hours are skipped by default.
- A trade that cannot be copied within 90 seconds is skipped.

## Stopping

**Pause** stops new copies but keeps take-profit and stop-loss running. **Stop** takes effect at once, and you can undo it for a few seconds. Auto-copy also turns off if you no longer hold the trader's ticket.

## What it cannot do

Auto-copy cannot make a trade profitable. Copies arrive after the original trade, so your price can be worse. Some trades are skipped, including exits, so your positions may not match the trader's. Limits reduce how much you can lose, but they do not remove the risk.

*This post is general information, not financial advice.*
