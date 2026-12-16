"use client";

import React from "react";
import { useCRM } from "@/context/CRMContext";
import { getSourceLabel } from "@/lib/utils";
import { LeadSource } from "@/types";

export function LeadSourceChart() {
  const { leads } = useCRM();

  // Aggregate leads by source
  const sourceCounts: Record<string, number> = {};
  leads.forEach((l) => {
    sourceCounts[l.source] = (sourceCounts[l.source] || 0) + 1;
  });

  const total = leads.length || 1;
  const sources = Object.entries(sourceCounts).sort((a, b) => b[1] - a[1]);

  const colors = [
    "bg-blue-500 text-blue-500",
    "bg-indigo-500 text-indigo-500",
    "bg-purple-500 text-purple-500",
    "bg-emerald-500 text-emerald-500",
    "bg-amber-500 text-amber-500",
    "bg-rose-500 text-rose-500",
  ];

  return (
    <div className="bg-card p-5 rounded-lg border border-border shadow-card space-y-4">
      <div>
        <h3 className="text-sm font-bold text-foreground">Lead Acquisition Channels</h3>
        <p className="text-xs text-slate-500">Inbound source breakdown across marketing campaigns</p>
      </div>

      <div className="space-y-3 pt-2">
        {sources.map(([src, count], idx) => {
          const percentage = Math.round((count / total) * 100);
          const colorClass = colors[idx % colors.length];

          return (
            <div key={src} className="space-y-1">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-foreground">{getSourceLabel(src as LeadSource)}</span>
                <span className="text-slate-500 dark:text-slate-400 font-bold">
                  {count} leads ({percentage}%)
                </span>
              </div>
              <div className="h-2 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                <div
                  className={`h-full ${colorClass.split(" ")[0]} rounded-full transition-all duration-500`}
                  style={{ width: `${percentage}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
