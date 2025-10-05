import { useState, useEffect } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { useAccount, useChainId } from "wagmi";
import { arbitrumSepolia } from "wagmi/chains";
import { Wifi, WifiOff, RefreshCw, AlertTriangle } from "lucide-react";

export function ConnectionStatus() {
  const { address, isConnected } = useAccount();
  const chainId = useChainId();
  const [connectionStatus, setConnectionStatus] = useState<{
    rpc: "connected" | "disconnected" | "checking";
    network: "correct" | "incorrect" | "unknown";
    wallet: "connected" | "disconnected";
  }>({
    rpc: "checking",
    network: "unknown",
    wallet: isConnected ? "connected" : "disconnected",
  });

  const [isChecking, setIsChecking] = useState(false);

  const checkConnection = async () => {
    setIsChecking(true);
    setConnectionStatus((prev) => ({ ...prev, rpc: "checking" }));

    try {
      // Test RPC connection by making a simple call
      const response = await fetch("https://arbitrum-sepolia.publicnode.com", {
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
        signal: AbortSignal.timeout(10000), // 10 second timeout
      });

      if (response.ok) {
        setConnectionStatus((prev) => ({ ...prev, rpc: "connected" }));
      } else {
        setConnectionStatus((prev) => ({ ...prev, rpc: "disconnected" }));
      }
    } catch (error) {
      console.error("RPC connection test failed:", error);
      setConnectionStatus((prev) => ({ ...prev, rpc: "disconnected" }));
    }

    // Check network
    if (chainId === arbitrumSepolia.id) {
      setConnectionStatus((prev) => ({ ...prev, network: "correct" }));
    } else {
      setConnectionStatus((prev) => ({ ...prev, network: "incorrect" }));
    }

    // Check wallet
    setConnectionStatus((prev) => ({
      ...prev,
      wallet: isConnected ? "connected" : "disconnected",
    }));

    setIsChecking(false);
  };

  useEffect(() => {
    checkConnection();
  }, [isConnected, chainId]);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "connected":
      case "correct":
        return <Wifi className="h-4 w-4 text-green-600" />;
      case "disconnected":
      case "incorrect":
        return <WifiOff className="h-4 w-4 text-red-600" />;
      case "checking":
        return <RefreshCw className="h-4 w-4 text-yellow-600 animate-spin" />;
      default:
        return <AlertTriangle className="h-4 w-4 text-yellow-600" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "connected":
      case "correct":
        return "bg-green-100 text-green-800 border-green-200";
      case "disconnected":
      case "incorrect":
        return "bg-red-100 text-red-800 border-red-200";
      case "checking":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const allConnected =
    connectionStatus.rpc === "connected" &&
    connectionStatus.network === "correct" &&
    connectionStatus.wallet === "connected";

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          {allConnected ? (
            <Wifi className="h-5 w-5 text-green-600" />
          ) : (
            <WifiOff className="h-5 w-5 text-red-600" />
          )}
          Connection Status
        </CardTitle>
        <CardDescription>
          Check your wallet and network connection
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-1 gap-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              {getStatusIcon(connectionStatus.wallet)}
              <span className="text-sm font-medium">Wallet</span>
            </div>
            <Badge className={getStatusColor(connectionStatus.wallet)}>
              {connectionStatus.wallet === "connected"
                ? "Connected"
                : "Disconnected"}
            </Badge>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              {getStatusIcon(connectionStatus.network)}
              <span className="text-sm font-medium">Network</span>
            </div>
            <Badge className={getStatusColor(connectionStatus.network)}>
              {connectionStatus.network === "correct"
                ? "Arbitrum Sepolia"
                : "Wrong Network"}
            </Badge>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              {getStatusIcon(connectionStatus.rpc)}
              <span className="text-sm font-medium">RPC</span>
            </div>
            <Badge className={getStatusColor(connectionStatus.rpc)}>
              {connectionStatus.rpc === "connected"
                ? "Connected"
                : connectionStatus.rpc === "checking"
                ? "Checking..."
                : "Disconnected"}
            </Badge>
          </div>
        </div>

        {!allConnected && (
          <Alert>
            <AlertTriangle className="h-4 w-4" />
            <AlertDescription>
              {connectionStatus.wallet === "disconnected" &&
                "Please connect your wallet. "}
              {connectionStatus.network === "incorrect" &&
                "Please switch to Arbitrum Sepolia network. "}
              {connectionStatus.rpc === "disconnected" &&
                "RPC connection failed. Try refreshing or check your internet connection."}
            </AlertDescription>
          </Alert>
        )}

        <Button
          onClick={checkConnection}
          disabled={isChecking}
          variant="outline"
          className="w-full">
          <RefreshCw
            className={`h-4 w-4 mr-2 ${isChecking ? "animate-spin" : ""}`}
          />
          {isChecking ? "Checking..." : "Refresh Status"}
        </Button>

        {address && (
          <div className="bg-gray-50 p-3 rounded">
            <p className="text-xs text-gray-600">Connected Address:</p>
            <p className="font-mono text-sm">{address}</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
