#!/bin/bash

# ChainCred Smart Contract Deployment Script
# Usage: ./scripts/deploy.sh [testnet|mainnet]

set -e

NETWORK=${1:-testnet}
GAS_BUDGET=100000000

echo "🚀 Deploying ChainCred to $NETWORK..."
echo ""

# Check if sui CLI is installed
if ! command -v sui &> /dev/null; then
    echo "❌ Sui CLI not found. Please install it first."
    echo "Visit: https://docs.sui.io/build/install"
    exit 1
fi

# Navigate to move directory
cd move

# Build the contract
echo "📦 Building smart contract..."
sui move build

if [ $? -eq 0 ]; then
    echo "✅ Build successful!"
else
    echo "❌ Build failed!"
    exit 1
fi

# Run tests
echo ""
echo "🧪 Running tests..."
sui move test

if [ $? -eq 0 ]; then
    echo "✅ All tests passed!"
else
    echo "❌ Tests failed!"
    exit 1
fi

# Switch to correct network
echo ""
echo "🌐 Switching to $NETWORK..."
sui client switch --env $NETWORK

# Get active address
ACTIVE_ADDRESS=$(sui client active-address)
echo "📍 Active address: $ACTIVE_ADDRESS"

# Check balance
echo ""
echo "💰 Checking balance..."
sui client gas

# Ask for confirmation
echo ""
read -p "⚠️  Deploy to $NETWORK? (y/n) " -n 1 -r
echo
if [[ ! $REPLY =~ ^[Yy]$ ]]; then
    echo "❌ Deployment cancelled"
    exit 1
fi

# Deploy
echo ""
echo "🚀 Deploying..."
DEPLOY_OUTPUT=$(sui client publish --gas-budget $GAS_BUDGET)

echo "$DEPLOY_OUTPUT"

# Extract Package ID
PACKAGE_ID=$(echo "$DEPLOY_OUTPUT" | grep -oP 'Package ID: \K[0-9a-fx]+' | head -1)

if [ -z "$PACKAGE_ID" ]; then
    echo "❌ Failed to extract Package ID"
    exit 1
fi

echo ""
echo "✅ Deployment successful!"
echo ""
echo "📋 Important IDs:"
echo "   Package ID: $PACKAGE_ID"
echo ""
echo "⚠️  Save these IDs and update your .env.local file:"
echo "   NEXT_PUBLIC_PACKAGE_ID=$PACKAGE_ID"
echo ""
echo "🔍 View on Sui Explorer:"
echo "   https://suiexplorer.com/object/$PACKAGE_ID?network=$NETWORK"
echo ""
echo "✨ Next steps:"
echo "   1. Update .env.local with the Package ID"
echo "   2. Update app/utils/constants.ts"
echo "   3. Test the deployment"
echo "   4. Deploy frontend to Vercel"
echo ""

cd ..

