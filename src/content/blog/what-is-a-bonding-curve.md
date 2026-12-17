---
title: "What is a bonding curve?"
description: "How a bonding curve sets a price from supply, how it differs from an order book, and the risks to watch for."
date: 2026-12-17
order: 2
---

A bonding curve is a rule that sets a price from supply. When more units are bought, the price goes up. When units are sold back, it goes down. A smart contract applies the rule, so no one types in the price.

## How it differs from an order book

On an order book, a buyer needs a seller at a matching price. With a bonding curve, you trade with the contract itself. It quotes a price at any supply, using the funds that earlier buyers paid in.

## A simple example

Imagine a curve where the first unit costs 1, the second 4 and the third 9. These are made-up numbers. The point is the shape: each new unit costs more than the one before, and the steps get bigger.

This has two results. Early buyers pay less than later buyers. And when holders sell, the price falls along the same path.

## What to watch out for

- **Price impact.** A large order moves the price while it fills, so your average price differs from the first price you saw.
- **Fees.** Buys and sells usually carry a fee. A price rise smaller than the fees is still a loss.
- **No guaranteed demand.** The curve always quotes a price, but that price can be far below what you paid.
- **Contract risk.** The rule is code, and code can have bugs.

## Bonding curves on Arkhestra

Arkhestra uses a bonding curve for tickets. You buy from and sell to the ticket's contract, and tickets cannot be transferred. Today this runs on testnet, where tokens have no value.

*This post is general information, not financial advice.*
