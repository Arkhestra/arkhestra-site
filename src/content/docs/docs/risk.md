---
title: Risk controls
description: Every limit you can set or that protects your trades, in one place.
---

Trading is risky, and you can lose money. These limits help you control how much you trade and at what price. They do not remove the risk.

:::caution[Testnet values]
The defaults and caps below are the current testnet settings. They can change before launch.
:::

## All limits

| Control | Applies to | Default | Options | What it does | More |
| --- | --- | --- | --- | --- | --- |
| Max slippage | Every trade | 1% | 0.5, 1, 2% | If the price moves past it before the trade lands, the trade fails and nothing is bought or sold. | [Tickets](/docs/tickets/#buying-and-selling) |
| Deadline | Every trade | Set by the app | — | A trade that is not included in time fails. | [Smart contracts](/docs/contracts/) |
| Price impact limit, tokens | Token swaps | 3% | 1, 3, 5% | A swap above the limit is refused. Lower the amount. | [The feed and posts](/docs/feed/#buying-from-a-post) |
| Price impact limit, tickets | Ticket trades | 3% | 1, 3, 5% | Warning only. It never blocks a ticket trade. | [Ticket pricing](/docs/pricing/#price-impact) |
| Per-trade cap | Auto-signed trades and copies | 0.06 ETH | — | No single trade can be larger. | [Auto-sign](/docs/auto-sign/) |
| Auto-sign budget | Auto-signed trades | 0.1 ETH | You choose | When it is used up, you confirm a new one. | [Auto-sign](/docs/auto-sign/) |
| Auto-copy daily budget | Auto-copy buys | $200 | You choose; shared or per trader | Auto-copy pauses when it is used up. Resets at 00:00 UTC. | [Auto-copy](/docs/auto-copy/#daily-budget) |
| Daily loss stop | Auto-copy, per trader | −15% | 1–100% | When the day's copies of that trader are down this much, new buys from them stop until 00:00 UTC. Sells, take-profit and stop-loss still run. | [Auto-copy](/docs/auto-copy/#limits-and-exits) |
| Take-profit | Auto-copied positions | +50% | Off, +25, +50, +100% | Sells the position at that gain. | [Auto-copy](/docs/auto-copy/#limits-and-exits) |
| Stop-loss | Auto-copied positions | −20% | Off, −10, −20, −30% | Sells the position at that loss. | [Auto-copy](/docs/auto-copy/#limits-and-exits) |
| Auto-copy price impact, tokens | Auto-copy | Not decided yet | 1, 3, 5% | Skips a copy above the limit. | [Auto-copy](/docs/auto-copy/#limits-and-exits) |
| Auto-copy price impact, tickets | Auto-copy | Off | Off, 1, 3, 5% | Skips a copy above the limit. | [Auto-copy](/docs/auto-copy/#limits-and-exits) |
| Copy size cap | Ticket copies | The trader's own amount | — | A copy never spends more than the trader did. All copies of one trade together spend at most twice that. | [Auto-copy](/docs/auto-copy/#size) |
| Skip unverified and new tokens | Auto-copy | On | On, Off | Does not copy unverified tokens or tokens younger than 24 hours. | [Auto-copy](/docs/auto-copy/#limits-and-exits) |
| Copy window | Auto-copy | 90 seconds | — | A trade that cannot be copied within 90 seconds is skipped. | [Auto-copy](/docs/auto-copy/#timing) |

## Where to set them

- **Settings › Trading**: slippage and price impact defaults, quick-buy amount, auto-sign and its budget
- **Settings › Auto-copy**: your auto-copy defaults and the history of copied, skipped and failed trades
- On each trade: the **Limits** row changes slippage and price impact for that trade only

## Know the risks

- Prices of tickets and tokens can fall fast, including to near zero.
- A copied trade is your own trade at the price at that moment. It can do worse than the trader's.
- On a ticket with few holders, the price moves a lot with each trade.
- Testnet tokens have no value. Nothing in these docs is financial advice.
