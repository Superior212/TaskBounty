#!/bin/bash

# Test script for TaskBounty contract
# This script helps debug transaction issues

CONTRACT_ADDRESS="0x75e9d15bc3cafab3caedb0cd45c1d3f29a5c0457"
RPC_URL="https://arbitrum-sepolia.publicnode.com"

echo "🔍 TaskBounty Contract Test Script"
echo "=================================="
echo "Contract: $CONTRACT_ADDRESS"
echo "Network: Arbitrum Sepolia"
echo ""

# Check if cast is installed
if ! command -v cast &> /dev/null; then
    echo "❌ Error: 'cast' command not found"
    echo "Please install Foundry: https://book.getfoundry.sh/getting-started/installation"
    exit 1
fi

echo "✅ Foundry/cast is installed"
echo ""

# Test 1: Check contract is deployed
echo "🧪 Test 1: Contract Deployment Check"
echo "-----------------------------------"
if cast code $CONTRACT_ADDRESS --rpc-url $RPC_URL | grep -q "0x"; then
    echo "✅ Contract is deployed"
else
    echo "❌ Contract not found or not deployed"
    exit 1
fi
echo ""

# Test 2: Check if contract is initialized
echo "🧪 Test 2: Contract Initialization Check"
echo "---------------------------------------"
echo "Calling get_platform_stats()..."
if cast call $CONTRACT_ADDRESS "get_platform_stats()(uint256,address,uint256)" --rpc-url $RPC_URL 2>/dev/null; then
    echo "✅ Contract is initialized"
    PLATFORM_STATS=$(cast call $CONTRACT_ADDRESS "get_platform_stats()(uint256,address,uint256)" --rpc-url $RPC_URL 2>/dev/null)
    echo "Platform Stats: $PLATFORM_STATS"
else
    echo "❌ Contract is NOT initialized"
    echo "You need to call initialize() first"
    echo ""
    echo "To initialize:"
    echo "1. Go to https://sepolia.arbiscan.io/address/$CONTRACT_ADDRESS"
    echo "2. Click 'Contract' → 'Write Contract'"
    echo "3. Connect wallet and call 'initialize'"
    echo "4. Or use the frontend at http://localhost:5176/"
fi
echo ""

# Test 3: Check task count
echo "🧪 Test 3: Task Count Check"
echo "-------------------------"
echo "Calling task_counter()..."
if cast call $CONTRACT_ADDRESS "task_counter()(uint256)" --rpc-url $RPC_URL 2>/dev/null; then
    TASK_COUNT=$(cast call $CONTRACT_ADDRESS "task_counter()(uint256)" --rpc-url $RPC_URL 2>/dev/null)
    echo "✅ Task count: $TASK_COUNT"
else
    echo "❌ Failed to get task count"
fi
echo ""

# Test 4: Check if we can call a specific task
echo "🧪 Test 4: Task Data Check"
echo "-------------------------"
echo "Calling get_task(1)..."
if cast call $CONTRACT_ADDRESS "get_task(uint256)(uint256,address,address,uint256,bytes32,bytes32,uint256,uint8)" 1 --rpc-url $RPC_URL 2>/dev/null; then
    echo "✅ Task #1 data retrieved"
    TASK_DATA=$(cast call $CONTRACT_ADDRESS "get_task(uint256)(uint256,address,address,uint256,bytes32,bytes32,uint256,uint8)" 1 --rpc-url $RPC_URL 2>/dev/null)
    echo "Task Data: $TASK_DATA"
else
    echo "❌ Failed to get task data (task might not exist)"
fi
echo ""

# Test 5: Network connectivity
echo "🧪 Test 5: Network Connectivity"
echo "-------------------------------"
echo "Testing RPC connection..."
if cast block latest --rpc-url $RPC_URL &>/dev/null; then
    LATEST_BLOCK=$(cast block latest --rpc-url $RPC_URL | head -1)
    echo "✅ RPC connection working"
    echo "Latest block: $LATEST_BLOCK"
else
    echo "❌ RPC connection failed"
    echo "Try a different RPC endpoint:"
    echo "- https://arbitrum-sepolia.publicnode.com"
    echo "- https://sepolia-rollup.arbitrum.io/rpc"
fi
echo ""

echo "🎯 Summary"
echo "=========="
echo "If all tests pass, your contract is working correctly."
echo "If tests fail, check the error messages above for solutions."
echo ""
echo "For more help, check:"
echo "- Frontend: http://localhost:5176/"
echo "- Arbiscan: https://sepolia.arbiscan.io/address/$CONTRACT_ADDRESS"
echo "- Troubleshooting: TRANSACTION_TROUBLESHOOTING.md"
