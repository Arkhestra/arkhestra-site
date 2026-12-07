---
title: Ticket pricing
description: How a ticket's price moves as people buy and sell.
---

A ticket's price comes from a curve. It depends only on how many tickets exist. When people buy, the supply goes up and so does the price. When they sell, both go down.

## The curve

The price of one whole ticket is:

**price = supply² ÷ 16,000**

Supply is the number of tickets that exist. The price is in the network's native token (ETH on Robinhood Chain).

| Supply | Price of one ticket |
| --- | --- |
| 1 | 0.0000625 ETH |
| 10 | 0.00625 ETH |
| 50 | 0.15625 ETH |
| 100 | 0.625 ETH |

The curve is quadratic: the price grows faster as supply grows. Early holders pay less than later ones.

## What a trade costs

A trade moves the supply along the curve, so its cost is the area under the curve between the old and the new supply:

**cost = (new supply³ − old supply³) ÷ 48,000**

For example, buying 1 ticket when the supply is 10 costs about 0.0069 ETH before fees. The [fee](/docs/fees/) is added on top when you buy and taken off when you sell.

## The price you see

The ticket price shown across the app (on cards, in Explore, on the chart) is the price of one ticket before fees. Only the buy and sell panel shows what you actually pay or get.

Your holdings are valued before the sell fee.

## Price impact

Price impact tells you how far your trade moves the price. On a buy, it compares the average price you pay with the price before the trade. Fees do not count as impact. For tickets it is a warning, not a block.

## No graduation

A ticket's curve never ends or moves to another market. You can always buy from it and sell back to it.

:::caution[Testnet values]
These numbers come from the testnet contracts. They can change before launch.
:::
