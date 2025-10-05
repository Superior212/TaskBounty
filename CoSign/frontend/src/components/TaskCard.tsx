import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useTaskBounty } from "@/hooks/useTaskBounty";
import { TaskStatus } from "@/contracts/TaskBounty";
import { formatEther } from "viem";

interface TaskCardProps {
  taskId: string;
  creator: string;
  bounty: string;
  assignee: string;
  status: number;
  title: string;
  description: string;
  deadline: number;
  userAddress?: string;
  onAction?: () => void;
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
  const {
    acceptTask,
    submitTask,
    approveAndPay,
    releasePayment,
    raiseDispute,
    cancelTask,
    getTaskStatusText,
    formatEtherValue,
  } = useTaskBounty();

  const isCreator = userAddress?.toLowerCase() === creator.toLowerCase();
  const isAssignee = userAddress?.toLowerCase() === assignee.toLowerCase();
  const isDeadlinePassed = Date.now() / 1000 > Number(deadline);

  const getStatusColor = (status: number) => {
    switch (status) {
      case TaskStatus.Open:
        return "bg-green-100 text-green-800";
      case TaskStatus.InProgress:
        return "bg-blue-100 text-blue-800";
      case TaskStatus.Completed:
        return "bg-yellow-100 text-yellow-800";
      case TaskStatus.Disputed:
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const handleAction = async (action: () => Promise<any>) => {
    try {
      await action();
      onAction?.();
    } catch (error) {
      console.error("Transaction failed:", error);
    }
  };

  const renderActionButton = () => {
    if (status === TaskStatus.Open && !isCreator && !isAssignee) {
      return (
        <Button
          onClick={() => handleAction(() => acceptTask(taskId))}
          className="w-full">
          Accept Task
        </Button>
      );
    }

    if (status === TaskStatus.InProgress && isAssignee) {
      return (
        <Button
          onClick={() => handleAction(() => submitTask(taskId))}
          className="w-full">
          Submit Task
        </Button>
      );
    }

    if (status === TaskStatus.Completed && isCreator) {
      return (
        <div className="flex gap-2">
          <Button
            onClick={() => handleAction(() => approveAndPay(taskId))}
            className="flex-1">
            Approve & Pay
          </Button>
          <Button
            onClick={() => handleAction(() => raiseDispute(taskId))}
            variant="destructive"
            className="flex-1">
            Raise Dispute
          </Button>
        </div>
      );
    }

    if (status === TaskStatus.Open && isCreator) {
      return (
        <Button
          onClick={() => handleAction(() => cancelTask(taskId))}
          variant="destructive"
          className="w-full">
          Cancel Task
        </Button>
      );
    }

    if (status === TaskStatus.Completed && !isCreator && !isAssignee) {
      return (
        <Button
          onClick={() => handleAction(() => releasePayment(taskId))}
          className="w-full">
          Release Payment
        </Button>
      );
    }

    return null;
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <div className="flex justify-between items-start">
          <div>
            <CardTitle className="text-lg">{title}</CardTitle>
            <CardDescription className="mt-1">
              Created by: {creator.slice(0, 6)}...{creator.slice(-4)}
            </CardDescription>
          </div>
          <Badge className={getStatusColor(status)}>
            {getTaskStatusText(status)}
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div>
            <p className="text-sm text-gray-600 mb-2">{description}</p>
          </div>

          <div className="flex justify-between items-center">
            <div>
              <p className="text-sm font-medium">Bounty</p>
              <p className="text-lg font-bold text-green-600">
                {formatEtherValue(BigInt(bounty))} ETH
              </p>
            </div>
            <div>
              <p className="text-sm font-medium">Deadline</p>
              <p className="text-sm text-gray-600">
                {new Date(Number(deadline) * 1000).toLocaleDateString()}
              </p>
            </div>
          </div>

          {assignee !== "0x0000000000000000000000000000000000000000" && (
            <div>
              <p className="text-sm font-medium">Assignee</p>
              <p className="text-sm text-gray-600">
                {assignee.slice(0, 6)}...{assignee.slice(-4)}
              </p>
            </div>
          )}

          {isDeadlinePassed && status === TaskStatus.Open && (
            <div className="bg-red-50 border border-red-200 rounded-md p-2">
              <p className="text-sm text-red-600">⚠️ Deadline has passed</p>
            </div>
          )}

          {renderActionButton()}
        </div>
      </CardContent>
    </Card>
  );
}
