---
title: "Embedded wallet vs browser wallet"
description: "Embedded wallets and browser wallets compared, and how Arkhestra handles sign-in, fees and approvals for each."
date: 2026-12-17
order: 4
---

An embedded wallet is created inside an app when you sign in. A browser wallet is an extension or mobile app that you install and then connect to sites. Both can hold funds and sign transactions.

| | Embedded wallet | Browser wallet |
| --- | --- | --- |
| Setup | Created at sign-in | You install it first |
| Seed phrase | Often not shown | You store it yourself |
| Use across apps | Usually tied to one app | Works with many apps |
| Approvals | Can be fewer pop-ups | Usually one pop-up per action |
| Main risk | Losing your sign-in method | Losing the seed phrase or approving a bad request |

## How Arkhestra handles it

When you sign in with X, Arkhestra creates a wallet for EVM networks and one for Solana. There is no seed phrase to write down. Arkhestra never asks for your seed phrase or private key.

If you prefer your own wallet, you can connect Rabby, MetaMask or WalletConnect for EVM, and Phantom or Backpack for Solana.

## What changes between the two

- **One-tap trading.** It works only with the Arkhestra wallet, up to a budget you confirm.
- **Network fees.** On testnet, Arkhestra covers the network fee for one-tap trades on Robinhood Chain testnet and Solana devnet. You pay the fee for other actions. On Solana you also pay a small deposit for each new token account. A connected wallet pays all of its own fees.
- **Confirmations.** Sends, claims and launches always need your approval.

## Keep your access

Add email or Google as a backup sign-in. If you lose your X account and have no backup, you may not be able to sign in again.
