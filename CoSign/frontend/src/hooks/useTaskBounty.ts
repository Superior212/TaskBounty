import { useReadContract, useWriteContract, useAccount } from "wagmi";
import {
  TASKBONUTY_ADDRESS,
  TASKBONUTY_ABI,
  TaskStatus,
} from "../contracts/TaskBounty";
import { parseEther, formatEther } from "viem";
import { keccak256, toHex } from "viem";

export const useTaskBounty = () => {
  const { address } = useAccount();

  // Read functions
  const { data: taskCount, refetch: refetchTaskCount } = useReadContract({
    address: TASKBONUTY_ADDRESS,
    abi: TASKBONUTY_ABI,
    functionName: "get_task_count",
  });

  const { data: platformStats } = useReadContract({
    address: TASKBONUTY_ADDRESS,
    abi: TASKBONUTY_ABI,
    functionName: "get_platform_stats",
  });

  const getUserStats = (userAddress: string) => {
    return useReadContract({
      address: TASKBONUTY_ADDRESS,
      abi: TASKBONUTY_ABI,
      functionName: "get_user_stats",
      args: [userAddress as `0x${string}`],
      query: {
        enabled: !!userAddress,
      },
    });
  };

  const getTask = (taskId: string) => {
    return useReadContract({
      address: TASKBONUTY_ADDRESS,
      abi: TASKBONUTY_ABI,
      functionName: "get_task",
      args: [BigInt(taskId)],
      query: {
        enabled: !!taskId,
      },
    });
  };

  // Write functions
  const { writeContractAsync: writeContract } = useWriteContract();

  const initialize = async () => {
    return writeContract({
      address: TASKBONUTY_ADDRESS,
      abi: TASKBONUTY_ABI,
      functionName: "initialize",
    });
  };

  const createTaskWithBounty = async (
    title: string,
    description: string,
    deadlineHours: number,
    bountyEth: string
  ) => {
    const titleHash = keccak256(toHex(title));
    const descriptionHash = keccak256(toHex(description));
    const bounty = parseEther(bountyEth);

    return writeContract({
      address: TASKBONUTY_ADDRESS,
      abi: TASKBONUTY_ABI,
      functionName: "create_task",
      args: [titleHash, descriptionHash, BigInt(deadlineHours)],
      value: bounty,
    });
  };

  const acceptTask = async (taskId: string) => {
    return writeContract({
      address: TASKBONUTY_ADDRESS,
      abi: TASKBONUTY_ABI,
      functionName: "accept_task",
      args: [BigInt(taskId)],
    });
  };

  const submitTask = async (taskId: string) => {
    return writeContract({
      address: TASKBONUTY_ADDRESS,
      abi: TASKBONUTY_ABI,
      functionName: "submit_task",
      args: [BigInt(taskId)],
    });
  };

  const approveAndPay = async (taskId: string) => {
    return writeContract({
      address: TASKBONUTY_ADDRESS,
      abi: TASKBONUTY_ABI,
      functionName: "approve_and_pay",
      args: [BigInt(taskId)],
    });
  };

  const releasePayment = async (taskId: string) => {
    return writeContract({
      address: TASKBONUTY_ADDRESS,
      abi: TASKBONUTY_ABI,
      functionName: "release_payment",
      args: [BigInt(taskId)],
    });
  };

  const raiseDispute = async (taskId: string) => {
    return writeContract({
      address: TASKBONUTY_ADDRESS,
      abi: TASKBONUTY_ABI,
      functionName: "raise_dispute",
      args: [BigInt(taskId)],
    });
  };

  const cancelTask = async (taskId: string) => {
    return writeContract({
      address: TASKBONUTY_ADDRESS,
      abi: TASKBONUTY_ABI,
      functionName: "cancel_task",
      args: [BigInt(taskId)],
    });
  };

  // Helper functions
  const getTaskStatusText = (status: number) => {
    switch (status) {
      case TaskStatus.Open:
        return "Open";
      case TaskStatus.InProgress:
        return "In Progress";
      case TaskStatus.Completed:
        return "Completed";
      case TaskStatus.Disputed:
        return "Disputed";
      default:
        return "Unknown";
    }
  };

  const formatEtherValue = (value: bigint) => {
    return formatEther(value);
  };

  return {
    taskCount: taskCount?.toString() || "0",
    platformStats,
    refetchTaskCount,
    getUserStats,
    getTask,
    initialize,
    createTaskWithBounty,
    acceptTask,
    submitTask,
    approveAndPay,
    releasePayment,
    raiseDispute,
    cancelTask,
    getTaskStatusText,
    formatEtherValue,
    address,
  };
};
