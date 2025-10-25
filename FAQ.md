# ❓ ChainCred Frequently Asked Questions

## General Questions

### What is ChainCred?

ChainCred is a decentralized identity platform built on the Sui blockchain. It allows users to create verifiable on-chain profiles, manage links (like Linktree), earn reputation points, and showcase their Web3 identity.

### Why Sui blockchain?

Sui offers:
- Fast transaction speeds
- Low gas fees
- Powerful Move programming language
- Built-in object model perfect for NFTs
- Growing ecosystem

### Is it free to use?

Creating a profile requires a small gas fee (typically ~0.05 SUI). All other interactions also require minimal gas fees, but they're very affordable on Sui.

### Do I need crypto knowledge?

Basic knowledge helps, but our UI is designed to be user-friendly. You just need:
- Sui Wallet extension
- Some SUI tokens for gas
- That's it!

## Technical Questions

### What blockchain does it use?

ChainCred is built exclusively on the Sui blockchain using the Move programming language.

### How is data stored?

- **Profile data**: On-chain (Sui blockchain)
- **Images**: Walrus decentralized storage
- **Links**: On-chain
- **Events**: On-chain transaction history

### Is my profile an NFT?

Yes! Your profile is a soulbound NFT (non-transferable) that represents your on-chain identity.

### What is a soulbound NFT?

A soulbound NFT is tied to your wallet address and cannot be transferred or sold. It represents your personal identity and reputation.

### Can I delete my profile?

Blockchain data is immutable, but you can:
- Disable your links
- Stop using the profile
- Create a new profile with a different wallet

## Features

### What are Sui Points?

Sui Points are reputation points earned through activity:
- Each link click: +1 point
- Profile interactions
- Community engagement

### What is Trust Score?

Trust Score is a credibility metric that:
- Starts at 100
- Increases with activity (+1 per 10 clicks)
- Is permanently recorded on-chain
- Reflects your reputation

### How does the donation/tree planting work?

- Donate SUI tokens
- 1 SUI = 1 tree planted
- All donations recorded on-chain
- Transparent tracking

### Can I customize my profile?

Yes! You can:
- Set custom handle
- Write bio
- Upload profile picture
- Add unlimited links
- Choose emoji avatars

### What is Walrus storage?

Walrus is a decentralized storage network that stores your profile pictures and files in a secure, distributed way.

## Usage Questions

### How do I create a profile?

1. Connect Sui Wallet
2. Click "Create Profile"
3. Fill in handle and bio
4. Optionally upload photo
5. Confirm transaction
6. Done!

### Can I have multiple profiles?

Yes, but one per wallet address. Use different wallets for multiple profiles.

### How do I add links?

1. Go to "My Profile"
2. Click "Add Link"
3. Enter title and URL
4. Confirm transaction
5. Link added!

### How do I share my profile?

- QR code (downloadable)
- Direct URL: `chaincred.io/p/yourhandle`
- Share button (native sharing)

### Do links expire?

No, links are permanent on-chain. You can disable them, but not delete them.

### Can I edit my links?

You can:
- Toggle active/inactive
- Add new links
- View click statistics

Note: Direct editing not supported (blockchain immutability), but you can add updated versions.

## Security & Privacy

### Is my data private?

All on-chain data is public by design. Don't include:
- Personal information
- Private keys
- Sensitive data

### Is it secure?

Yes:
- Smart contracts are immutable
- Wallet controls all actions
- No centralized database
- Open source code

### Can someone steal my profile?

No. Your profile is:
- Tied to your wallet
- Soulbound (non-transferable)
- Controlled only by you

### What if I lose my wallet?

Unfortunately, if you lose your wallet access:
- You lose access to your profile
- It cannot be recovered
- Always backup your seed phrase!

## Gas & Fees

### How much does it cost?

Approximate costs on Sui:
- Create Profile: ~0.05 SUI
- Add Link: ~0.01 SUI
- Record Click: ~0.01 SUI
- Donate: Variable + ~0.01 SUI

### Where do I get SUI tokens?

- Exchanges (Binance, Coinbase, etc.)
- Sui testnet faucet (for testing)
- Swap from other cryptocurrencies

### Why do I need to pay gas?

Gas fees:
- Compensate network validators
- Prevent spam
- Ensure network security
- Are necessary for all blockchain transactions

## Troubleshooting

### Wallet won't connect

1. Install Sui Wallet extension
2. Switch to testnet (if testing)
3. Refresh the page
4. Try a different browser

### Transaction failed

Common causes:
- Insufficient SUI for gas
- Network congestion (retry)
- Wrong network selected
- Wallet locked

### Profile not showing

- Wait a few seconds (blockchain confirmation)
- Refresh the page
- Check transaction on Sui Explorer
- Verify correct network

### Can't upload image

- Check file size (max 10MB)
- Ensure internet connection
- Try different image format
- Walrus testnet may be down (retry)

## Development

### Can I contribute?

Yes! See [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines.

### Is it open source?

Yes, MIT licensed. Check the code on GitHub.

### Can I fork it?

Absolutely! Fork, modify, deploy your own version.

### How do I deploy my own?

See [DEPLOYMENT.md](DEPLOYMENT.md) for complete guide.

### Can I use it for my project?

Yes! It's open source and free to use/modify.

## Future Features

### What's coming next?

- [ ] AI-generated bio summaries
- [ ] Social graph connections
- [ ] Advanced analytics
- [ ] Mobile app
- [ ] Badge marketplace
- [ ] Profile themes

### Can I request features?

Yes! Open an issue on GitHub with your suggestion.

### Will it work on mainnet?

Yes, it's designed for both testnet and mainnet.

## Support

### Where can I get help?

- GitHub Issues
- Discord community
- Documentation
- This FAQ

### How do I report bugs?

Open an issue on GitHub with:
- Description
- Steps to reproduce
- Screenshots
- Environment info

### Is there a community?

Yes! Join our:
- Discord server
- Twitter/X
- GitHub discussions

---

**Still have questions?**

- Check [README.md](README.md)
- Read [DEPLOYMENT.md](DEPLOYMENT.md)
- Open a GitHub issue
- Ask in Discord

**Built with 💙 on Sui Network**

