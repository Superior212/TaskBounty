import { useState, useEffect } from "react";
import { TaskCard } from "./TaskCard";
import { CreateTaskDialog } from "./CreateTaskDialog";
import { useTaskBounty } from "@/hooks/useTaskBounty";
import { useAccount } from "wagmi";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";

export function TaskList() {
  const { taskCount, getTask, refetchTaskCount, address } = useTaskBounty();
  const [tasks, setTasks] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState("all");

  const loadTasks = async () => {
    if (!taskCount || taskCount === "0") {
      setTasks([]);
      return;
    }

    setLoading(true);
    try {
      const taskPromises = [];
      const totalTasks = parseInt(taskCount);

      for (let i = 1; i <= totalTasks; i++) {
        taskPromises.push(
          getTask(i.toString()).then((result) => {
            if (result.data) {
              const [
                creator,
                bounty,
                assignee,
                status,
                title,
                description,
                deadline,
              ] = result.data;
              return {
                id: i.toString(),
                creator,
                bounty: bounty.toString(),
                assignee,
                status: Number(status),
                title: title.toString(),
                description: description.toString(),
                deadline: deadline.toString(),
              };
            }
            return null;
          })
        );
      }

      const taskResults = await Promise.all(taskPromises);
      setTasks(
        taskResults.filter(
          (task) =>
            task &&
            task.creator !== "0x0000000000000000000000000000000000000000"
        )
      );
    } catch (error) {
      console.error("Failed to load tasks:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTasks();
  }, [taskCount]);

  const handleTaskAction = () => {
    loadTasks();
    refetchTaskCount();
  };

  const filteredTasks = tasks.filter((task) => {
    if (activeTab === "all") return true;
    if (activeTab === "open") return task.status === 0;
    if (activeTab === "in-progress") return task.status === 1;
    if (activeTab === "completed") return task.status === 2;
    if (activeTab === "disputed") return task.status === 3;
    return true;
  });

  const getStatusCount = (status: number) => {
    return tasks.filter((task) => task.status === status).length;
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold">Task Marketplace</h2>
          <p className="text-muted-foreground">
            Discover and complete tasks to earn ETH rewards
          </p>
        </div>
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={handleTaskAction}
            disabled={loading}>
            <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} />
            Refresh
          </Button>
          <CreateTaskDialog />
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="all" className="flex items-center gap-2">
            All
            <Badge variant="secondary">{tasks.length}</Badge>
          </TabsTrigger>
          <TabsTrigger value="open" className="flex items-center gap-2">
            Open
            <Badge variant="secondary">{getStatusCount(0)}</Badge>
          </TabsTrigger>
          <TabsTrigger value="in-progress" className="flex items-center gap-2">
            In Progress
            <Badge variant="secondary">{getStatusCount(1)}</Badge>
          </TabsTrigger>
          <TabsTrigger value="completed" className="flex items-center gap-2">
            Completed
            <Badge variant="secondary">{getStatusCount(2)}</Badge>
          </TabsTrigger>
          <TabsTrigger value="disputed" className="flex items-center gap-2">
            Disputed
            <Badge variant="secondary">{getStatusCount(3)}</Badge>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="mt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredTasks.map((task) => (
              <TaskCard
                key={task.id}
                taskId={task.id}
                creator={task.creator}
                bounty={task.bounty}
                assignee={task.assignee}
                status={task.status}
                title={task.title}
                description={task.description}
                deadline={task.deadline}
                userAddress={address}
                onAction={handleTaskAction}
              />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="open" className="mt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredTasks.map((task) => (
              <TaskCard
                key={task.id}
                taskId={task.id}
                creator={task.creator}
                bounty={task.bounty}
                assignee={task.assignee}
                status={task.status}
                title={task.title}
                description={task.description}
                deadline={task.deadline}
                userAddress={address}
                onAction={handleTaskAction}
              />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="in-progress" className="mt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredTasks.map((task) => (
              <TaskCard
                key={task.id}
                taskId={task.id}
                creator={task.creator}
                bounty={task.bounty}
                assignee={task.assignee}
                status={task.status}
                title={task.title}
                description={task.description}
                deadline={task.deadline}
                userAddress={address}
                onAction={handleTaskAction}
              />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="completed" className="mt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredTasks.map((task) => (
              <TaskCard
                key={task.id}
                taskId={task.id}
                creator={task.creator}
                bounty={task.bounty}
                assignee={task.assignee}
                status={task.status}
                title={task.title}
                description={task.description}
                deadline={task.deadline}
                userAddress={address}
                onAction={handleTaskAction}
              />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="disputed" className="mt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredTasks.map((task) => (
              <TaskCard
                key={task.id}
                taskId={task.id}
                creator={task.creator}
                bounty={task.bounty}
                assignee={task.assignee}
                status={task.status}
                title={task.title}
                description={task.description}
                deadline={task.deadline}
                userAddress={address}
                onAction={handleTaskAction}
              />
            ))}
          </div>
        </TabsContent>
      </Tabs>

      {loading && (
        <div className="flex justify-center py-8">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
        </div>
      )}

      {!loading && filteredTasks.length === 0 && (
        <div className="text-center py-8">
          <p className="text-muted-foreground">No tasks found</p>
          {activeTab === "all" && (
            <p className="text-sm text-muted-foreground mt-2">
              Be the first to create a task!
            </p>
          )}
        </div>
      )}
    </div>
  );
}
