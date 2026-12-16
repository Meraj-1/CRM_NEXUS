"use client";

import React, { useState } from "react";
import { useCRM } from "@/context/CRMContext";
import { Deal } from "@/types";
import { KanbanColumn } from "./KanbanColumn";
import { AddEditDealModal } from "./AddEditDealModal";
import { DealDetailModal } from "./DealDetailModal";
import { formatCurrency } from "@/lib/utils";
import { 
  Plus, 
  Search, 
  Filter, 
  DollarSign, 
  SlidersHorizontal,
  ChevronRight,
  Sparkles
} from "lucide-react";

export function KanbanBoard() {
  const { currentPipeline, deals, currentOrg, users } = useCRM();

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedRep, setSelectedRep] = useState<string>("ALL");
  
  // Modals state
  const [isAddEditOpen, setIsAddEditOpen] = useState(false);
  const [editingDeal, setEditingDeal] = useState<Deal | null>(null);
  const [targetStageId, setTargetStageId] = useState<string | undefined>(undefined);
  const [selectedDealForDetail, setSelectedDealForDetail] = useState<Deal | null>(null);

  // Filter deals
  const filteredDeals = deals.filter((deal) => {
    const matchesSearch =
      deal.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      deal.companyName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      deal.contactName.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesRep = selectedRep === "ALL" || deal.assignedToId === selectedRep;

    return matchesSearch && matchesRep;
  });

  // Total pipeline active value (excluding lost)
  const totalPipelineValue = deals
    .filter((d) => {
      const stage = currentPipeline.stages.find((s) => s.id === d.stageId);
      return stage && !stage.name.toLowerCase().includes("lost");
    })
    .reduce((sum, d) => sum + (d.value || 0), 0);

  // Weighted forecast value (probability * value)
  const weightedForecast = deals.reduce((sum, d) => {
    return sum + (d.value * (d.probability / 100));
  }, 0);

  const handleAddDealToStage = (stageId: string) => {
    setEditingDeal(null);
    setTargetStageId(stageId);
    setIsAddEditOpen(true);
  };

  const handleOpenNewDeal = () => {
    setEditingDeal(null);
    setTargetStageId(currentPipeline.stages[0]?.id);
    setIsAddEditOpen(true);
  };

  return (
    <div className="space-y-4">
      {/* Top Banner & Quick Metrics */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-card p-4 rounded-lg border border-border shadow-card">
        {/* Left: Pipeline Title & Totals */}
        <div className="flex items-center gap-4 flex-wrap">
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-sm font-bold text-foreground">{currentPipeline.name}</h2>
              <span className="text-xs text-slate-400">({deals.length} Active Deals)</span>
            </div>
            <div className="flex items-center gap-3 mt-1 text-xs">
              <span className="text-slate-500 dark:text-slate-400">
                Pipeline Value: <strong className="text-foreground">{formatCurrency(totalPipelineValue, currentOrg.currency)}</strong>
              </span>
              <span className="text-slate-300 dark:text-slate-700">•</span>
              <span className="text-slate-500 dark:text-slate-400">
                Weighted Forecast: <strong className="text-emerald-600 dark:text-emerald-400">{formatCurrency(weightedForecast, currentOrg.currency)}</strong>
              </span>
            </div>
          </div>
        </div>

        {/* Right: Search, Filter by Rep, + Add Deal */}
        <div className="flex flex-wrap items-center gap-2.5">
          {/* Search */}
          <div className="relative">
            <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search deals..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-8 pr-3 py-1.5 text-xs rounded-lg border border-border bg-slate-50 dark:bg-slate-900 text-foreground outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary w-40 sm:w-52"
            />
          </div>

          {/* Filter by Rep */}
          <select
            value={selectedRep}
            onChange={(e) => setSelectedRep(e.target.value)}
            className="px-2.5 py-1.5 text-xs rounded-lg border border-border bg-slate-50 dark:bg-slate-900 text-foreground outline-none cursor-pointer"
          >
            <option value="ALL">All Sales Reps</option>
            {users.map((u) => (
              <option key={u.id} value={u.id}>
                {u.name}
              </option>
            ))}
          </select>

          {/* Add Deal Button */}
          <button
            onClick={handleOpenNewDeal}
            className="px-3.5 py-1.5 rounded-lg bg-primary hover:bg-primary/90 text-white text-xs font-semibold shadow-sm flex items-center gap-1.5 transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span>Add Deal</span>
          </button>
        </div>
      </div>

      {/* Horizontal Scrollable Kanban Columns */}
      <div className="flex gap-4 overflow-x-auto pb-4 pt-1">
        {currentPipeline.stages.map((stage) => {
          const stageDeals = filteredDeals.filter((d) => d.stageId === stage.id);
          return (
            <KanbanColumn
              key={stage.id}
              stage={stage}
              deals={stageDeals}
              onDealClick={(deal) => setSelectedDealForDetail(deal)}
              onAddDealToStage={handleAddDealToStage}
            />
          );
        })}
      </div>

      {/* Modals */}
      <AddEditDealModal
        isOpen={isAddEditOpen}
        onClose={() => setIsAddEditOpen(false)}
        deal={editingDeal}
        defaultStageId={targetStageId}
      />

      <DealDetailModal
        isOpen={!!selectedDealForDetail}
        onClose={() => setSelectedDealForDetail(null)}
        deal={selectedDealForDetail}
        onEdit={(deal) => {
          setSelectedDealForDetail(null);
          setEditingDeal(deal);
          setIsAddEditOpen(true);
        }}
      />
    </div>
  );
}
