import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useTaskBounty } from "@/hooks/useTaskBounty";
import { useAccount } from "wagmi";
import { AlertCircle, CheckCircle, RefreshCw } from "lucide-react";

export function ContractDebugger() {
  const { address } = useAccount();
  const { taskCount, platformStats, getTask, getUserStats, refetchTaskCount } =
    useTaskBounty();

  const [debugInfo, setDebugInfo] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);

  const runDiagnostics = async () => {
    setIsLoading(true);
    try {
      const info: any = {
        timestamp: new Date().toISOString(),
        userAddress: address,
        contractAddress: "0x75e9d15bc3cafab3caedb0cd45c1d3f29a5c0457",
        network: "Arbitrum Sepolia",
      };

      // Test basic contract calls
      try {
        info.taskCount = taskCount;
        info.taskCountStatus = "✅ Success";
      } catch (error) {
        info.taskCountStatus = `❌ Error: ${error}`;
      }

      try {
        info.platformStats = platformStats;
        info.platformStatsStatus = "✅ Success";
      } catch (error) {
        info.platformStatsStatus = `❌ Error: ${error}`;
      }

      // Test user stats if address exists
      if (address) {
        try {
          const userStats = getUserStats(address);
          info.userStats = userStats.data;
          info.userStatsStatus = "✅ Success";
        } catch (error) {
          info.userStatsStatus = `❌ Error: ${error}`;
        }
      }

      // Test getting a specific task
      try {
        const task1 = getTask("1");
        info.task1Data = task1.data;
        info.task1Status = "✅ Success";
      } catch (error) {
        info.task1Status = `❌ Error: ${error}`;
      }

      setDebugInfo(info);
    } catch (error) {
      console.error("Diagnostics failed:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <AlertCircle className="h-5 w-5" />
          Contract Diagnostics
        </CardTitle>
        <CardDescription>
          Debug contract connection and function calls
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <Button
          onClick={runDiagnostics}
          disabled={isLoading}
          className="w-full">
          <RefreshCw
            className={`h-4 w-4 mr-2 ${isLoading ? "animate-spin" : ""}`}
          />
          Run Diagnostics
        </Button>

        {debugInfo && (
          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-2 text-sm">
              <div>
                <strong>User Address:</strong>
                <p className="font-mono text-xs">
                  {debugInfo.userAddress || "Not connected"}
                </p>
              </div>
              <div>
                <strong>Contract Address:</strong>
                <p className="font-mono text-xs">{debugInfo.contractAddress}</p>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm">Task Count:</span>
                <Badge
                  variant={
                    debugInfo.taskCountStatus?.includes("✅")
                      ? "default"
                      : "destructive"
                  }>
                  {debugInfo.taskCountStatus || "Not tested"}
                </Badge>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm">Platform Stats:</span>
                <Badge
                  variant={
                    debugInfo.platformStatsStatus?.includes("✅")
                      ? "default"
                      : "destructive"
                  }>
                  {debugInfo.platformStatsStatus || "Not tested"}
                </Badge>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm">User Stats:</span>
                <Badge
                  variant={
                    debugInfo.userStatsStatus?.includes("✅")
                      ? "default"
                      : "destructive"
                  }>
                  {debugInfo.userStatsStatus || "Not tested"}
                </Badge>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm">Task #1:</span>
                <Badge
                  variant={
                    debugInfo.task1Status?.includes("✅")
                      ? "default"
                      : "destructive"
                  }>
                  {debugInfo.task1Status || "Not tested"}
                </Badge>
              </div>
            </div>

            {debugInfo.taskCount && (
              <div className="bg-gray-50 p-3 rounded">
                <p className="text-sm font-medium">
                  Current Task Count: {debugInfo.taskCount}
                </p>
              </div>
            )}

            {debugInfo.platformStats && (
              <div className="bg-gray-50 p-3 rounded">
                <p className="text-sm font-medium">Platform Stats:</p>
                <p className="text-xs font-mono">
                  Fee: {debugInfo.platformStats[0]?.toString()}
                  <br />
                  Owner: {debugInfo.platformStats[1]}
                  <br />
                  Balance: {debugInfo.platformStats[2]?.toString()}
                </p>
              </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
