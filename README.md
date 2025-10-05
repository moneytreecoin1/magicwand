# Solana One Click Sweeper — Starter

This is a simple dapp that connects to your Phantom wallet, scans Wallet A for SPL tokens and SOL, then builds batched transactions so you can move everything to Wallet B with one signing popup.

The code signs with Phantom. Your seed phrase never leaves Phantom.

## Step 1. Install Node

Install Node LTS from nodejs.org. Then in a terminal run:

```
node -v
npm -v
```

## Step 2. Unzip and install

Unzip this folder, open it in a terminal, then run:

```
npm install
```

## Step 3. Choose network

By default it uses Devnet for safe testing. You can change RPC later.

Create a `.env` file if you want to override RPC:

```
VITE_RPC=https://api.devnet.solana.com
# Optional: preset a target wallet B address
# VITE_DEFAULT_TARGET=YOUR_WALLET_B
```

## Step 4. Run locally

```
npm run dev
```

Open the shown URL in your browser. Click the "Connect" button and choose Phantom.

## Step 5. Fund test accounts on Devnet

Use Phantom’s Devnet and airdrop some SOL to Wallet A. Mint a few test SPL tokens to A using CLI or a faucet so you can test the sweep.

## Step 6. Enter Wallet B and scan

Paste Wallet B address in the field. The page auto scans token accounts and SOL in A. Click "Confirm and Sweep". Phantom shows one popup to sign all batched transactions.

## Step 7. Auto mode and deep link

You can open the app with query params that prefill the target and auto prompt for signing after connect:

```
https://your-domain.example/sweep?to=<WALLET_B>&auto=1
```

On mobile you can open the same link inside Phantom’s in-app browser for the best one popup experience.

## Step 8. Move to Mainnet

When you are ready, set a production RPC:

```
VITE_RPC=https://api.mainnet-beta.solana.com
```

Then build and host:

```
npm run build
npm run preview
```

Or deploy to a host like Vercel or Netlify. Always test with a tiny amount first on Mainnet.

## Safety

- Never paste seed phrases anywhere. Phantom signs locally.
- Always show a confirmation before signing.
- Keep batch size small if you hit "Transaction too large".
- Leave a little SOL in A so fees and ATA creation work.
- Use a reliable RPC provider for production.
