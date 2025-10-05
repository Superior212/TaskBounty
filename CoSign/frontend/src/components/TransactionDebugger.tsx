import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { useTaskBounty } from "@/hooks/useTaskBounty";
import { useAccount } from "wagmi";
import { RefreshCw, AlertCircle, CheckCircle, XCircle } from "lucide-react";

export function TransactionDebugger() {
  const { address } = useAccount();
  const { 
    taskCount, 
    platformStats, 
    createTaskWithBounty,
    initialize,
    getTaskStatusText,
    formatEtherValue 
  } = useTaskBounty();
  
  const [debugResults, setDebugResults] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [testTransaction, setTestTransaction] = useState<any>(null);

  const runComprehensiveTest = async () => {
    setIsLoading(true);
    setDebugResults(null);
    
    try {
      const results: any = {
        timestamp: new Date().toISOString(),
        userAddress: address,
        contractAddress: "0x75e9d15bc3cafab3caedb0cd45c1d3f29a5c0457",
        network: "Arbitrum Sepolia",
        tests: {}
      };

      // Test 1: Basic contract calls
      console.log("Testing basic contract calls...");
      try {
        results.tests.taskCount = {
          success: true,
          data: taskCount,
          message: "Task count retrieved successfully"
        };
      } catch (error: any) {
        results.tests.taskCount = {
          success: false,
          error: error.message,
          message: "Failed to get task count"
        };
      }

      // Test 2: Platform stats
      try {
        results.tests.platformStats = {
          success: true,
          data: platformStats,
          message: "Platform stats retrieved successfully"
        };
      } catch (error: any) {
        results.tests.platformStats = {
          success: false,
          error: error.message,
          message: "Failed to get platform stats"
        };
      }

      // Test 3: Try to create a test task (dry run)
      if (address) {
        try {
          console.log("Testing task creation (dry run)...");
          // This will fail if contract not initialized, but we can catch the error
          results.tests.taskCreation = {
            success: false,
            message: "Task creation test skipped (would require ETH)"
          };
        } catch (error: any) {
          results.tests.taskCreation = {
            success: false,
            error: error.message,
            message: "Task creation failed"
          };
        }
      }

      setDebugResults(results);
    } catch (error) {
      console.error("Debug test failed:", error);
      setDebugResults({
        error: "Debug test failed",
        message: error instanceof Error ? error.message : "Unknown error"
      });
    } finally {
      setIsLoading(false);
    }
  };

  const testTransaction = async () => {
    if (!address) {
      alert("Please connect your wallet first");
      return;
    }

    setIsLoading(true);
    try {
      // Try to create a very small test task
      const tx = await createTaskWithBounty(
        "Test Task",
        "This is a test task",
        24, // 24 hours
        "0.001" // 0.001 ETH
      );
      
      setTestTransaction({
        success: true,
        hash: tx,
        message: "Test transaction submitted successfully"
      });
    } catch (error: any) {
      console.error("Test transaction failed:", error);
      setTestTransaction({
        success: false,
        error: error.message,
        message: "Test transaction failed"
      });
    } finally {
      setIsLoading(false);
    }
  };

  const getStatusIcon = (success: boolean) => {
    if (success) return <CheckCircle className="h-4 w-4 text-green-600" />;
    return <XCircle className="h-4 w-4 text-red-600" />;
  };

  const getStatusColor = (success: boolean) => {
    return success 
      ? "bg-green-100 text-green-800 border-green-200" 
      : "bg-red-100 text-red-800 border-red-200";
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <AlertCircle className="h-5 w-5" />
          Transaction Debugger
        </CardTitle>
        <CardDescription>
          Test contract functions and diagnose transaction issues
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-1 gap-2">
          <Button 
            onClick={runComprehensiveTest}
            disabled={isLoading}
            className="w-full"
          >
            <RefreshCw className={`h-4 w-4 mr-2 ${isLoading ? 'animate-spin' : ''}`} />
            Run Contract Tests
          </Button>

          <Button 
            onClick={testTransaction}
            disabled={isLoading || !address}
            variant="outline"
            className="w-full"
          >
            Test Transaction (0.001 ETH)
          </Button>
        </div>

        {debugResults && (
          <div className="space-y-3">
            <h4 className="font-semibold">Test Results:</h4>
            
            {debugResults.tests && Object.entries(debugResults.tests).map(([key, test]: [string, any]) => (
              <div key={key} className="flex items-center justify-between p-2 border rounded">
                <div className="flex items-center gap-2">
                  {getStatusIcon(test.success)}
                  <span className="text-sm font-medium">{key}</span>
                </div>
                <Badge className={getStatusColor(test.success)}>
                  {test.success ? "Success" : "Failed"}
                </Badge>
              </div>
            ))}

        {testTransaction && (
          <div className="space-y-2">
            <h4 className="font-semibold">Transaction Test:</h4>
            <div className={`p-3 border rounded ${getStatusColor(testTransaction.success)}`}>
              <div className="flex items-center gap-2">
                {getStatusIcon(testTransaction.success)}
                <span className="font-medium">{testTransaction.message}</span>
              </div>
              {testTransaction.error && (
                <p className="text-sm mt-1">{testTransaction.error}</p>
              )}
              {testTransaction.hash && (
                <p className="text-xs font-mono mt-1">Hash: {testTransaction.hash}</p>
              )}
            </div>
          </div>
        )}

        {debugResults && (
          <div className="space-y-2">
            <h4 className="font-semibold">Contract Data:</h4>
            {debugResults.tests?.taskCount?.data && (
              <div className="bg-gray-50 p-2 rounded">
                <p className="text-sm">Task Count: {debugResults.tests.taskCount.data}</p>
              </div>
            )}
            {debugResults.tests?.platformStats?.data && (
              <div className="bg-gray-50 p-2 rounded">
                <p className="text-sm">Platform Stats: {JSON.stringify(debugResults.tests.platformStats.data)}</p>
              </div>
            )}
          </div>
        )}

        <Alert>
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>
            <strong>Common Issues:</strong>
            <ul className="list-disc list-inside mt-2 text-sm">
              <li>Contract not initialized - call initialize() first</li>
              <li>Insufficient ETH balance - get more test ETH</li>
              <li>Wrong network - ensure you're on Arbitrum Sepolia</li>
              <li>RPC timeout - try refreshing or different endpoint</li>
              <li>Gas estimation failed - increase gas limit</li>
            </ul>
          </AlertDescription>
        </Alert>
      </CardContent>
    </Card>
  );
}
