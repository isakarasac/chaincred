# ⚡ ChainCred Quick Start Guide

Get ChainCred running in 5 minutes!

## 🎯 Prerequisites

- Node.js 18+ installed
- Sui Wallet browser extension
- 10 minutes of your time

## 🚀 Quick Setup

### 1. Clone & Install (2 min)

```bash
# Clone the repository
git clone https://github.com/yourusername/chaincred.git
cd chaincred

# Install dependencies
npm install
```

### 2. Environment Setup (1 min)

Create `.env.local`:

```env
NEXT_PUBLIC_NETWORK=testnet
NEXT_PUBLIC_PACKAGE_ID=0x...
NEXT_PUBLIC_TREASURY_ID=0x...
NEXT_PUBLIC_STATS_ID=0x...
```

### 3. Run Development Server (30 sec)

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### 4. Connect Wallet & Test (1 min)

1. Click "Connect Wallet"
2. Select Sui Wallet
3. Approve connection
4. Create your profile!

## 🎨 That's it!

You're now running ChainCred locally. The app will work with mock data until you deploy the smart contract.

## 📚 Next Steps

### Deploy Smart Contract (Optional)

```bash
# Install Sui CLI
# Follow: https://docs.sui.io/build/install

# Deploy
cd move
sui move build
sui move test
sui client publish --gas-budget 100000000

# Update .env.local with the Package ID
```

### Customize

- Edit `app/globals.css` for styling
- Modify `tailwind.config.ts` for theme
- Update components in `app/components/`
- Add your logo to `public/`

## 🔧 Common Commands

```bash
npm run dev        # Start development server
npm run build      # Build for production
npm run start      # Start production server
npm run lint       # Run linter
```

## 💡 Tips

- The app works with mock data by default
- Smart contract is optional for frontend development
- Use testnet for testing, mainnet for production
- Check console for detailed logs

## 🐛 Troubleshooting

### "Module not found"
```bash
rm -rf node_modules package-lock.json
npm install
```

### "Wallet not connecting"
- Install Sui Wallet extension
- Switch to testnet in wallet
- Refresh the page

### "Port 3000 already in use"
```bash
# Use different port
npm run dev -- -p 3001
```

## 📞 Need Help?

- Check [README.md](README.md) for detailed docs
- See [DEPLOYMENT.md](DEPLOYMENT.md) for production deployment
- Open an issue on GitHub
- Join our Discord community

---

**Happy Building! 🚀**

Built with 💙 on Sui

