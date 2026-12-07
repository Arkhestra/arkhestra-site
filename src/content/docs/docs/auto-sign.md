---
title: Auto-sign and spend limits
description: The rules for trades the app signs for you, and how to change or turn them off.
---

Auto-sign lets your Arkhestra wallet buy and sell in the app without a wallet pop-up for each trade. It always runs inside limits. For the basics of wallets and sign-in, see [Sign in and wallets](/docs/accounts/).

:::caution[Testnet values]
The amounts on this page are the current testnet settings. They can change before launch.
:::

## What auto-sign covers

- Buying and selling **tickets** in the app
- Buying and selling **tokens** in the app
- [Auto-copy](/docs/auto-copy/) trades, inside your auto-copy settings

It only works with your **Arkhestra wallet**. A connected wallet always asks you to confirm.

## What is never auto-signed

- **Sends** to another address
- **Claims** of your earnings, including claims to another address
- **Token launches**
- Anything that is not a buy or sell in the app

These always open a confirmation, and you pay the network fee yourself.

## The limits

| Limit | Testnet value | What happens |
| --- | --- | --- |
| Budget (EVM) | 0.1 ETH | Counts each buy and sell at its full value, fees included. When it is used up, the next trade asks you to confirm a new budget. |
| Per-trade cap (EVM) | 0.06 ETH | No single auto-signed trade can be larger. Bigger trades show a notice with **Use max**. |
| Budget (Solana) | 2.5 SOL | Same rule as on EVM |
| Per-trade cap (Solana) | 1.5 SOL | Same rule as on EVM |

The budget has no time period. It does not reset every day. A new budget starts when you confirm one.

When the budget is used up, you see **Auto-sign budget used up**. Your next trade shows the trade and a new budget. Confirm it, and auto-sign goes on.

## Turning it on

Arkhestra asks once, when you first sign in, after a short explanation. Solana asks separately, even if auto-sign is on for EVM.

If your consent is out of date, the setting shows **Needs repair**. Turn it on again to fix it.

## Changing or turning it off

Open **Settings › Trading**. There you can:

- turn auto-sign on or off
- change the budget

With auto-sign off, every trade asks you to confirm in your wallet.

## Related

- [Risk controls](/docs/risk/): every limit you can set, in one table
- [Security and audits](/docs/security/)
