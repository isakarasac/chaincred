# 🚀 ChainCred Deployment Guide

This guide walks you through deploying ChainCred to production.

## 📋 Prerequisites

- Sui CLI installed and configured
- Sui wallet with sufficient SUI for gas fees (recommended: 1 SUI)
- Node.js 18+ and npm/yarn
- Vercel account (for frontend) or any hosting platform

## 🔧 Step 1: Deploy Smart Contract

### 1.1 Build and Test

```bash
cd move

# Build the contract
sui move build

# Run tests
sui move test
```

### 1.2 Switch to Testnet

```bash
sui client switch --env testnet

# Check your active address
sui client active-address

# Check balance (you need SUI for gas)
sui client gas
```

If you need testnet SUI:
```bash
# Request from faucet
curl --location --request POST 'https://faucet.testnet.sui.io/gas' \
  --header 'Content-Type: application/json' \
  --data-raw '{
    "FixedAmountRequest": {
      "recipient": "YOUR_ADDRESS_HERE"
    }
  }'
```

### 1.3 Deploy to Testnet

```bash
sui client publish --gas-budget 100000000
```

**Expected Output:**
```
Transaction Digest: [TRANSACTION_ID]
╭─────────────────────────────────────────────────────────────────────────────────╮
│ Package ID: 0x123...                                                            │
│ Version: 1                                                                      │
│ Objects:                                                                        │
│   - ID: 0xabc... (Treasury)                                                    │
│   - ID: 0xdef... (GlobalStats)                                                 │
╰─────────────────────────────────────────────────────────────────────────────────╯
```

### 1.4 Save Important IDs

From the output, save these values:

1. **Package ID** (e.g., `0x123...`)
2. **Treasury Object ID** (e.g., `0xabc...`)
3. **GlobalStats Object ID** (e.g., `0xdef...`)

You'll need these for your frontend configuration.

## 🌐 Step 2: Configure Frontend

### 2.1 Update Environment Variables

Create `.env.local`:

```env
NEXT_PUBLIC_NETWORK=testnet
NEXT_PUBLIC_PACKAGE_ID=0x123... # Your Package ID
NEXT_PUBLIC_TREASURY_ID=0xabc... # Your Treasury ID
NEXT_PUBLIC_STATS_ID=0xdef... # Your Stats ID
NEXT_PUBLIC_WALRUS_PUBLISHER_URL=https://publisher.walrus-testnet.walrus.space
NEXT_PUBLIC_WALRUS_AGGREGATOR_URL=https://aggregator.walrus-testnet.walrus.space
NEXT_PUBLIC_APP_URL=https://chaincred.vercel.app
```

### 2.2 Update Constants File

Edit `app/utils/constants.ts`:

```typescript
export const PACKAGE_ID = "0x123..."; // Your Package ID
export const TREASURY_ID = "0xabc..."; // Your Treasury ID
export const STATS_ID = "0xdef..."; // Your Stats ID
```

## 🚀 Step 3: Deploy Frontend to Vercel

### 3.1 Install Vercel CLI

```bash
npm install -g vercel
```

### 3.2 Login to Vercel

```bash
vercel login
```

### 3.3 Deploy

```bash
# From project root
vercel

# Follow the prompts:
# - Set up and deploy? Yes
# - Which scope? Your account
# - Link to existing project? No
# - Project name? chaincred
# - Directory? ./
# - Override settings? No
```

### 3.4 Add Environment Variables

```bash
# Add environment variables to Vercel
vercel env add NEXT_PUBLIC_NETWORK
# Enter: testnet

vercel env add NEXT_PUBLIC_PACKAGE_ID
# Enter: 0x123...

vercel env add NEXT_PUBLIC_TREASURY_ID
# Enter: 0xabc...

vercel env add NEXT_PUBLIC_STATS_ID
# Enter: 0xdef...
```

### 3.5 Deploy to Production

```bash
vercel --prod
```

Your app will be live at: `https://chaincred.vercel.app`

## 🔍 Step 4: Verify Deployment

### 4.1 Check Smart Contract

```bash
# View package info
sui client object <PACKAGE_ID>

# Check Treasury
sui client object <TREASURY_ID>

# Check Stats
sui client object <STATS_ID>
```

### 4.2 Test Frontend

1. Visit your deployed URL
2. Connect Sui wallet
3. Create a test profile
4. Add a link
5. Try donation feature

## 📊 Step 5: Monitor & Maintain

### View Transaction History

```bash
sui client transactions <YOUR_ADDRESS>
```

### Check Events

```bash
sui client events --package <PACKAGE_ID>
```

### Monitor Gas Usage

```bash
sui client gas
```

## 🌟 Production Deployment (Mainnet)

### ⚠️ Before Mainnet Deployment

1. **Audit smart contract** - Consider professional audit
2. **Test thoroughly on testnet**
3. **Prepare sufficient SUI** - Gas fees are higher on mainnet
4. **Set up monitoring** - Error tracking, analytics

### Mainnet Deployment Steps

```bash
# Switch to mainnet
sui client switch --env mainnet

# Deploy
sui client publish --gas-budget 200000000

# Update environment variables
NEXT_PUBLIC_NETWORK=mainnet
NEXT_PUBLIC_PACKAGE_ID=<MAINNET_PACKAGE_ID>
# ... other IDs
```

## 🔐 Security Checklist

- [ ] Smart contract audited
- [ ] All private keys secured
- [ ] Environment variables not exposed
- [ ] HTTPS enabled
- [ ] CORS properly configured
- [ ] Rate limiting implemented
- [ ] Error logging configured

## 📈 Performance Optimization

### Frontend

```bash
# Build and analyze bundle
npm run build
npm run analyze # If you have bundle analyzer
```

### Smart Contract

- Optimize Move code for gas efficiency
- Test with various transaction sizes
- Monitor gas costs

## 🐛 Troubleshooting

### Issue: "Insufficient gas"
**Solution**: Increase gas budget or get more SUI

### Issue: "Object not found"
**Solution**: Verify object IDs are correct and objects are shared

### Issue: "Package not found"
**Solution**: Check package ID and network (testnet vs mainnet)

### Issue: Frontend can't connect to wallet
**Solution**: Verify wallet extension is installed and network matches

## 📞 Support

If you encounter issues:

1. Check [Sui Documentation](https://docs.sui.io)
2. Visit [Sui Discord](https://discord.gg/sui)
3. Open an issue on GitHub

## 🎯 Post-Deployment Tasks

- [ ] Update README with live URLs
- [ ] Create demo video
- [ ] Write blog post/tutorial
- [ ] Share on social media
- [ ] Submit to Sui ecosystem directory
- [ ] Set up analytics
- [ ] Configure domain name (optional)
- [ ] Enable monitoring/alerts

## 🔄 Updating the Application

### Update Smart Contract

⚠️ **Warning**: Smart contracts are immutable. To update:

1. Deploy new version
2. Migrate data (if needed)
3. Update frontend to use new package ID
4. Deprecated old version

### Update Frontend

```bash
# Make changes, commit, then:
git push origin main

# Vercel auto-deploys from main branch
# Or manually:
vercel --prod
```

---

**Congratulations! Your ChainCred platform is now live! 🎉**

For questions or support, reach out to the community.

