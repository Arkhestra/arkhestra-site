---
title: Fees
description: Every ticket trade and swap pays a fee. The panel shows it before you confirm.
---

Every ticket trade and every swap pays a fee. The panel shows it before you confirm.

:::caution[Rates can change]
Rates can change. Testnet may still charge the earlier rates.
:::

## Ticket trades

A ticket trade pays a fee of 7% of the trade value: 4% to the creator and 3% to the platform. On a buy it is added on top. On a sell it is taken from what you get.

| Case | Creator | Referrer | Platform |
| --- | --- | --- | --- |
| Normal trade | 4% | — | 3% |
| Any trade by a referred user, the first ticket trade included | 4% | 1.05% | 1.95% |

You pay the same 7% in every case. Only the split changes. The referrer gets a lifetime 15% of the fee (1.05% of the trade), paid from the platform's part, never the creator's. See [Referrals](/docs/referrals/).

The ticket contract caps the creator and platform fees together at 20%.

## Token swaps

Swaps pay a fee of **0.50%**. Very small swaps pay a minimum fee instead (0.000005 ETH on testnet). The swap contract caps the fee at 1%.

A trade is refused ("Too small to trade") if its effective fee is more than 5% of its value. Enter a larger amount.

## Network fees

Every trade also needs a network fee (gas).

- With your **Arkhestra wallet**, on testnet, Arkhestra covers the network fee for auto-signed (one-tap) trades on Robinhood Chain testnet and Solana devnet.
- You pay the fee for other actions, such as sends and [claims](/docs/earnings/). On Solana you also pay a small deposit for each new token account.
- A **connected wallet** pays its own network fee for everything.

The panel shows an estimate before you confirm. See [Sign in and wallets](/docs/accounts/).

## Where your earnings go

Referral earnings, holder rewards and launch fees show in **Wallet › Earnings**, where you claim them. See [Earnings and claims](/docs/earnings/).
