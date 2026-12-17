---
title: Auto-copy
description: Copy a trader's new trades automatically, inside the limits you set.
---

Auto-copy copies a trader's new trades for you, inside the limits you set. It is for ticket holders only. You can auto-copy several traders at once.

Auto-copy copies both ticket trades and token trades of the creators whose tickets you hold.

## Before you start

You set the size, a daily budget and your limits. Then you tick **I understand and want to auto-copy** the trader. You tick it again after every change.

:::caution[Know the risks]
A copy is your own trade at the price at that moment. If the trader's trade is later dropped from the chain, your copy stays. On a ticket with few holders, the trader can trade just before and just after your copy.
:::

## Size

**Ticket buys**

- **Same as the trader** (default): the same number of tickets.
- **Fixed tickets**: at least 0.01, in steps of 0.01.

If the full amount does not fit your limits or your budget, the copy buys the largest amount that fits. Below 0.01 ticket, the copy is skipped.

**Token buys**

- **Fixed amount**: $25 by default, at least $1.
- **Ratio**: the same share of your wallet as the trader's trade was of theirs.

A ticket copy never spends more than the trader spent on that trade. All ticket copies of one trade together, from every follower, spend at most twice what the trader spent.

## Daily budget

The daily budget is $200 by default. Choose one budget for everyone you copy (**Shared**) or one budget for each trader (**Per person**).

- Only buys count toward the budget. Sells, take-profit and stop-loss always run.
- The budget resets at 00:00 UTC.
- When the budget is used up, auto-copy pauses and you get a notification.

This budget is separate from your [auto-sign budget](/docs/accounts/#auto-sign).

## Limits and exits

| Setting | Default | Options |
| --- | --- | --- |
| Daily loss stop (per trader) | −15% | 1–100% |
| Max slippage | 1% | 0.5, 1, 2% |
| Token price impact limit | 3% | 1, 3, 5% |
| Ticket price impact limit | Off | Off, 1, 3, 5% |
| Take-profit | +50% | Off, +25, +50, +100% |
| Stop-loss | −20% | Off, −10, −20, −30% |

**Copy the trader's sells** is on by default: when the trader sells, your copy sells too. You can also sell your copied positions yourself.

**Skip unverified tokens and tokens younger than 24h** is on by default. You can also choose to copy tokens only.

## Timing

A copy starts as soon as the trader's trade is in a block and succeeded. It does not wait for the trade to be final. The price is quoted again, and the copy is skipped if it breaks your limits. A trade that cannot be copied within 90 seconds is skipped.

## Pause and stop

The status card has **Pause**, **Edit** and **Stop**.

- **Pause** stops new copies. Take-profit and stop-loss keep running.
- **Stop** works at once. You can undo it for a few seconds.
- Auto-copy turns off by itself when you no longer hold the trader's ticket.

Every auto-copied trade is marked and sends you a notification. The full history (copied, skipped, failed) is in **Settings › Auto-copy**.

Arkhestra can switch auto-copy off for everyone, for example during an incident. Your settings are kept.

## Networks

Auto-copy works on EVM networks and on Solana. On Solana it copies token trades; tickets are on Robinhood Chain only.

- A Solana copy uses your Arkhestra wallet and the Solana auto-sign limits: at most 1.5 SOL per trade, inside the 2.5 SOL budget.
- A Solana copy never spends more than the trader spent on that trade.

:::caution[Testnet values]
Every EVM copy is capped at 0.06 ETH per trade. Defaults and limits can change before launch.
:::
