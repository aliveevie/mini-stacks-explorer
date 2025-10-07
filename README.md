# Stacks Account History

A mini block explorer for Stacks blockchain that allows users to view transaction history for any Stacks address.

## Features

- 🔐 Connect your Stacks wallet (Leather, Xverse, etc.)
- 🔍 Search for any valid Stacks address
- 📜 View detailed transaction history with pagination
- 🎨 Beautiful, modern UI built with Tailwind CSS
- ⚡ Real-time data from Hiro's Stacks API

## Transaction Types Supported

- **Coinbase**: New block mined on the network
- **Token Transfer**: Fungible/non-fungible token transfers
- **Smart Contract**: New contract deployments
- **Contract Call**: Smart contract function calls
- **Poison Microblock**: Stacks microblock production

## Getting Started

First, install the dependencies:

```bash
npm install
```

Then, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the application.

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Blockchain SDK**: Stacks.js (@stacks/connect, @stacks/transactions)
- **Icons**: Lucide React
- **API**: Hiro Stacks API

## Project Structure

```
├── app/
│   ├── [address]/     # Dynamic route for address history
│   ├── layout.tsx     # Root layout with navbar
│   └── page.tsx       # Homepage
├── components/
│   ├── navbar.tsx     # Navigation with wallet & search
│   ├── txn-details.tsx    # Individual transaction display
│   └── txns-list.tsx      # Transaction list with pagination
├── hooks/
│   └── use-stacks.ts  # Custom wallet connection hook
└── lib/
    ├── fetch-address-transactions.ts  # API interaction
    └── stx-utils.ts   # Helper utilities

```

## How It Works

1. Users can connect their Stacks wallet or search for any address
2. The app fetches the first 20 transactions from Hiro's API
3. Transaction details are displayed with type-specific information
4. Users can load more transactions with pagination
5. All addresses link to Hiro's block explorer for more details

## Learn More

This project was built following the LearnWeb3 tutorial: [Building a Mini Block Explorer](https://learnweb3.io/courses/build-full-stack-apps-on-stacks/building-a-mini-block-explorer/)

To learn more about Stacks development:
- [Stacks Documentation](https://docs.stacks.co/)
- [Hiro Documentation](https://docs.hiro.so/)
- [Stacks.js](https://github.com/hirosystems/stacks.js)

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new).

Check out the [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
