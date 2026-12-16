"use client";

import React from "react";
import Link from "next/link";
import { useCRM } from "@/context/CRMContext";
import { formatDate } from "@/lib/utils";
import { PriorityBadge } from "@/components/ui/Badge";
import { CheckSquare, ArrowRight, Circle, CheckCircle2 } from "lucide-react";

export function UpcomingTasksWidget() {
  const { tasks, toggleTaskStatus } = useCRM();

  const pendingTasks = tasks.filter((t) => t.status !== "COMPLETED").slice(0, 4);

  return (
    <div className="bg-card p-5 rounded-lg border border-border shadow-card space-y-3">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-sm font-bold text-foreground">Priority Tasks & Reminders</h3>
          <p className="text-xs text-slate-500">Upcoming follow-ups and scheduled calls</p>
        </div>
        <Link
          href="/activities"
          className="text-xs font-semibold text-primary hover:underline flex items-center gap-1"
        >
          <span>View All</span>
          <ArrowRight className="w-3 h-3" />
        </Link>
      </div>

      <div className="space-y-2.5 pt-1">
        {pendingTasks.length === 0 ? (
          <div className="py-8 text-center text-slate-400 text-xs">
            🎉 All scheduled tasks are completed!
          </div>
        ) : (
          pendingTasks.map((t) => (
            <div
              key={t.id}
              className="p-3 rounded-lg bg-slate-50 dark:bg-slate-900/60 border border-border flex items-start justify-between gap-3 text-xs group"
            >
              <div className="flex items-start gap-2.5">
                <button
                  onClick={() => toggleTaskStatus(t.id)}
                  className="mt-0.5 text-slate-400 hover:text-emerald-500 transition-colors"
                >
                  <Circle className="w-4 h-4" />
                </button>
                <div>
                  <h4 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                    {t.title}
                  </h4>
                  <div className="flex items-center gap-2 mt-1 text-[10px] text-slate-400">
                    <span>Due: {formatDate(t.dueDate)}</span>
                    {t.relatedToName && <span>• {t.relatedToName}</span>}
                  </div>
                </div>
              </div>

              <PriorityBadge priority={t.priority} />
            </div>
          ))
        )}
      </div>
    </div>
  );
}
