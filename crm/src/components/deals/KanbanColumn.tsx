"use client";

import React, { useState } from "react";
import { Deal, DealStage } from "@/types";
import { useCRM } from "@/context/CRMContext";
import { DealCard } from "./DealCard";
import { formatCurrency } from "@/lib/utils";
import { Plus } from "lucide-react";

interface KanbanColumnProps {
  stage: DealStage;
  deals: Deal[];
  onDealClick: (deal: Deal) => void;
  onAddDealToStage: (stageId: string) => void;
}

export function KanbanColumn({
  stage,
  deals,
  onDealClick,
  onAddDealToStage,
}: KanbanColumnProps) {
  const { currentOrg, moveDealToStage } = useCRM();
  const [isDragOver, setIsDragOver] = useState(false);

  // Total deal value in this stage
  const totalStageValue = deals.reduce((sum, d) => sum + (d.value || 0), 0);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    const dealId = e.dataTransfer.getData("text/plain");
    if (dealId) {
      moveDealToStage(dealId, stage.id);
    }
  };

  const handleDragStart = (e: React.DragEvent, dealId: string) => {
    e.dataTransfer.setData("text/plain", dealId);
  };

  // Stage indicator color
  const colorClasses: Record<string, string> = {
    blue: "bg-blue-500",
    amber: "bg-amber-500",
    purple: "bg-purple-500",
    indigo: "bg-indigo-500",
    orange: "bg-orange-500",
    emerald: "bg-emerald-500",
    rose: "bg-rose-500",
  };
  const dotColor = colorClasses[stage.color] || "bg-primary";

  return (
    <div
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={`w-72 sm:w-80 flex-shrink-0 flex flex-col rounded-lg bg-slate-100/70 dark:bg-slate-900/50 border transition-all duration-200 ${
        isDragOver
          ? "border-primary bg-primary/5 ring-2 ring-primary/20 scale-[1.01]"
          : "border-border/70"
      }`}
    >
      {/* Column Header */}
      <div className="p-3.5 border-b border-border/50 flex items-center justify-between">
        <div className="flex items-center gap-2 overflow-hidden">
          <span className={`w-2.5 h-2.5 rounded-full ${dotColor} flex-shrink-0`} />
          <h3 className="text-xs font-bold text-foreground truncate">{stage.name}</h3>
          <span className="text-[10px] font-bold text-slate-500 dark:text-slate-400 bg-card px-1.5 py-0.5 rounded-md border border-border">
            {deals.length}
          </span>
        </div>

        <button
          onClick={() => onAddDealToStage(stage.id)}
          className="p-1 rounded-lg hover:bg-card text-slate-400 hover:text-foreground transition-colors"
          title={`Add deal to ${stage.name}`}
        >
          <Plus className="w-4 h-4" />
        </button>
      </div>

      {/* Subheader: Stage Value Sum & Probability */}
      <div className="px-3.5 py-1.5 flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400 border-b border-border/40 bg-card/30">
        <span className="font-semibold">{formatCurrency(totalStageValue, currentOrg.currency)}</span>
        <span>{stage.probability}% win rate</span>
      </div>

      {/* Cards List */}
      <div className="p-2.5 flex-1 overflow-y-auto space-y-2.5 min-h-[400px] max-h-[calc(100vh-280px)]">
        {deals.length === 0 ? (
          <div className="h-32 border-2 border-dashed border-border/60 rounded-lg flex flex-col items-center justify-center text-center p-3 text-slate-400 text-xs">
            <span>No deals in this stage</span>
            <button
              onClick={() => onAddDealToStage(stage.id)}
              className="mt-2 text-primary font-semibold hover:underline flex items-center gap-1 text-[11px]"
            >
              <Plus className="w-3 h-3" /> Add Deal
            </button>
          </div>
        ) : (
          deals.map((deal) => (
            <DealCard
              key={deal.id}
              deal={deal}
              onClick={() => onDealClick(deal)}
              onDragStart={handleDragStart}
            />
          ))
        )}
      </div>
    </div>
  );
}
