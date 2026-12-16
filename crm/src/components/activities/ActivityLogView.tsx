"use client";

import React, { useState } from "react";
import { useCRM } from "@/context/CRMContext";
import { Task, Activity } from "@/types";
import { PriorityBadge } from "@/components/ui/Badge";
import { formatDate, formatRelativeTime } from "@/lib/utils";
import { 
  CheckSquare, 
  Clock, 
  Plus, 
  Phone, 
  Mail, 
  MessageSquare, 
  Calendar, 
  CheckCircle2, 
  Circle, 
  AlertCircle,
  FileText,
  TrendingUp,
  User
} from "lucide-react";
import { AddEditTaskModal } from "./AddEditTaskModal";

export function ActivityLogView() {
  const { tasks, activities, toggleTaskStatus, deleteTask, users } = useCRM();
  const [activeTab, setActiveTab] = useState<"tasks" | "feed">("tasks");
  const [taskFilter, setTaskFilter] = useState<"ALL" | "PENDING" | "COMPLETED">("PENDING");
  const [isAddTaskOpen, setIsAddTaskOpen] = useState(false);

  const filteredTasks = tasks.filter((t) => {
    if (taskFilter === "PENDING") return t.status !== "COMPLETED";
    if (taskFilter === "COMPLETED") return t.status === "COMPLETED";
    return true;
  });

  const getActivityIcon = (type: string) => {
    switch (type) {
      case "CALL": return <Phone className="w-4 h-4 text-purple-500" />;
      case "EMAIL": return <Mail className="w-4 h-4 text-blue-500" />;
      case "WHATSAPP": return <MessageSquare className="w-4 h-4 text-emerald-500" />;
      case "MEETING": return <Calendar className="w-4 h-4 text-amber-500" />;
      case "STAGE_CHANGE": return <TrendingUp className="w-4 h-4 text-indigo-500" />;
      case "TASK_DONE": return <CheckCircle2 className="w-4 h-4 text-emerald-500" />;
      default: return <FileText className="w-4 h-4 text-slate-500" />;
    }
  };

  return (
    <div className="space-y-4">
      {/* Top Header & Tab Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-card p-4 rounded-lg border border-border shadow-card">
        <div className="flex items-center gap-2 p-1 bg-slate-100 dark:bg-slate-900 rounded-lg border border-border">
          <button
            onClick={() => setActiveTab("tasks")}
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
              activeTab === "tasks"
                ? "bg-card text-foreground shadow-sm"
                : "text-slate-500 hover:text-foreground"
            }`}
          >
            <CheckSquare className="w-3.5 h-3.5" />
            <span>Tasks & Follow-ups ({tasks.filter(t => t.status !== 'COMPLETED').length})</span>
          </button>

          <button
            onClick={() => setActiveTab("feed")}
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
              activeTab === "feed"
                ? "bg-card text-foreground shadow-sm"
                : "text-slate-500 hover:text-foreground"
            }`}
          >
            <Clock className="w-3.5 h-3.5" />
            <span>Audit History & Stream</span>
          </button>
        </div>

        {activeTab === "tasks" && (
          <div className="flex items-center gap-2">
            <select
              value={taskFilter}
              onChange={(e) => setTaskFilter(e.target.value as any)}
              className="px-2.5 py-1.5 text-xs rounded-lg border border-border bg-slate-50 dark:bg-slate-900 text-foreground outline-none"
            >
              <option value="PENDING">Pending Tasks</option>
              <option value="COMPLETED">Completed Tasks</option>
              <option value="ALL">All Tasks</option>
            </select>

            <button
              onClick={() => setIsAddTaskOpen(true)}
              className="px-3.5 py-1.5 rounded-lg bg-primary hover:bg-primary/90 text-white text-xs font-semibold shadow-sm flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" />
              <span>Create Task</span>
            </button>
          </div>
        )}
      </div>

      {/* Tab 1: Tasks View */}
      {activeTab === "tasks" && (
        <div className="space-y-3">
          {filteredTasks.length === 0 ? (
            <div className="p-12 text-center text-slate-400 bg-card rounded-lg border border-border">
              <CheckCircle2 className="w-8 h-8 mx-auto mb-2 text-emerald-500 opacity-60" />
              <p className="text-sm font-semibold text-foreground">No tasks in this view!</p>
              <p className="text-xs text-slate-500 mt-1">All action items and scheduled reminders are cleared.</p>
            </div>
          ) : (
            filteredTasks.map((task) => {
              const assignedUser = users.find((u) => u.id === task.assignedToId);
              const isCompleted = task.status === "COMPLETED";

              return (
                <div
                  key={task.id}
                  className={`p-4 rounded-lg bg-card border border-border shadow-card hover:shadow-card-hover transition-all flex items-start justify-between gap-4 ${
                    isCompleted ? "opacity-60 bg-slate-50/50 dark:bg-slate-900/30" : ""
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <button
                      onClick={() => toggleTaskStatus(task.id)}
                      className="mt-0.5 text-slate-400 hover:text-emerald-500 transition-colors"
                      title={isCompleted ? "Mark incomplete" : "Mark completed"}
                    >
                      {isCompleted ? (
                        <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                      ) : (
                        <Circle className="w-5 h-5" />
                      )}
                    </button>

                    <div>
                      <h4
                        className={`text-xs font-bold text-foreground ${
                          isCompleted ? "line-through text-slate-400" : ""
                        }`}
                      >
                        {task.title}
                      </h4>
                      {task.description && (
                        <p className="text-xs text-slate-500 mt-0.5">{task.description}</p>
                      )}

                      <div className="flex items-center gap-3 mt-2 text-[11px] text-slate-400">
                        {task.relatedToName && (
                          <span className="font-semibold text-primary">
                            🔗 {task.relatedToType}: {task.relatedToName}
                          </span>
                        )}
                        <span>Due: {formatDate(task.dueDate)}</span>
                        {assignedUser && (
                          <span className="flex items-center gap-1 text-foreground">
                            <User className="w-3 h-3" />
                            {assignedUser.name}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <PriorityBadge priority={task.priority} />
                  </div>
                </div>
              );
            })
          )}
        </div>
      )}

      {/* Tab 2: Activity Stream Feed */}
      {activeTab === "feed" && (
        <div className="bg-card rounded-lg border border-border shadow-card p-6 space-y-4">
          <div className="border-l-2 border-border/80 ml-3 space-y-6">
            {activities.map((act) => (
              <div key={act.id} className="relative pl-6">
                {/* Icon dot */}
                <div className="absolute -left-3 top-0 w-6 h-6 rounded-full bg-card border border-border flex items-center justify-center shadow-sm">
                  {getActivityIcon(act.type)}
                </div>

                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-foreground">{act.title}</span>
                    <span className="text-[10px] text-slate-400">{formatRelativeTime(act.createdAt)}</span>
                  </div>

                  <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">
                    {act.description}
                  </p>

                  <div className="flex items-center gap-2 mt-1.5 text-[10px] text-slate-400">
                    <span className="font-semibold text-primary">{act.entityType}: {act.entityName}</span>
                    <span>•</span>
                    <span>Action by: {act.performedByName}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <AddEditTaskModal
        isOpen={isAddTaskOpen}
        onClose={() => setIsAddTaskOpen(false)}
      />
    </div>
  );
}
