# 🎯 Getting Started with ChainCred

Welcome to ChainCred! This guide will help you get up and running in minutes.

## 📋 What You'll Need

Before you begin, make sure you have:

- ✅ **Node.js 18 or later** ([Download](https://nodejs.org))
- ✅ **Git** ([Download](https://git-scm.com))
- ✅ **Sui Wallet Extension** ([Install](https://chrome.google.com/webstore/detail/sui-wallet))
- ✅ **A code editor** (VS Code recommended)

## 🚀 Installation

### Step 1: Clone the Repository

```bash
# Clone the project
git clone https://github.com/yourusername/chaincred.git

# Navigate to project folder
cd chaincred
```

### Step 2: Install Dependencies

```bash
# Using npm
npm install

# OR using yarn
yarn install

# OR using pnpm
pnpm install
```

This will install all required packages including:
- Next.js 14
- React 18
- Tailwind CSS
- Framer Motion
- Sui SDK
- Walrus integration

### Step 3: Set Up Environment

Create a `.env.local` file in the root directory:

```bash
# Copy the example file
cp .env.example .env.local
```

Edit `.env.local`:

```env
# Sui Network (testnet for development)
NEXT_PUBLIC_NETWORK=testnet

# These will be filled after deploying smart contract
NEXT_PUBLIC_PACKAGE_ID=0x...
NEXT_PUBLIC_TREASURY_ID=0x...
NEXT_PUBLIC_STATS_ID=0x...

# Walrus URLs (default for testnet)
NEXT_PUBLIC_WALRUS_PUBLISHER_URL=https://publisher.walrus-testnet.walrus.space
NEXT_PUBLIC_WALRUS_AGGREGATOR_URL=https://aggregator.walrus-testnet.walrus.space

# Your app URL
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### Step 4: Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

You should see the ChainCred landing page! 🎉

## 🔧 Configure Sui Wallet

### Install Sui Wallet Extension

1. Install from [Chrome Web Store](https://chrome.google.com/webstore/detail/sui-wallet)
2. Create a new wallet or import existing one
3. **Save your seed phrase securely!**

### Switch to Testnet

1. Open Sui Wallet extension
2. Click settings (gear icon)
3. Select "Network"
4. Choose "Sui Testnet"

### Get Test SUI Tokens

You need SUI tokens to pay for gas fees:

```bash
# Method 1: Using Sui CLI
sui client faucet

# Method 2: Using curl (replace YOUR_ADDRESS)
curl --location --request POST 'https://faucet.testnet.sui.io/gas' \
  --header 'Content-Type: application/json' \
  --data-raw '{
    "FixedAmountRequest": {
      "recipient": "YOUR_ADDRESS_HERE"
    }
  }'
```

Or use the [Sui Testnet Faucet Discord](https://discord.gg/sui)

## 📦 Deploy Smart Contract (Optional)

For full functionality, deploy the smart contract:

### Install Sui CLI

```bash
# macOS (Homebrew)
brew install sui

# Or download from
# https://docs.sui.io/build/install
```

### Deploy Contract

```bash
# Navigate to move directory
cd move

# Build the contract
sui move build

# Test the contract
sui move test

# Deploy to testnet
sui client publish --gas-budget 100000000
```

**Save the output!** You'll need:
- Package ID
- Treasury Object ID
- GlobalStats Object ID

### Update Environment Variables

Add the IDs to `.env.local`:

```env
NEXT_PUBLIC_PACKAGE_ID=0xYOUR_PACKAGE_ID
NEXT_PUBLIC_TREASURY_ID=0xYOUR_TREASURY_ID
NEXT_PUBLIC_STATS_ID=0xYOUR_STATS_ID
```

Also update `app/utils/constants.ts`:

```typescript
export const PACKAGE_ID = "0xYOUR_PACKAGE_ID";
export const TREASURY_ID = "0xYOUR_TREASURY_ID";
export const STATS_ID = "0xYOUR_STATS_ID";
```

## ✨ First Steps in the App

### 1. Connect Your Wallet

Click the "Connect Wallet" button in the top right corner.

### 2. Create Your Profile

1. Click "Launch App" or go to `/profile`
2. Click "Create Profile"
3. Fill in:
   - Handle (e.g., @yourname)
   - Bio
   - Profile picture (optional)
4. Confirm transaction in wallet

### 3. Add Your First Link

1. Go to your profile
2. Click "Add Link"
3. Enter:
   - Link title
   - URL
4. Confirm transaction

### 4. Share Your Profile

1. View your QR code
2. Download or share
3. Your profile URL: `chaincred.io/p/yourhandle`

## 🎨 Customization

### Change Colors

Edit `tailwind.config.ts`:

```typescript
colors: {
  sui: {
    blue: "#YOUR_COLOR",
    dark: "#YOUR_COLOR",
    // ...
  },
}
```

### Modify Content

Edit page content in:
- `app/page.tsx` - Home page
- `app/components/*.tsx` - Individual sections

### Add Features

1. Create component in `app/components/`
2. Import in page
3. Style with Tailwind classes

## 🧪 Testing

### Test Frontend

```bash
# Start dev server
npm run dev

# Build for production
npm run build

# Run production build
npm run start
```

### Test Smart Contract

```bash
cd move
sui move test
```

### Test Walrus Upload

Try uploading a profile picture in the app!

## 📚 Learn More

### Documentation

- [README.md](README.md) - Full documentation
- [ARCHITECTURE.md](ARCHITECTURE.md) - System design
- [FAQ.md](FAQ.md) - Common questions
- [DEPLOYMENT.md](DEPLOYMENT.md) - Production deployment

### External Resources

- [Sui Docs](https://docs.sui.io)
- [Next.js Docs](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Walrus Docs](https://docs.walrus.site)

## 🐛 Troubleshooting

### "Module not found" Error

```bash
# Clean install
rm -rf node_modules package-lock.json
npm install
```

### "Cannot connect to wallet"

- Make sure Sui Wallet extension is installed
- Check you're on testnet
- Try refreshing the page

### "Insufficient funds for gas"

- Request more SUI from faucet
- Wait a few minutes and try again

### Port Already in Use

```bash
# Use different port
npm run dev -- -p 3001
```

### Smart Contract Errors

- Ensure you're on testnet
- Check gas budget is sufficient
- Verify object IDs are correct

## 💡 Tips for Success

1. **Start Simple**: Test on testnet first
2. **Save IDs**: Keep track of all object IDs
3. **Backup**: Save your wallet seed phrase
4. **Test Often**: Test after each change
5. **Read Logs**: Console has helpful info
6. **Ask Questions**: Open GitHub issues

## 🎯 Your First Session Checklist

- [ ] Cloned repository
- [ ] Installed dependencies
- [ ] Created `.env.local`
- [ ] Started dev server
- [ ] Installed Sui Wallet
- [ ] Got testnet SUI tokens
- [ ] Connected wallet to app
- [ ] Created profile (or tested with mock data)
- [ ] Explored the UI
- [ ] Checked out the code

## 🚀 Ready to Build!

You're all set! Now you can:

- Customize the design
- Add new features
- Deploy to production
- Submit to hackathon
- Share with the world

## 📞 Need Help?

- 💬 [GitHub Issues](https://github.com/yourusername/chaincred/issues)
- 🗨️ [Sui Discord](https://discord.gg/sui)
- 📖 [Documentation](README.md)
- 🤝 [Contributing Guide](CONTRIBUTING.md)

---

**Happy Building! 🎨**

Built with 💙 on Sui

---

### Quick Commands Reference

```bash
# Development
npm run dev          # Start dev server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run linter

# Smart Contract
cd move
sui move build       # Build contract
sui move test        # Run tests
sui client publish   # Deploy contract

# Git
git status           # Check status
git add .            # Stage changes
git commit -m "msg"  # Commit changes
git push             # Push to remote

# Deployment
vercel               # Deploy to Vercel
vercel --prod        # Deploy to production
```

---

**Version**: 1.0.0  
**Last Updated**: 2025-01-XX

