import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { useTaskBounty } from "@/hooks/useTaskBounty";
import { Plus, AlertCircle } from "lucide-react";

export function CreateTaskDialog() {
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [deadlineHours, setDeadlineHours] = useState("");
  const [bounty, setBounty] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const { createTaskWithBounty } = useTaskBounty();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !description || !deadlineHours || !bounty) {
      setError("Please fill in all fields");
      return;
    }

    // Validate inputs
    if (parseFloat(bounty) <= 0) {
      setError("Bounty must be greater than 0 ETH");
      return;
    }

    if (parseInt(deadlineHours) <= 0) {
      setError("Deadline must be at least 1 hour");
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      await createTaskWithBounty(
        title,
        description,
        parseInt(deadlineHours),
        bounty
      );
      setOpen(false);
      setTitle("");
      setDescription("");
      setDeadlineHours("");
      setBounty("");
    } catch (error: any) {
      console.error("Failed to create task:", error);

      // Parse common error messages
      let errorMessage = "Failed to create task";

      if (error.message?.includes("insufficient funds")) {
        errorMessage =
          "Insufficient ETH balance. Please get more test ETH from the faucet.";
      } else if (error.message?.includes("execution reverted")) {
        errorMessage =
          "Transaction reverted. Check that the contract is initialized and you have enough ETH.";
      } else if (error.message?.includes("user rejected")) {
        errorMessage = "Transaction was rejected by user.";
      } else if (error.message?.includes("gas")) {
        errorMessage = "Gas estimation failed. Try increasing gas limit.";
      } else if (error.message) {
        errorMessage = error.message;
      }

      setError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="flex items-center gap-2">
          <Plus className="h-4 w-4" />
          Create Task
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Create New Task</DialogTitle>
          <DialogDescription>
            Create a new task with a bounty. Workers can accept and complete it.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <Alert className="border-red-200 bg-red-50">
              <AlertCircle className="h-4 w-4 text-red-600" />
              <AlertDescription className="text-red-800">
                {error}
              </AlertDescription>
            </Alert>
          )}

          <div className="space-y-2">
            <Label htmlFor="title">Task Title</Label>
            <Input
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter task title"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Input
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe the task in detail"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="deadline">Deadline (hours)</Label>
            <Input
              id="deadline"
              type="number"
              value={deadlineHours}
              onChange={(e) => setDeadlineHours(e.target.value)}
              placeholder="24"
              min="1"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="bounty">Bounty (ETH)</Label>
            <Input
              id="bounty"
              type="number"
              step="0.001"
              value={bounty}
              onChange={(e) => setBounty(e.target.value)}
              placeholder="0.1"
              min="0.001"
              required
            />
            <p className="text-xs text-gray-500">
              Make sure you have enough ETH for gas fees + bounty amount
            </p>
          </div>

          <div className="flex justify-end gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                setOpen(false);
                setError(null);
              }}>
              Cancel
            </Button>
            <Button type="submit" disabled={isLoading}>
              {isLoading ? "Creating..." : "Create Task"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
