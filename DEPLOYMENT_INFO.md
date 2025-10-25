# 🚀 ChainCred Deployment Information

## ✅ Deployment Status: SUCCESS

**Deployed on**: Sui Testnet  
**Date**: October 25, 2025

---

## 📋 Smart Contract Details

### Package Information
- **Package ID**: `0xd7de1fba6b3b1787d9ea89c2cf8df0c54476a2f35c2242790d88c3ca5bf76b41`
- **Version**: 1
- **Module**: `main`

### Shared Objects
- **Treasury ID**: `0x5c72db6cf935282651ae93bcafc0a60f7d7f496dc96fdcc05e2aa177bf1dab7d`
- **GlobalStats ID**: `0xff2ab93e62e925e39ee78f5d1e9d81af058cfc1010c7b81d7e67fbed4cb7238a`

### Transaction Details
- **Transaction Digest**: `9Zygs36VV5B9KjmbzReKgCdVuPShzWvkciV6BWBrG9dn`
- **Gas Used**: 34.655080 MIST (~0.034 SUI)
- **Deployer Address**: `0x48c102168adffbd311e099a5741a34eba24a8554a98ebd6493c8d5358bdf1f1a`

---

## 🔗 Explorer Links

### Package
https://suiscan.xyz/testnet/object/0xd7de1fba6b3b1787d9ea89c2cf8df0c54476a2f35c2242790d88c3ca5bf76b41

### Treasury
https://suiscan.xyz/testnet/object/0x5c72db6cf935282651ae93bcafc0a60f7d7f496dc96fdcc05e2aa177bf1dab7d

### GlobalStats
https://suiscan.xyz/testnet/object/0xff2ab93e62e925e39ee78f5d1e9d81af058cfc1010c7b81d7e67fbed4cb7238a

### Transaction
https://suiscan.xyz/testnet/tx/9Zygs36VV5B9KjmbzReKgCdVuPShzWvkciV6BWBrG9dn

---

## ⚙️ Environment Configuration

### Create `.env.local` file in project root:

```env
# Sui Network Configuration
NEXT_PUBLIC_NETWORK=testnet

# Smart Contract IDs (Deployed on Testnet)
NEXT_PUBLIC_PACKAGE_ID=0xd7de1fba6b3b1787d9ea89c2cf8df0c54476a2f35c2242790d88c3ca5bf76b41
NEXT_PUBLIC_TREASURY_ID=0x5c72db6cf935282651ae93bcafc0a60f7d7f496dc96fdcc05e2aa177bf1dab7d
NEXT_PUBLIC_STATS_ID=0xff2ab93e62e925e39ee78f5d1e9d81af058cfc1010c7b81d7e67fbed4cb7238a

# Walrus Configuration
NEXT_PUBLIC_WALRUS_PUBLISHER_URL=https://publisher.walrus-testnet.walrus.space
NEXT_PUBLIC_WALRUS_AGGREGATOR_URL=https://aggregator.walrus-testnet.walrus.space

# Application URL
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

---

## 🎯 Next Steps

### 1. Run Development Server
```bash
npm run dev
```

### 2. Test the Application
- Open http://localhost:3000
- Connect your Sui wallet (make sure it's on testnet)
- Create a profile
- Add links
- Try donation feature

### 3. Deploy Frontend (Optional)
```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel
```

---

## 📊 Contract Functions

### Entry Functions Available:
- ✅ `create_profile` - Create new user profile
- ✅ `add_link` - Add link to profile
- ✅ `record_click` - Record click and earn points
- ✅ `donate` - Donate SUI to plant trees
- ✅ `issue_verified_badge` - Issue verification badge
- ✅ `update_profile` - Update profile info
- ✅ `toggle_link` - Enable/disable links

---

## 🔍 Testing on Testnet

### Get Testnet SUI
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

Or visit: https://discord.gg/sui (use #testnet-faucet channel)

---

## 💡 Important Notes

- ✅ Contract successfully deployed to Sui Testnet
- ✅ Constants file updated with package IDs
- ⚠️ Remember to create `.env.local` file manually
- ⚠️ Make sure your wallet is on Testnet
- ⚠️ Get testnet SUI from faucet before testing

---

## 🎉 Congratulations!

Your ChainCred smart contract is now live on Sui Testnet!

For any issues or questions, check the documentation in:
- `README.md` - Project overview
- `DEPLOYMENT.md` - Detailed deployment guide
- `QUICKSTART.md` - Quick start guide

Built with 💙 on Sui Blockchain

