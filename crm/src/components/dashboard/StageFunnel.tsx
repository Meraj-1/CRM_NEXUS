"use client";

import React from "react";
import { useCRM } from "@/context/CRMContext";
import { formatCurrency } from "@/lib/utils";

export function StageFunnel() {
  const { currentPipeline, deals, currentOrg } = useCRM();

  const totalDeals = deals.length || 1;

  return (
    <div className="bg-card p-5 rounded-lg border border-border shadow-card space-y-4">
      <div>
        <h3 className="text-sm font-bold text-foreground">Pipeline Conversion Funnel</h3>
        <p className="text-xs text-slate-500">Volume and conversion drop-off by sales stage</p>
      </div>

      <div className="space-y-3 pt-1">
        {currentPipeline.stages.map((stage, idx) => {
          const stageDeals = deals.filter((d) => d.stageId === stage.id);
          const stageValue = stageDeals.reduce((sum, d) => sum + (d.value || 0), 0);
          const percentage = Math.round((stageDeals.length / totalDeals) * 100);

          return (
            <div key={stage.id} className="space-y-1">
              <div className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-foreground truncate max-w-[140px]">{stage.name}</span>
                  <span className="text-[10px] text-slate-400">({stageDeals.length} deals)</span>
                </div>
                <span className="font-bold text-foreground">
                  {formatCurrency(stageValue, currentOrg.currency)}
                </span>
              </div>

              {/* Progress bar */}
              <div className="h-2 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full transition-all duration-500"
                  style={{ width: `${Math.max(percentage, 5)}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
