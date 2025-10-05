#!/bin/bash

# Script to initialize the TaskBounty contract
# Make sure you have test ETH in your wallet first

echo "🚀 Initializing TaskBounty Contract..."
echo "Contract Address: 0x75e9d15bc3cafab3caedb0cd45c1d3f29a5c0457"
echo "Network: Arbitrum Sepolia"
echo ""

# Check if private key file exists
if [ ! -f "private_key.txt" ]; then
    echo "❌ Error: private_key.txt not found"
    echo "Please create a private_key.txt file with your private key"
    exit 1
fi

echo "📝 Using private key from private_key.txt"
echo ""

# Initialize the contract using cast (Foundry)
echo "🔧 Initializing contract with cast..."

# First, let's check if the contract is already initialized by calling a view function
echo "Checking contract status..."
cast call 0x75e9d15bc3cafab3caedb0cd45c1d3f29a5c0457 \
  "get_platform_stats()(uint256,address,uint256)" \
  --rpc-url https://arbitrum-sepolia.publicnode.com

if [ $? -eq 0 ]; then
    echo "✅ Contract appears to be already initialized!"
    echo "You can now use the frontend at http://localhost:5176/"
else
    echo "❌ Contract needs initialization"
    echo ""
    echo "To initialize manually:"
    echo "1. Go to https://sepolia.arbiscan.io/address/0x75e9d15bc3cafab3caedb0cd45c1d3f29a5c0457"
    echo "2. Connect your wallet"
    echo "3. Go to 'Contract' tab"
    echo "4. Click 'Write Contract'"
    echo "5. Click 'Connect to Web3'"
    echo "6. Find the 'initialize' function"
    echo "7. Click 'Write' and confirm the transaction"
    echo ""
    echo "Or use the frontend initialization button at http://localhost:5176/"
fi
