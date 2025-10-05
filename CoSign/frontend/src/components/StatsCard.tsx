import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useTaskBounty } from "@/hooks/useTaskBounty";
import { useAccount } from "wagmi";
import { Users, DollarSign, TrendingUp, Award } from "lucide-react";

export function StatsCard() {
  const { taskCount, platformStats, getUserStats, address } = useTaskBounty();
  const { data: userStats } = getUserStats(address || "");

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Total Tasks</CardTitle>
          <TrendingUp className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{taskCount}</div>
          <p className="text-xs text-muted-foreground">
            Tasks created on platform
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">
            Platform Balance
          </CardTitle>
          <DollarSign className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">
            {platformStats
              ? `${
                  platformStats[2]
                    ? (Number(platformStats[2]) / 1e18).toFixed(4)
                    : "0"
                } ETH`
              : "0 ETH"}
          </div>
          <p className="text-xs text-muted-foreground">Total platform fees</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Your Completed</CardTitle>
          <Award className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">
            {userStats ? userStats[0]?.toString() || "0" : "0"}
          </div>
          <p className="text-xs text-muted-foreground">
            Tasks you've completed
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Your Created</CardTitle>
          <Users className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">
            {userStats ? userStats[1]?.toString() || "0" : "0"}
          </div>
          <p className="text-xs text-muted-foreground">Tasks you've created</p>
        </CardContent>
      </Card>
    </div>
  );
}
