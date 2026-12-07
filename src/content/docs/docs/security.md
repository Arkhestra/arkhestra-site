---
title: Security and audits
description: Where Arkhestra stands on audits, and how to report a problem.
---

:::danger[No external audit yet]
Arkhestra's smart contracts have **not** had an external security audit. Arkhestra runs on testnet only. Testnet tokens have no value.
:::

## Before mainnet

These come before any mainnet launch:

- **An external security audit** of the smart contracts.
- **A multisig** for admin actions on the contracts, such as fee changes. A multisig needs several people to approve an action, not one key.

There is no launch date.

## What the contracts guarantee

Some rules are part of the contracts, so nobody can change them for you:

- Ticket prices come from a fixed formula. See [Ticket pricing](/docs/pricing/).
- Every trade has slippage protection and a deadline. A trade that would fill at a worse price fails instead.
- Fees have hard caps in the contracts. See [Fees](/docs/fees/).
- A token's holder share is fixed at launch and cannot be changed. See [Launchpad and holder share](/docs/launchpad/).
- Your earnings and claims are never paused, even when trading is paused.
- A swap always sends the output to your own wallet.

See [Smart contracts](/docs/contracts/) for more.

## Keeping your account safe

- Arkhestra never asks for your seed phrase or private key.
- Add a backup sign-in (email or Google). See [Sign in and wallets](/docs/accounts/).
- Check addresses twice. Sends and claims to another address cannot be reversed.
- Use the limits in [Risk controls](/docs/risk/).

## Report a problem

There is no bug bounty.

To report a security problem, message us on X: [@arkhestraapp](https://x.com/arkhestraapp). The contact form on this site opens later. Do not post details of a security problem in public.
