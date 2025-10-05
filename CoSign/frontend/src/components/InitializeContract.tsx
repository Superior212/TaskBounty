import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { useTaskBounty } from "@/hooks/useTaskBounty";
import { AlertCircle, CheckCircle } from "lucide-react";

export function InitializeContract() {
  const [isLoading, setIsLoading] = useState(false);
  const [isInitialized, setIsInitialized] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const { initialize } = useTaskBounty();

  const handleInitialize = async () => {
    setIsLoading(true);
    setError(null);

    try {
      await initialize();
      setIsInitialized(true);
    } catch (err: any) {
      console.error("Failed to initialize contract:", err);
      setError(err.message || "Failed to initialize contract");
    } finally {
      setIsLoading(false);
    }
  };

  if (isInitialized) {
    return (
      <Alert className="border-green-200 bg-green-50">
        <CheckCircle className="h-4 w-4 text-green-600" />
        <AlertDescription className="text-green-800">
          Contract has been successfully initialized! You can now create and
          manage tasks.
        </AlertDescription>
      </Alert>
    );
  }

  return (
    <Card className="border-orange-200 bg-orange-50">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-orange-800">
          <AlertCircle className="h-5 w-5" />
          Contract Not Initialized
        </CardTitle>
        <CardDescription className="text-orange-700">
          The TaskBounty contract needs to be initialized before you can use it.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="text-sm text-orange-700">
          <p className="mb-2">To initialize the contract:</p>
          <ul className="list-disc list-inside space-y-1 ml-4">
            <li>Make sure your wallet is connected</li>
            <li>Ensure you have some ETH for gas fees</li>
            <li>Click the "Initialize Contract" button below</li>
          </ul>
        </div>

        {error && (
          <Alert className="border-red-200 bg-red-50">
            <AlertCircle className="h-4 w-4 text-red-600" />
            <AlertDescription className="text-red-800">
              {error}
            </AlertDescription>
          </Alert>
        )}

        <Button
          onClick={handleInitialize}
          disabled={isLoading}
          className="w-full bg-orange-600 hover:bg-orange-700">
          {isLoading ? "Initializing..." : "Initialize Contract"}
        </Button>
      </CardContent>
    </Card>
  );
}
