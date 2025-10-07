// RPC endpoint testing utility
export const testRpcEndpoint = async (
  url: string,
  timeout = 10000
): Promise<{
  success: boolean;
  latency: number;
  error?: string;
}> => {
  const startTime = Date.now();

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), timeout);

    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        jsonrpc: "2.0",
        method: "eth_blockNumber",
        params: [],
        id: 1,
      }),
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }

    const data = await response.json();

    if (data.error) {
      throw new Error(data.error.message || "RPC error");
    }

    const latency = Date.now() - startTime;

    return {
      success: true,
      latency,
    };
  } catch (error: any) {
    const latency = Date.now() - startTime;

    return {
      success: false,
      latency,
      error: error.message || "Unknown error",
    };
  }
};

// Test multiple RPC endpoints
export const testMultipleRpcEndpoints = async (endpoints: string[]) => {
  const results = await Promise.all(
    endpoints.map(async (endpoint) => ({
      endpoint,
      ...(await testRpcEndpoint(endpoint)),
    }))
  );

  return results.sort((a, b) => a.latency - b.latency);
};

// Get the best RPC endpoint
export const getBestRpcEndpoint = async (endpoints: string[]) => {
  const results = await testMultipleRpcEndpoints(endpoints);
  const working = results.filter((r) => r.success);

  if (working.length === 0) {
    throw new Error("No working RPC endpoints found");
  }

  return working[0].endpoint;
};

