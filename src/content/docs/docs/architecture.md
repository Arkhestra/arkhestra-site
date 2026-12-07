---
title: Architecture
description: A high-level view of how Arkhestra fits together.
---

Arkhestra has six main parts: the app, the wallet, the smart contracts, the indexer, the database and notifications.

```
                 You
                  │
        ┌─────────▼──────────┐          ┌────────────────────┐
        │        App         │◄────────►│      Database      │
        │  desktop + mobile  │          │ posts, profiles,   │
        └─────────┬──────────┘          │ trades, balances   │
                  │ trade request       └─────────▲──────────┘
        ┌─────────▼──────────┐                    │ confirmed events
        │       Server       │          ┌─────────┴──────────┐
        │ checks your limits │          │      Indexer       │
        └─────────┬──────────┘          │  reads the chains  │
                  │ signs within limits └─────────▲──────────┘
        ┌─────────▼──────────┐                    │ events
        │       Wallet       │──────────►┌────────┴───────────┐
        │ Arkhestra wallet   │  trades   │  Smart contracts   │
        │ or connected       │           │ tickets, referrals,│
        └────────────────────┘           │ fee sharing, swaps │
                                         └────────────────────┘
```

## App

The app is a web app built for desktop and mobile alike. You read posts, profiles, tickets and tokens without signing in. Signing in is with X.

## Wallet

Each account gets an **Arkhestra wallet** for EVM networks and one for Solana, made at sign-up. You can also connect a wallet you already use.

Auto-signed trades go through Arkhestra's server. The server checks each trade against your limits and builds the transaction itself. It never sends transaction data written by the browser. A second check, outside the app, limits which contracts a trade can call and how much one trade can spend. See [Auto-sign and spend limits](/docs/auto-sign/).

Sends, claims and launches are always confirmed by you in the wallet.

## Smart contracts

Ticket economics live on-chain: ticket prices, fees, referrals and holder rewards. Token swaps go through Arkhestra's own small swap contract. Token launches run on external launchpads; Arkhestra does not deploy launch contracts. See [Smart contracts](/docs/contracts/).

## Indexer

The indexer reads the events of Arkhestra's contracts on each network. It waits until a block is confirmed before it updates balances, trades and claims. If a chain reorganizes, it rolls back and reads again. Each event is applied only once.

Solana trades are settled from their own records once the network marks them final.

## Database

The database holds posts, comments, profiles, follows and settings, plus the confirmed on-chain data from the indexer. Access rules apply to every table. Live updates reach the feed and activity as they happen. Pending data is not shown as final.

## Notifications

The app notifies you about the things you need to act on or know about: holder notifications for the creators whose tickets you hold, auto-copy activity (copied, skipped, paused, stopped) and room events such as an ending Guest Pass.

## Networks

No network list is hard-coded. Networks come from a registry, so adding an EVM network is configuration, not new code. See [Supported networks](/docs/networks/).
