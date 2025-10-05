import { http, fallback } from "wagmi";

// Multiple RPC endpoints for better reliability
const rpcEndpoints = [
  "https://sepolia-rollup.arbitrum.io/rpc",
  "https://arbitrum-sepolia.publicnode.com",
  "https://arbitrum-sepolia.infura.io/v3/9aa3d95b3bc440fa88ea12eaa4456161",
  "https://arbitrum-sepolia.g.alchemy.com/v2/demo",
];

// Create fallback transport with multiple endpoints
export const arbitrumSepoliaTransport = fallback(
  rpcEndpoints.map((url) =>
    http(url, {
      timeout: 15000, // 15 second timeout
      retryCount: 2,
      retryDelay: 1000,
    })
  )
);

// Alternative single endpoint with better error handling
export const singleRpcTransport = http(
  "https://arbitrum-sepolia.publicnode.com",
  {
    timeout: 20000, // 20 second timeout
    retryCount: 3,
    retryDelay: 2000,
    batch: true, // Enable request batching
  }
);
