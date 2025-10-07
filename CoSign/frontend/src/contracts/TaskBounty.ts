// TaskBounty Contract ABI and configuration
export const TASKBONUTY_ADDRESS = "0xf7575b3aabbf08f1ed2767def1671052814b1c0c";
export const ARBITRUM_SEPOLIA_RPC = "https://arbitrum-sepolia.publicnode.com";

export const TASKBONUTY_ABI = [
  // View functions
  {
    inputs: [],
    name: "get_task_count",
    outputs: [{ internalType: "uint256", name: "", type: "uint256" }],
    stateMutability: "view",
    type: "function",
  },
  {
    inputs: [{ internalType: "uint256", name: "task_id", type: "uint256" }],
    name: "get_task",
    outputs: [
      { internalType: "address", name: "creator", type: "address" },
      { internalType: "uint256", name: "bounty", type: "uint256" },
      { internalType: "address", name: "assignee", type: "address" },
      { internalType: "uint8", name: "status", type: "uint8" },
      { internalType: "bytes32", name: "title", type: "bytes32" },
      { internalType: "bytes32", name: "description", type: "bytes32" },
      { internalType: "uint256", name: "deadline", type: "uint256" },
    ],
    stateMutability: "view",
    type: "function",
  },
  {
    inputs: [{ internalType: "address", name: "user", type: "address" }],
    name: "get_user_stats",
    outputs: [
      { internalType: "uint256", name: "completed", type: "uint256" },
      { internalType: "uint256", name: "created", type: "uint256" },
    ],
    stateMutability: "view",
    type: "function",
  },
  {
    inputs: [],
    name: "get_platform_stats",
    outputs: [
      { internalType: "uint256", name: "fee", type: "uint256" },
      { internalType: "address", name: "owner", type: "address" },
      { internalType: "uint256", name: "balance", type: "uint256" },
    ],
    stateMutability: "view",
    type: "function",
  },

  // Write functions
  {
    inputs: [],
    name: "initialize",
    outputs: [],
    stateMutability: "nonpayable",
    type: "function",
  },
  {
    inputs: [
      { internalType: "bytes32", name: "title_hash", type: "bytes32" },
      { internalType: "bytes32", name: "description_hash", type: "bytes32" },
      { internalType: "uint256", name: "deadline_hours", type: "uint256" },
    ],
    name: "create_task",
    outputs: [{ internalType: "uint256", name: "", type: "uint256" }],
    stateMutability: "payable",
    type: "function",
  },
  {
    inputs: [{ internalType: "uint256", name: "task_id", type: "uint256" }],
    name: "accept_task",
    outputs: [{ internalType: "bool", name: "", type: "bool" }],
    stateMutability: "nonpayable",
    type: "function",
  },
  {
    inputs: [{ internalType: "uint256", name: "task_id", type: "uint256" }],
    name: "submit_task",
    outputs: [{ internalType: "bool", name: "", type: "bool" }],
    stateMutability: "nonpayable",
    type: "function",
  },
  {
    inputs: [{ internalType: "uint256", name: "task_id", type: "uint256" }],
    name: "approve_and_pay",
    outputs: [{ internalType: "bool", name: "", type: "bool" }],
    stateMutability: "nonpayable",
    type: "function",
  },
  {
    inputs: [{ internalType: "uint256", name: "task_id", type: "uint256" }],
    name: "release_payment",
    outputs: [{ internalType: "bool", name: "", type: "bool" }],
    stateMutability: "nonpayable",
    type: "function",
  },
  {
    inputs: [{ internalType: "uint256", name: "task_id", type: "uint256" }],
    name: "raise_dispute",
    outputs: [{ internalType: "bool", name: "", type: "bool" }],
    stateMutability: "nonpayable",
    type: "function",
  },
  {
    inputs: [{ internalType: "uint256", name: "task_id", type: "uint256" }],
    name: "cancel_task",
    outputs: [{ internalType: "bool", name: "", type: "bool" }],
    stateMutability: "nonpayable",
    type: "function",
  },

  // Events
  {
    anonymous: false,
    inputs: [
      {
        indexed: true,
        internalType: "uint256",
        name: "task_id",
        type: "uint256",
      },
      {
        indexed: true,
        internalType: "address",
        name: "creator",
        type: "address",
      },
      {
        indexed: false,
        internalType: "uint256",
        name: "bounty",
        type: "uint256",
      },
      {
        indexed: false,
        internalType: "bytes32",
        name: "title",
        type: "bytes32",
      },
      {
        indexed: false,
        internalType: "bytes32",
        name: "description",
        type: "bytes32",
      },
      {
        indexed: false,
        internalType: "uint256",
        name: "deadline",
        type: "uint256",
      },
    ],
    name: "TaskCreated",
    type: "event",
  },
  {
    anonymous: false,
    inputs: [
      {
        indexed: true,
        internalType: "uint256",
        name: "task_id",
        type: "uint256",
      },
      {
        indexed: true,
        internalType: "address",
        name: "assignee",
        type: "address",
      },
    ],
    name: "TaskAccepted",
    type: "event",
  },
  {
    anonymous: false,
    inputs: [
      {
        indexed: true,
        internalType: "uint256",
        name: "task_id",
        type: "uint256",
      },
      {
        indexed: true,
        internalType: "address",
        name: "assignee",
        type: "address",
      },
    ],
    name: "TaskSubmitted",
    type: "event",
  },
  {
    anonymous: false,
    inputs: [
      {
        indexed: true,
        internalType: "uint256",
        name: "task_id",
        type: "uint256",
      },
      {
        indexed: true,
        internalType: "address",
        name: "assignee",
        type: "address",
      },
      {
        indexed: false,
        internalType: "uint256",
        name: "amount",
        type: "uint256",
      },
    ],
    name: "TaskPaid",
    type: "event",
  },
  {
    anonymous: false,
    inputs: [
      {
        indexed: true,
        internalType: "uint256",
        name: "task_id",
        type: "uint256",
      },
      {
        indexed: true,
        internalType: "address",
        name: "creator",
        type: "address",
      },
    ],
    name: "DisputeRaised",
    type: "event",
  },
] as const;

export const TaskStatus = {
  Open: 0,
  InProgress: 1,
  Completed: 2,
  Disputed: 3,
} as const;

export interface Task {
  id: string;
  creator: string;
  bounty: string;
  assignee: string;
  status: (typeof TaskStatus)[keyof typeof TaskStatus];
  title: string;
  description: string;
  deadline: number;
}

export interface UserStats {
  completed: string;
  created: string;
}

export interface PlatformStats {
  fee: string;
  owner: string;
  balance: string;
}
