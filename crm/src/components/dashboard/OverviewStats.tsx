"use client";

import React from "react";
import { useCRM } from "@/context/CRMContext";
import { StatCard } from "@/components/ui/StatCard";
import { formatCurrency } from "@/lib/utils";
import { 
  TrendingUp, 
  Users, 
  DollarSign, 
  CheckCircle2, 
  Target, 
  Clock 
} from "lucide-react";

export function OverviewStats() {
  const { deals, leads, tasks, currentOrg, currentPipeline } = useCRM();

  // 1. Total Won Revenue
  const wonDeals = deals.filter((d) => {
    const stage = currentPipeline.stages.find((s) => s.id === d.stageId);
    return stage?.name.toLowerCase().includes("won");
  });
  const totalWonRevenue = wonDeals.reduce((sum, d) => sum + (d.value || 0), 0);

  // 2. Active Pipeline Value (excluding lost)
  const activeDeals = deals.filter((d) => {
    const stage = currentPipeline.stages.find((s) => s.id === d.stageId);
    return !stage?.name.toLowerCase().includes("lost") && !stage?.name.toLowerCase().includes("won");
  });
  const totalPipelineValue = activeDeals.reduce((sum, d) => sum + (d.value || 0), 0);

  // 3. Win Rate %
  const completedDealsCount = deals.filter((d) => {
    const stage = currentPipeline.stages.find((s) => s.id === d.stageId);
    return stage?.name.toLowerCase().includes("won") || stage?.name.toLowerCase().includes("lost");
  }).length;
  const winRate = completedDealsCount > 0 ? Math.round((wonDeals.length / completedDealsCount) * 100) : 67;

  // 4. Pending Tasks
  const pendingTasksCount = tasks.filter((t) => t.status !== "COMPLETED").length;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <StatCard
        title="Closed Won Revenue"
        value={formatCurrency(totalWonRevenue, currentOrg.currency)}
        icon={DollarSign}
        change="+18.4%"
        isPositive={true}
        subtitle="vs last month"
        iconBgColor="bg-emerald-500/10 dark:bg-emerald-500/20"
        iconColor="text-emerald-600 dark:text-emerald-400"
      />

      <StatCard
        title="Active Pipeline Value"
        value={formatCurrency(totalPipelineValue, currentOrg.currency)}
        icon={TrendingUp}
        change={`${activeDeals.length} deals active`}
        isPositive={true}
        iconBgColor="bg-blue-500/10 dark:bg-blue-500/20"
        iconColor="text-blue-600 dark:text-blue-400"
      />

      <StatCard
        title="Total Active Leads"
        value={String(leads.length)}
        icon={Users}
        change="+12 new"
        isPositive={true}
        subtitle="this week"
        iconBgColor="bg-purple-500/10 dark:bg-purple-500/20"
        iconColor="text-purple-600 dark:text-purple-400"
      />

      <StatCard
        title="Deal Win Rate"
        value={`${winRate}%`}
        icon={Target}
        change="+4.2%"
        isPositive={true}
        subtitle="Conversion efficiency"
        iconBgColor="bg-amber-500/10 dark:bg-amber-500/20"
        iconColor="text-amber-600 dark:text-amber-400"
      />
    </div>
  );
}
