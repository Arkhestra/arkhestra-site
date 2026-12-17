---
title: Sign in and wallets
description: How you sign in, the two kinds of wallet, network fees and auto-sign.
---

You sign in with X. Arkhestra makes a wallet for you, so you can trade without a seed phrase. You can also connect a wallet you already use.

## Signing in

New accounts start with **X**. It is the only way to create an account.

Apple sign-in is planned before mainnet. After that, you can add **email** or **Google** as a backup sign-in. A backup only signs you in to an account that already exists. It never creates a new one.

- To add or remove a backup, open **Settings › Account › Sign-in methods**. X cannot be removed there.
- If your account has only X, a banner reminds you to add a backup. You can hide it for 7 days.
- To sign in with a backup, choose **Can't use X?** in the sign-in window.

You can see your active sessions in **Settings › Security** and sign out everywhere else.

:::caution[Add a backup sign-in]
If you lose access to your X account and have no backup, you may not be able to sign in again.
:::

## When you sign up

- Your **Arkhestra wallet** is made for you. This takes a few seconds.
- Your [ticket](/docs/tickets/) is created. Arkhestra pays the network fee for that.
- If you came through a referral link, the referral is saved. See [Referrals](/docs/referrals/).

## Two kinds of wallet

| | Arkhestra wallet | Connected wallet |
| --- | --- | --- |
| What it is | Made for you when you sign up | A wallet you already use |
| In-app buys and sells | Signed for you within your budget. On testnet, the network fee is covered on Robinhood Chain testnet and Solana devnet | Your wallet asks you to confirm and pays its own network fee |
| Sends and claims | You confirm, you pay the network fee | You confirm, you pay the network fee |
| Referral share | Counts | Does not count |

You switch between them with the **Arkhestra wallet / Connected** switch. For EVM networks you can connect Rabby, MetaMask, WalletConnect or another browser wallet. For Solana you can connect Phantom, Backpack or another detected wallet. Manage them in **Settings › Wallets**.

:::tip[Your seed phrase]
Arkhestra never asks for your seed phrase or private key.
:::

## Network fees (gas)

Every transaction needs a network fee, paid in the network's own token (for example ETH, BNB or SOL).

- **Arkhestra wallet:** on testnet, Arkhestra covers the network fee for auto-signed (one-tap) trades on Robinhood Chain testnet and Solana devnet. You pay the fee for other actions, such as sends and [claims](/docs/earnings/). On Solana you also pay a small deposit for each new token account.
- **Connected wallet:** you pay the fee for everything.

There is no separate step for the fee. It comes out of your balance when the transaction is sent. If you do not have enough, the app tells you before anything is sent.

## Adding funds

Open **Wallet › Deposit**. Pick the network, then copy the address or scan the QR code.

:::danger[Right network, right token]
Send only the token shown, on the network shown. Funds sent from another network, or as another token, may be lost.
:::

To move funds out, use **Send**. Sends are never auto-signed: your wallet always asks you to confirm. Sends cannot be reversed.

## Auto-sign

Auto-sign lets you buy and sell in the app without a wallet confirmation for each trade. Arkhestra asks if you want it on when you first sign in.

- It works for in-app buys and sells of tickets and tokens, with your Arkhestra wallet.
- It has a **budget**. When the budget is used up, the app asks you before the next trade and you set a new budget.
- Each trade also has a **per-trade cap**.
- Sends, claims and launches always ask you to confirm.
- You can change the budget or turn auto-sign off in **Settings › Trading**.

Solana has its own auto-sign switch and asks you separately.

:::caution[Testnet values]
EVM: budget 0.1 ETH, at most 0.06 ETH per trade. Solana: budget 2.5 SOL, at most 1.5 SOL per trade. A trade confirms in about 20–80 seconds on testnet. These values can change before launch.
:::

## Networks

On testnet, ticket trading runs on Robinhood Chain testnet. Base Sepolia, Arbitrum Sepolia and Solana devnet show your balance and let you deposit; they are marked **Wallet only**. Tickets live on Robinhood Chain only.

Which networks open at launch is not decided yet.
