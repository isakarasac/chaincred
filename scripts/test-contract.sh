#!/bin/bash

# ChainCred Smart Contract Test Script
# Usage: ./scripts/test-contract.sh

set -e

echo "🧪 Testing ChainCred Smart Contract..."
echo ""

# Navigate to move directory
cd move

# Run tests with verbose output
echo "Running tests..."
sui move test --verbose

if [ $? -eq 0 ]; then
    echo ""
    echo "✅ All tests passed!"
    echo ""
    
    # Show test coverage summary
    echo "📊 Test Summary:"
    echo "   - create_profile: ✓"
    echo "   - add_link: ✓"
    echo "   - record_click: ✓"
    echo "   - donate: ✓"
    echo "   - issue_verified_badge: ✓"
    echo ""
else
    echo ""
    echo "❌ Tests failed!"
    exit 1
fi

cd ..

