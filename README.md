# TrustSplit

TrustSplit is a multi-chain, trustless expense-splitting platform that uses crypto escrow to
eliminate the trust dependency in group payments.

[![MIT License](https://img.shields.io/badge/license-MIT-blue.svg)](./LICENSE)
[![Build Status](https://img.shields.io/badge/build-passing-brightgreen.svg)](https://github.com/your-org/trustsplit/actions)
[![Contributions Welcome](https://img.shields.io/badge/contributions-welcome-orange.svg)](./CONTRIBUTING.md)

## Table of Contents

- [Overview](#overview)
- [Tech Stack](#tech-stack)
- [Architecture](#architecture)
- [Getting Started](#getting-started)
- [Contributing](#contributing)
- [License](#license)

## Overview

### Problem

Traditional expense-splitting apps (Splitwise, Settle Up, etc.) rely on social trust: one person
pays upfront, then waits for others to transfer money through a centralised platform. There is no
on-chain enforcement, no recourse for delayed payments, and no transparency into who has committed
funds.

### Solution

TrustSplit replaces social trust with cryptographic guarantees. Participants either commit
stablecoins directly into a shared Expense Pool or sign off-chain payment promises. A single
batch settlement transaction then distributes funds to all payees simultaneously, minimising gas
costs and eliminating the need for a trusted intermediary.

## Tech Stack

| Layer | Technology | Purpose |
|---|---|---|
| Frontend | Next.js 14+ (App Router), TypeScript 5+ | SSR/SSG with strict type-safety for financial data |
| UI | React 18+, Tailwind CSS 3+, Shadcn/ui | Component library, utility-first styling |
| Blockchain | wagmi 2+, viem 2+ | Wallet connection and EVM contract interaction |
| Blockchain (alt) | Stellar / Soroban SDK | GrantFox alternative target chain support |

## Architecture

The flow below shows the end-to-end lifecycle of an Expense Pool from creation to on-chain settlement.

```mermaid
sequenceDiagram
    participant U as User
    participant FE as Frontend (Next.js)
    participant SC as Smart Contract (Escrow)
    participant Chain as Blockchain

    U->>FE: Create Expense Pool
    FE->>SC: Deploy / initialise pool
    U->>FE: Commit stablecoins or sign promise
    FE->>SC: deposit() / register promise
    SC->>SC: Lock funds in escrow
    note over SC: Conditions tracked on-chain
    U->>FE: Trigger settlement
    FE->>SC: settle(batchPayouts[])
    SC->>Chain: Single batch transaction
    Chain-->>U: Funds distributed to all payees
```

1. **Create Pool** — A user creates an Expense Pool specifying participants, amounts owed, and
   the settlement token (e.g., USDC).
2. **Commit Funds** — Each participant either deposits stablecoins into the escrow contract or
   signs a cryptographic payment promise off-chain.
3. **Lock in Escrow** — The smart contract holds committed funds until settlement conditions
   (all participants committed) are met.
4. **Batch Settle** — A single on-chain batch transaction distributes funds to all payees,
   minimising gas costs.

## Getting Started

### Prerequisites

- **Node.js** `>=20.x` (placeholder — replace with confirmed minimum version)
- **pnpm** `>=9.x` (or npm / yarn — whichever the project settles on)
- A testnet wallet (e.g., MetaMask) funded with testnet tokens

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/your-org/trustsplit.git
   cd trustsplit
   ```

2. Install dependencies:

   ```bash
   pnpm install
   ```

3. Copy the environment template and fill in your values:

   ```bash
   cp .env.example .env.local
   ```

   Open `.env.local` and set the required variables (see `.env.example` for documentation).

4. Start the development server:

   ```bash
   pnpm dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Blockchain & Testnet

The application connects to an EVM testnet (e.g., Sepolia) or a Stellar testnet by default.
You do not need a local blockchain node; configure the relevant RPC URL in `.env.local`.
See the [network configuration guide](./docs/network-config.md) for supported networks and
faucet links.

## Contributing

Contributions are welcome! Please read [CONTRIBUTING.md](./CONTRIBUTING.md) before submitting
a pull request.

### Good First Issues

| Domain | Issue | Description |
|---|---|---|
| Frontend | Add Expense Modal | Build the "Add Expense" modal with an interactive split-percentage calculator. |
| Blockchain | Batch Settlement Function | Implement `batchSettle()` to pay all participants in a single transaction. |

### Pull Request Workflow

1. **Fork** the repository to your own GitHub account.
2. **Branch** off `main` with a descriptive name: `git checkout -b feat/your-feature`.
3. **Commit** your changes with conventional commit messages.
4. **Open a PR** against `main` and fill in the pull request template.

### Code Style

- TypeScript **strict mode** is enabled (`"strict": true` in `tsconfig.json`).
- Run `pnpm lint` before submitting. The project uses ESLint with the Next.js recommended config.
- All new code must pass type-checking with `pnpm typecheck`.

## License

This project is licensed under the [MIT License](./LICENSE).

> **Maintainer note**: Replace `MIT License` with the actual chosen license before the first
> public release.
