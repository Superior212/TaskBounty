#!/bin/bash

# Comprehensive contract initialization checker
CONTRACT_ADDRESS="0xf7575b3aabbf08f1ed2767def1671052814b1c0c"
RPC_URL="https://arbitrum-sepolia.publicnode.com"

echo "🔍 TaskBounty Contract Initialization Checker"
echo "============================================="
echo "Contract: $CONTRACT_ADDRESS"
echo "Network: Arbitrum Sepolia"
echo ""

# Function to test RPC endpoint
test_rpc() {
    local endpoint=$1
    echo "Testing RPC endpoint: $endpoint"
    
    if curl -s -X POST "$endpoint" \
        -H "Content-Type: application/json" \
        -d '{"jsonrpc":"2.0","method":"eth_blockNumber","params":[],"id":1}' \
        --max-time 10 > /dev/null 2>&1; then
        echo "✅ RPC endpoint working"
        return 0
    else
        echo "❌ RPC endpoint failed"
        return 1
    fi
}

# Test multiple RPC endpoints
echo "🧪 Testing RPC Endpoints"
echo "------------------------"
RPC_ENDPOINTS=(
    "https://arbitrum-sepolia.publicnode.com"
    "https://sepolia-rollup.arbitrum.io/rpc"
    "https://arbitrum-sepolia.infura.io/v3/9aa3d95b3bc440fa88ea12eaa4456161"
)

WORKING_RPC=""
for endpoint in "${RPC_ENDPOINTS[@]}"; do
    if test_rpc "$endpoint"; then
        WORKING_RPC="$endpoint"
        break
    fi
done

if [ -z "$WORKING_RPC" ]; then
    echo "❌ No working RPC endpoints found"
    exit 1
fi

echo "✅ Using RPC: $WORKING_RPC"
echo ""

# Check contract deployment
echo "🧪 Contract Deployment Check"
echo "-----------------------------"
if cast code $CONTRACT_ADDRESS --rpc-url "$WORKING_RPC" | grep -q "0x"; then
    echo "✅ Contract is deployed"
else
    echo "❌ Contract not found"
    exit 1
fi
echo ""

# Check initialization status with multiple methods
echo "🧪 Initialization Status Check"
echo "------------------------------"

# Method 1: Check platform stats
echo "Method 1: Checking platform stats..."
PLATFORM_STATS=$(cast call $CONTRACT_ADDRESS "get_platform_stats()(uint256,address,uint256)" --rpc-url "$WORKING_RPC" 2>/dev/null)
if [ $? -eq 0 ] && [ -n "$PLATFORM_STATS" ]; then
    echo "✅ Platform stats retrieved: $PLATFORM_STATS"
    echo "✅ Contract appears to be INITIALIZED"
    INITIALIZED=true
else
    echo "❌ Failed to get platform stats"
    echo "❌ Contract appears to be NOT INITIALIZED"
    INITIALIZED=false
fi
echo ""

# Method 2: Check task counter
echo "Method 2: Checking task counter..."
TASK_COUNT=$(cast call $CONTRACT_ADDRESS "task_counter()(uint256)" --rpc-url "$WORKING_RPC" 2>/dev/null)
if [ $? -eq 0 ] && [ -n "$TASK_COUNT" ]; then
    echo "✅ Task counter retrieved: $TASK_COUNT"
else
    echo "❌ Failed to get task counter"
fi
echo ""

# Method 3: Check if we can call a specific task
echo "Method 3: Testing task retrieval..."
TASK_DATA=$(cast call $CONTRACT_ADDRESS "get_task(uint256)(uint256,address,address,uint256,bytes32,bytes32,uint256,uint8)" 1 --rpc-url "$WORKING_RPC" 2>/dev/null)
if [ $? -eq 0 ] && [ -n "$TASK_DATA" ]; then
    echo "✅ Task data retrieved: $TASK_DATA"
else
    echo "❌ Failed to get task data (task might not exist)"
fi
echo ""

# Summary
echo "🎯 Summary"
echo "=========="
if [ "$INITIALIZED" = true ]; then
    echo "✅ Contract is INITIALIZED and ready to use"
    echo ""
    echo "If transactions are still failing, check:"
    echo "1. You have enough ETH for gas fees"
    echo "2. You're on the correct network (Arbitrum Sepolia)"
    echo "3. Your wallet is properly connected"
    echo "4. Try refreshing the frontend page"
    echo ""
    echo "Frontend: http://localhost:5176/"
    echo "Arbiscan: https://sepolia.arbiscan.io/address/$CONTRACT_ADDRESS"
else
    echo "❌ Contract is NOT INITIALIZED"
    echo ""
    echo "To initialize:"
    echo "1. Go to https://sepolia.arbiscan.io/address/$CONTRACT_ADDRESS"
    echo "2. Click 'Contract' → 'Write Contract'"
    echo "3. Connect wallet and call 'initialize'"
    echo "4. Or use the frontend at http://localhost:5176/"
    echo ""
    echo "After initialization, run this script again to verify."
fi
