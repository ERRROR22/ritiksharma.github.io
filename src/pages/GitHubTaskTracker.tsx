import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, CheckCircle2, CircleDashed, Github, ListTodo, LoaderCircle } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { type RoadmapStatus } from "@/data/roadmap";
import { applyPageMeta } from "@/lib/pageMeta";
import { saveRoadmapStatuses } from "@/lib/roadmapState";
import { useRoadmapTasks } from "@/lib/useRoadmapTasks";

const statusMeta: Record<RoadmapStatus, { label: string; icon: typeof CheckCircle2; className: string }> = {
  done: { label: "Done", icon: CheckCircle2, className: "border-primary/40 bg-primary/10 text-primary" },
  "in-progress": { label: "In progress", icon: LoaderCircle, className: "border-skill/40 bg-skill/10 text-skill" },
  planned: { label: "Planned", icon: CircleDashed, className: "border-border bg-muted text-muted-foreground" },
};

const GitHubTaskTracker = () => {
  const tasks = useRoadmapTasks();
  const [saveMessage, setSaveMessage] = useState("");

  useEffect(
    () =>
      applyPageMeta({
        title: "GitHub Task Tracker — Ritik Sharma Portfolio",
        description: "Update GitHub and portfolio task statuses and see them reflected on the Roadmap page.",
        path: "/github/tasks",
      }),
    [],
  );

  const done = tasks.filter((task) => task.status === "done").length;
  const percent = tasks.length ? Math.round((done / tasks.length) * 100) : 0;

  const updateStatus = (taskId: string, status: RoadmapStatus) => {
    const nextStatuses: Record<string, RoadmapStatus> = {};
    tasks.forEach((task) => {
      nextStatuses[task.id] = task.id === taskId ? status : task.status;
    });

    const saved = saveRoadmapStatuses(nextStatuses);
    setSaveMessage(saved ? "Saved in this browser." : "Couldn’t save this change in this browser.");
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container mx-auto px-6 pb-20 pt-28 md:pt-36">
        <div className="mx-auto max-w-4xl">
          <Link to="/github">
            <Button variant="ghost" size="sm" className="mb-7 -ml-3 text-muted-foreground hover:text-foreground">
              <ArrowLeft className="mr-2 h-4 w-4" /> Back to GitHub
            </Button>
          </Link>

          <header className="mb-8 border-b border-border pb-8">
            <div className="mb-3 flex items-center gap-2 font-mono text-sm text-primary">
              <Github className="h-4 w-4" /> /github/tasks
            </div>
            <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
              <div className="min-w-0">
                <h1 className="mb-3 flex items-center gap-3 text-4xl font-bold md:text-5xl">
                  <ListTodo className="h-9 w-9 shrink-0 text-primary" /> Task tracker
                </h1>
                <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground">
                  Keep your portfolio roadmap current. Status changes save in this browser.
                </p>
              </div>
              <Link to="/roadmap" className="shrink-0">
                <Button variant="outline" className="w-full sm:w-auto">View updated Roadmap</Button>
              </Link>
            </div>
          </header>

          <section aria-label="Task progress" className="mb-8 border-b border-border pb-7">
            <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-sm text-muted-foreground">
              <span>{done} of {tasks.length} tasks done</span>
              <span className="font-mono">{percent}%</span>
            </div>
            <div
              className="h-2 overflow-hidden rounded-full bg-muted"
              role="progressbar"
              aria-valuenow={percent}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="Completed tasks"
            >
              <div className="h-full bg-primary transition-[width]" style={{ width: `${percent}%` }} />
            </div>
            <p className="mt-3 min-h-5 text-sm text-muted-foreground" role="status" aria-live="polite">
              {saveMessage}
            </p>
          </section>

          <ul className="divide-y divide-border rounded-lg border border-border bg-card">
            {tasks.map((task) => {
              const status = statusMeta[task.status];
              const Icon = status.icon;
              return (
                <li key={task.id} className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
                  <div className="flex min-w-0 items-start gap-3">
                    <Icon className={`mt-0.5 h-5 w-5 shrink-0 ${status.className.split(" ").at(-1)}`} />
                    <div className="min-w-0">
                      <p className={`break-words ${task.status === "done" ? "text-muted-foreground line-through decoration-primary/40" : "text-foreground"}`}>
                        {task.title}
                      </p>
                      <p className="mt-1 font-mono text-xs text-muted-foreground">{task.area}</p>
                    </div>
                  </div>
                  <div className="w-full shrink-0 sm:w-40">
                    <Select
                      value={task.status}
                      onValueChange={(value) => updateStatus(task.id, value as RoadmapStatus)}
                    >
                      <SelectTrigger aria-label={`Status for ${task.title}`}>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="planned">Planned</SelectItem>
                        <SelectItem value="in-progress">In progress</SelectItem>
                        <SelectItem value="done">Done</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default GitHubTaskTracker;