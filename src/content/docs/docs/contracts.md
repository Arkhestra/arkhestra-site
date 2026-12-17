---
title: Smart contracts
description: What each Arkhestra contract does, its key rules and its limits.
---

Arkhestra's contracts cover ticket economics and in-app swaps. Arkhestra's own launchpad is in development; its launch contracts are not listed here yet. There is no Solana program; tickets are on EVM only.

:::danger[Testnet, not audited]
These contracts run on testnet only and have not had an external audit. An audit comes before any mainnet use. See [Security and audits](/docs/security/).
:::

Amounts are in the network's native token (ETH on Robinhood Chain). Ticket amounts use 18 decimals, so `1e18` is one ticket and `1e16` is 0.01 ticket.

## Ticket factory

Creates one ticket contract for each creator, when they sign up. Arkhestra pays the network fee for it.

- One ticket per creator.
- Sets the default fees and reward settings for new tickets. A change to a default affects new tickets only.
- Can pause trading on every ticket at once, or freeze a single ticket. Withdrawals and claims are never paused.
- Creates one fee-sharing contract for each token launch.

**Main functions:** `predictCurveAddress`, `distributorsOf`, `curveCount`, `defaultFees`, `paused`

## Ticket (bonding curve)

One contract per creator. You buy tickets from it and sell them back to it.

- Price of one ticket: supply² ÷ 16,000. Cost of a trade: (new supply³ − old supply³) ÷ 48,000. See [Ticket pricing](/docs/pricing/).
- Fractional tickets in steps of 0.01.
- Tickets cannot be transferred.
- Rounding favours the contract: buy costs and fees round up, sell proceeds round down.
- Every buy has a maximum total cost, every sell a minimum amount out, and both have a deadline. A trade that would fill worse fails instead.
- Fee: creator fee plus platform fee on every trade (4% + 3%; testnet may still charge the earlier 5% + 5%). Together they are capped at 20%. Rates can change. Referral shares are described in [Fees](/docs/fees/).
- Earnings are pull payments: they collect in the contract until you claim them. A wallet that cannot receive funds cannot block trading.
- **Holder rewards** stream over a fixed period (24 hours by default, 1 hour to 7 days, fixed when the ticket is created). Holders earn in proportion to tickets × time. Deposits below a minimum (0.001 by default) wait until more arrives. Rewards that stream while nobody holds the ticket go to the creator.

**Main functions:** `buyTicket`, `sellTicket`, `spotPrice`, `calculateIntegralCost`, `holderRewardsOf`, `claimHolderRewards`, `claimHolderRewardsTo`, `withdraw`, `withdrawTo`, `depositHolderRewards`

## Referral registry

Records who referred each user.

- A referral is written once, by Arkhestra, when the user signs up through a referral link.
- It can never be changed.
- You cannot refer yourself.

**Main functions:** `registerReferrer` (Arkhestra only)

## Dev fee distributor

One contract per token launch. It receives the launch's dev fees and splits them between the launcher and the launcher's ticket holders.

- The holder share (0–100%) is set at launch and can never change.
- Accepts the native token and its wrapped version, and unwraps before splitting.
- The holders' part goes into the launcher's ticket contract, which streams it to holders.
- If the ticket has no holders at payout time, the whole payout goes to the launcher.
- The launcher's part is never pushed. The launcher claims it.
- Anyone can trigger a payout.

**Main functions:** `distribute`, `pendingDistribution`, `withdraw`, `withdrawTo`

See [Launchpad and holder share](/docs/launchpad/). Arkhestra's own launchpad is in development.

## Swap router

Arkhestra's own small contract for in-app token swaps against the native token.

- **Buy:** native token in, token out. **Sell:** token in, native token out.
- The output always goes to the caller. There is no recipient field and no way to make arbitrary calls.
- Trades only on pools that are on an approved list.
- Fee: the larger of a percentage (0.50% on testnet) and a minimum fee. The percentage is capped at 1%.
- Every swap has a minimum amount out and a deadline.
- Holds no user funds between calls.
- Can be paused.

**Main functions:** `buy`, `sell`, `feeFor`

## Addresses

See [Contract addresses](/docs/addresses/).
