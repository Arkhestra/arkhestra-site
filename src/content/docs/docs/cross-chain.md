---
title: Cross-chain buy
description: The planned way to buy on one network with funds on another. In development.
sidebar:
  badge:
    text: In development
    variant: caution
---

:::caution[In development]
Cross-chain buy does not work yet. This page describes the planned flow. Details can change before it opens.
:::

## The goal

You hold funds on one network, for example ETH on Robinhood Chain. You want to buy a ticket or a token on another network. Cross-chain buy lets you do that in one flow, without switching networks yourself.

## The planned flow

1. **Pick what to buy.** A ticket or a token on any supported network.
2. **Pay from your balance.** You pay from your balance, not from a network you pick. The app picks the route; the network shows only in the cost breakdown. One order can use funds from more than one network.
3. **See one total.** Before you confirm, you see one quote with every cost: the bridge fee, the network fees on both sides and the swap fee. **Max** keeps back enough for the network fee.
4. **Confirm once.** The buy runs on your auto-sign path, inside your budget and per-trade cap.
5. **Funds move and the buy runs.** A bridge moves the funds to your own wallet on the other network, then the buy runs there. You do not need the other network's fee token.

## Planned rules

- Quotes come from several bridges. The app picks the fastest route at that moment; if two are equal, the cheapest. If one bridge fails, the next one is used.
- Every order has a maximum total cost and a slippage limit. An order whose total fees are above 5% is blocked.
- Funds always go to your own wallet.
- Arkhestra adds no extra bridge fee of its own.
- Connected wallets are not part of the first version.

## If something goes wrong

The plan is:

- If the funds arrive but the buy fails, they stay in your wallet on the other network. The app tries once more with a new quote. Then you choose **Retry**, **Keep** or **Send back**.
- There is no automatic refund.
- If a bridge does not deliver, the bridge's own refund process is used, and the order shows as refunding.

The exact failure and refund flow is not decided yet.

## Auto-copy

The plan is that auto-copy can also copy a buy on another network, using a balance on a different network. This comes last.
