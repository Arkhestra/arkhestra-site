---
title: Fees
description: Every ticket trade and swap pays a fee. The panel shows it before you confirm.
---

Every ticket trade and every swap pays a fee. The panel shows it before you confirm.

:::caution[Testnet values]
The numbers below are the current testnet settings. Arkhestra sets these percentages, and they can change before launch.
:::

## Ticket trades

A ticket trade pays a fee of 10% of the trade value. On a buy it is added on top. On a sell it is taken from what you get.

| Case | Creator | Referrer | Platform |
| --- | --- | --- | --- |
| Normal trade | 5% | — | 5% |
| A referred user makes the first-ever buy of a creator's ticket | 3% | 2% | 5% |
| Any other buy or sell by a referred user | 5% | 2% | 3% |

You pay the same 10% in every case. Only the split changes. The referrer's share comes out of the platform's part, never the creator's. See [Referrals](/docs/referrals/).

The ticket contract caps the creator and platform fees together at 20%.

## Token swaps

Swaps pay a fee of **0.50%**. Very small swaps pay a minimum fee instead (0.000005 ETH on testnet). The swap contract caps the fee at 1%.

## Network fees

Every trade also needs a network fee (gas).

- With your **Arkhestra wallet**, in-app buys and sells are covered for you.
- Sends and [claims](/docs/earnings/) are not covered: you pay the network fee.
- A **connected wallet** pays its own network fee for everything.

The panel shows an estimate before you confirm. See [Sign in and wallets](/docs/accounts/).

## Where your earnings go

Referral earnings, holder rewards and launch fees show in **Wallet › Earnings**, where you claim them. See [Earnings and claims](/docs/earnings/).
