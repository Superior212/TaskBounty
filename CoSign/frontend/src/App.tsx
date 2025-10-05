import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { WagmiProvider, createConfig, http } from "wagmi";
import { arbitrumSepolia } from "wagmi/chains";
import { injected, metaMask, walletConnect } from "wagmi/connectors";
import { RainbowKitProvider, getDefaultConfig } from "@rainbow-me/rainbowkit";
import { arbitrumSepoliaTransport } from "./config/rpc";
import { TaskList } from "./components/TaskList";
import { StatsCard } from "./components/StatsCard";
import { InitializeContract } from "./components/InitializeContract";
import { ContractDebugger } from "./components/ContractDebugger";
import { TransactionDebugger } from "./components/TransactionDebugger";
import { ConnectionStatus } from "./components/ConnectionStatus";
import { ConnectButton } from "@rainbow-me/rainbowkit";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TASKBONUTY_ADDRESS } from "./contracts/TaskBounty";
import "@rainbow-me/rainbowkit/styles.css";
import "./index.css";

const queryClient = new QueryClient();

const config = getDefaultConfig({
  appName: "TaskBounty",
  projectId: "YOUR_PROJECT_ID", // Get from https://cloud.walletconnect.com
  chains: [arbitrumSepolia],
  connectors: [injected, metaMask, walletConnect],
  transports: {
    [arbitrumSepolia.id]: arbitrumSepoliaTransport,
  },
});

function App() {
  return (
    <WagmiProvider config={config}>
      <QueryClientProvider client={queryClient}>
        <RainbowKitProvider>
          <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
            <header className="border-b bg-white/80 backdrop-blur-sm">
              <div className="container mx-auto px-4 py-4">
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-4">
                    <h1 className="text-2xl font-bold text-gray-900">
                      TaskBounty
                    </h1>
                    <Badge variant="outline" className="text-xs">
                      Arbitrum Sepolia
                    </Badge>
                  </div>
                  <ConnectButton />
                </div>
              </div>
            </header>

            <main className="container mx-auto px-4 py-8">
              <div className="space-y-8">
                {/* Contract Info Card */}
                <Card>
                  <CardHeader>
                    <CardTitle>Contract Information</CardTitle>
                    <CardDescription>
                      TaskBounty is deployed on Arbitrum Sepolia testnet
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium">
                          Contract Address:
                        </span>
                        <code className="text-xs bg-gray-100 px-2 py-1 rounded">
                          {TASKBONUTY_ADDRESS}
                        </code>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium">Network:</span>
                        <Badge variant="secondary">Arbitrum Sepolia</Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Contract Initialization */}
                <InitializeContract />

                {/* Connection Status */}
                <ConnectionStatus />

                {/* Contract Debugger */}
                <ContractDebugger />

                {/* Transaction Debugger */}
                <TransactionDebugger />

                {/* Stats */}
                <StatsCard />

                {/* Main Content */}
                <Tabs defaultValue="tasks" className="w-full">
                  <TabsList className="grid w-full grid-cols-3">
                    <TabsTrigger value="tasks">Tasks</TabsTrigger>
                    <TabsTrigger value="debug">Debug</TabsTrigger>
                    <TabsTrigger value="about">About</TabsTrigger>
                  </TabsList>

                  <TabsContent value="tasks" className="mt-6">
                    <TaskList />
                  </TabsContent>

                  <TabsContent value="debug" className="mt-6">
                    <div className="space-y-6">
                      <Card>
                        <CardHeader>
                          <CardTitle>Transaction Debugging</CardTitle>
                          <CardDescription>
                            Common issues and solutions for transaction reverts
                          </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          <div>
                            <h3 className="font-semibold mb-2">
                              Common Revert Reasons:
                            </h3>
                            <ul className="list-disc list-inside space-y-1 text-sm text-gray-600">
                              <li>
                                <strong>Insufficient ETH:</strong> Not enough
                                ETH for bounty or gas
                              </li>
                              <li>
                                <strong>Wrong Network:</strong> Make sure you're
                                on Arbitrum Sepolia
                              </li>
                              <li>
                                <strong>Contract Not Initialized:</strong> Run
                                initialize() first
                              </li>
                              <li>
                                <strong>Invalid Parameters:</strong> Check
                                function arguments
                              </li>
                              <li>
                                <strong>Task Status:</strong> Task might be in
                                wrong state
                              </li>
                              <li>
                                <strong>Deadline Passed:</strong> Task deadline
                                has expired
                              </li>
                              <li>
                                <strong>Already Assigned:</strong> Task already
                                has an assignee
                              </li>
                            </ul>
                          </div>

                          <div>
                            <h3 className="font-semibold mb-2">
                              Debugging Steps:
                            </h3>
                            <ol className="list-decimal list-inside space-y-1 text-sm text-gray-600">
                              <li>
                                Check you have enough ETH for gas + bounty
                              </li>
                              <li>Verify you're on Arbitrum Sepolia testnet</li>
                              <li>Ensure contract is initialized</li>
                              <li>Check task status before interacting</li>
                              <li>Verify task deadline hasn't passed</li>
                              <li>
                                Make sure you're the right user
                                (creator/assignee)
                              </li>
                            </ol>
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  </TabsContent>

                  <TabsContent value="about" className="mt-6">
                    <div className="space-y-6">
                      <Card>
                        <CardHeader>
                          <CardTitle>About TaskBounty</CardTitle>
                          <CardDescription>
                            A decentralized task marketplace built on Arbitrum
                            Stylus
                          </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          <div>
                            <h3 className="font-semibold mb-2">
                              How it works:
                            </h3>
                            <ol className="list-decimal list-inside space-y-2 text-sm text-gray-600">
                              <li>Initialize the contract (one-time setup)</li>
                              <li>Create tasks with ETH bounties</li>
                              <li>Workers accept and complete tasks</li>
                              <li>Automatic payment upon completion</li>
                              <li>Built-in dispute resolution system</li>
                            </ol>
                          </div>

                          <div>
                            <h3 className="font-semibold mb-2">Features:</h3>
                            <ul className="list-disc list-inside space-y-1 text-sm text-gray-600">
                              <li>Decentralized task marketplace</li>
                              <li>ETH-based bounties</li>
                              <li>Dispute resolution mechanism</li>
                              <li>User reputation system</li>
                              <li>Platform fee management</li>
                            </ul>
                          </div>

                          <div>
                            <h3 className="font-semibold mb-2">
                              Getting Started:
                            </h3>
                            <ol className="list-decimal list-inside space-y-2 text-sm text-gray-600">
                              <li>Connect your wallet to Arbitrum Sepolia</li>
                              <li>
                                Get test ETH from the{" "}
                                <a
                                  href="https://faucet.arbitrum.io/"
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="text-blue-600 hover:underline">
                                  Arbitrum faucet
                                </a>
                              </li>
                              <li>Initialize the contract (one-time)</li>
                              <li>Create or accept tasks</li>
                              <li>Earn ETH by completing tasks</li>
                            </ol>
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  </TabsContent>
                </Tabs>
              </div>
            </main>
          </div>
        </RainbowKitProvider>
      </QueryClientProvider>
    </WagmiProvider>
  );
}

export default App;
