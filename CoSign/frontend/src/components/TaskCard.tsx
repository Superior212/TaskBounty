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
import {
  Clock,
  User,
  DollarSign,
  CheckCircle,
  AlertCircle,
} from "lucide-react";

interface TaskCardProps {
  taskId: string;
  creator: string;
  bounty: string;
  assignee: string;
  status: number;
  title: string;
  description: string;
  deadline: string;
  userAddress?: string;
  onAction: () => void;
}

export function TaskCard({
  taskId,
  creator,
  bounty,
  assignee,
  status,
  title,
  description,
  deadline,
  userAddress,
  onAction,
}: TaskCardProps) {
  const { acceptTask, submitTask, raiseDispute } = useTaskBounty();
  const [isLoading, setIsLoading] = useState(false);

  const getStatusInfo = (status: number) => {
    switch (status) {
      case 0:
        return { text: "Open", variant: "default" as const, icon: Clock };
      case 1:
        return {
          text: "In Progress",
          variant: "secondary" as const,
          icon: User,
        };
      case 2:
        return {
          text: "Completed",
          variant: "default" as const,
          icon: CheckCircle,
        };
      case 3:
        return {
          text: "Disputed",
          variant: "destructive" as const,
          icon: AlertCircle,
        };
      default:
        return { text: "Unknown", variant: "outline" as const, icon: Clock };
    }
  };

  const statusInfo = getStatusInfo(status);
  const StatusIcon = statusInfo.icon;

  const formatBounty = (bounty: string) => {
    const ethValue = Number(bounty) / 1e18;
    return `${ethValue.toFixed(4)} ETH`;
  };

  const formatDeadline = (deadline: string) => {
    const deadlineDate = new Date(Number(deadline) * 1000);
    const now = new Date();
    const diffMs = deadlineDate.getTime() - now.getTime();
    const diffDays = Math.ceil(diffMs / (1000 * 60 * 60 * 24));

    if (diffDays < 0) return "Expired";
    if (diffDays === 0) return "Today";
    if (diffDays === 1) return "Tomorrow";
    return `${diffDays} days left`;
  };

  const isExpired = Number(deadline) * 1000 < Date.now();
  const isCreator = userAddress?.toLowerCase() === creator.toLowerCase();
  const isAssignee = userAddress?.toLowerCase() === assignee.toLowerCase();
  const canAccept = status === 0 && !isCreator && !isAssignee && !isExpired;
  const canComplete = status === 1 && isAssignee && !isExpired;
  const canDispute =
    (status === 1 || status === 2) && (isCreator || isAssignee) && !isExpired;

  const handleAccept = async () => {
    if (!canAccept) return;
    setIsLoading(true);
    try {
      await acceptTask(taskId);
      onAction();
    } catch (error) {
      console.error("Failed to accept task:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleComplete = async () => {
    if (!canComplete) return;
    setIsLoading(true);
    try {
      await submitTask(taskId);
      onAction();
    } catch (error) {
      console.error("Failed to complete task:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDispute = async () => {
    if (!canDispute) return;
    setIsLoading(true);
    try {
      await raiseDispute(taskId);
      onAction();
    } catch (error) {
      console.error("Failed to dispute task:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="h-full flex flex-col">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="space-y-1">
            <CardTitle className="text-lg line-clamp-2">{title}</CardTitle>
            <CardDescription className="line-clamp-2">
              {description}
            </CardDescription>
          </div>
          <Badge
            variant={statusInfo.variant}
            className="ml-2 flex items-center gap-1">
            <StatusIcon className="h-3 w-3" />
            {statusInfo.text}
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="flex-1 flex flex-col justify-between">
        <div className="space-y-3">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Bounty:</span>
            <span className="font-semibold flex items-center gap-1">
              <DollarSign className="h-4 w-4" />
              {formatBounty(bounty)}
            </span>
          </div>

          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Deadline:</span>
            <span className={isExpired ? "text-red-500" : ""}>
              {formatDeadline(deadline)}
            </span>
          </div>

          {assignee !== "0x0000000000000000000000000000000000000000" && (
            <div className="text-sm">
              <span className="text-muted-foreground">Assignee: </span>
              <span className="font-mono text-xs">
                {assignee.slice(0, 6)}...{assignee.slice(-4)}
              </span>
            </div>
          )}
        </div>

        <div className="mt-4 space-y-2">
          {canAccept && (
            <Button
              onClick={handleAccept}
              disabled={isLoading}
              className="w-full">
              Accept Task
            </Button>
          )}

          {canComplete && (
            <Button
              onClick={handleComplete}
              disabled={isLoading}
              className="w-full"
              variant="default">
              Mark Complete
            </Button>
          )}

          {canDispute && (
            <Button
              onClick={handleDispute}
              disabled={isLoading}
              className="w-full"
              variant="destructive">
              Dispute
            </Button>
          )}

          {isExpired && status === 0 && (
            <div className="text-center text-sm text-red-500">
              This task has expired
            </div>
          )}

          {!canAccept && !canComplete && !canDispute && !isExpired && (
            <div className="text-center text-sm text-muted-foreground">
              {isCreator ? "You created this task" : "No actions available"}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
