#!/bin/bash

# Force initialization script for TaskBounty contract
CONTRACT_ADDRESS="0xf7575b3aabbf08f1ed2767def1671052814b1c0c"
RPC_URL="https://arbitrum-sepolia.publicnode.com"

echo "🚀 TaskBounty Force Initialization"
echo "=================================="
echo "Contract: $CONTRACT_ADDRESS"
echo "Network: Arbitrum Sepolia"
echo ""

# Check if private key file exists
if [ ! -f "private_key.txt" ]; then
    echo "❌ Error: private_key.txt not found"
    echo "Please create a private_key.txt file with your private key"
    echo "Format: 0x1234567890abcdef..."
    exit 1
fi

echo "📝 Using private key from private_key.txt"
echo ""

# Check current initialization status
echo "🔍 Checking current initialization status..."
PLATFORM_STATS=$(cast call $CONTRACT_ADDRESS "get_platform_stats()(uint256,address,uint256)" --rpc-url $RPC_URL 2>/dev/null)

if [ $? -eq 0 ] && [ -n "$PLATFORM_STATS" ]; then
    echo "✅ Contract is already initialized!"
    echo "Platform Stats: $PLATFORM_STATS"
    echo ""
    echo "If other transactions are still failing, check:"
    echo "1. You have enough ETH for gas fees"
    echo "2. You're on the correct network (Arbitrum Sepolia)"
    echo "3. Your wallet is properly connected"
    echo "4. Try refreshing the frontend page"
    exit 0
fi

echo "❌ Contract is not initialized"
echo ""

# Attempt to initialize
echo "🔧 Attempting to initialize contract..."
echo "This will send a transaction to initialize the contract."
echo ""

read -p "Do you want to proceed? (y/N): " -n 1 -r
echo
if [[ ! $REPLY =~ ^[Yy]$ ]]; then
    echo "Initialization cancelled."
    exit 1
fi

echo "Sending initialization transaction..."
INIT_TX=$(cast send $CONTRACT_ADDRESS "initialize()" \
  --private-key $(cat private_key.txt) \
  --rpc-url $RPC_URL \
  --gas-limit 500000 \
  --gas-price 2000000000 2>&1)

if [ $? -eq 0 ]; then
    echo "✅ Initialization transaction sent successfully!"
    echo "Transaction: $INIT_TX"
    echo ""
    echo "Waiting for confirmation..."
    sleep 10
    
    # Check if initialization was successful
    echo "🔍 Verifying initialization..."
    PLATFORM_STATS=$(cast call $CONTRACT_ADDRESS "get_platform_stats()(uint256,address,uint256)" --rpc-url $RPC_URL 2>/dev/null)
    
    if [ $? -eq 0 ] && [ -n "$PLATFORM_STATS" ]; then
        echo "✅ Contract successfully initialized!"
        echo "Platform Stats: $PLATFORM_STATS"
        echo ""
        echo "🎉 You can now use the frontend at http://localhost:5176/"
    else
        echo "❌ Initialization may have failed or is still pending"
        echo "Check the transaction on Arbiscan: https://sepolia.arbiscan.io/tx/$INIT_TX"
        echo "Wait a few minutes and try again"
    fi
else
    echo "❌ Initialization transaction failed"
    echo "Error: $INIT_TX"
    echo ""
    echo "Common issues:"
    echo "1. Insufficient ETH balance"
    echo "2. Wrong network (not Arbitrum Sepolia)"
    echo "3. Invalid private key"
    echo "4. RPC endpoint issues"
    echo ""
    echo "Try using Arbiscan directly:"
    echo "https://sepolia.arbiscan.io/address/$CONTRACT_ADDRESS"
fi
