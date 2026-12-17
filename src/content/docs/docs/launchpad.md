---
title: Launchpad and holder share
description: Launch a token and share part of its fees with the people who hold your ticket.
---

Creators can launch a token from Arkhestra and give part of its fees to the people who hold their [ticket](/docs/tickets/).

:::note[Not open yet]
Launching is not available yet. The details on this page can change before it opens.
:::

## Where tokens launch

Arkhestra builds its own launchpad. It is in development. It will have:

- Locked Uniswap v4 liquidity (EVM networks).
- A creator tax of up to 10%.
- A holder share on every network.
- Snipe protection.

See [Supported networks](/docs/networks/#launch-networks) for the planned networks.

## The steps

1. **Network**
2. **Token details** (the description is up to 280 characters)
3. **Holder fee share**
4. **Review**
5. **Launched**

A launch is never auto-signed: you confirm it in your wallet. The launch cost is not refunded, and a launch cannot be undone.

## Holder share

When you launch, you choose how much of the token's dev fees go to your ticket holders: any value from 0% to 100%. Presets are 0, 25, 40, 50 and 100%.

:::caution[Fixed forever]
The holder share is fixed at launch. Nobody can change it later, you included.
:::

## How holders get paid

1. The token's fees collect first. They are paid out a few times a day.
2. The holders' part goes to your ticket. It is shared out over the next **24 hours**, in proportion to how many tickets each holder has and for how long.
3. Holders claim it with their other holder rewards in [Earnings](/docs/earnings/).

Because the payout is spread over time, buying a ticket right before a payout and selling right after earns almost nothing.

- Payouts smaller than **0.001** of the network's native token wait until more arrives, then are shared out.
- If nobody holds your ticket when a payout arrives, the holders' part of that payout goes to you.
- Your own part is never sent to you automatically. You claim it in **Wallet › Earnings**.
- Arkhestra triggers payouts and pays their network fee. Anyone, you included, can also trigger a payout at any time and pay that fee themselves.

:::caution[Testnet values]
The 24-hour period and the 0.001 minimum are the current contract defaults. They can change before launch.
:::
