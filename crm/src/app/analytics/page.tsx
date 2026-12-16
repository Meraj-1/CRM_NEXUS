"use client";

import React from "react";
import { useCRM } from "@/context/CRMContext";
import { RevenueChart } from "@/components/dashboard/RevenueChart";
import { StageFunnel } from "@/components/dashboard/StageFunnel";
import { LeadSourceChart } from "@/components/dashboard/LeadSourceChart";
import { formatCurrency } from "@/lib/utils";
import { 
  Trophy, 
  Target, 
  TrendingUp, 
  Users, 
  Clock, 
  DollarSign, 
  CheckCircle2, 
  XCircle 
} from "lucide-react";

export default function AnalyticsPage() {
  const { deals, leads, users, currentOrg, currentPipeline } = useCRM();

  // Calculations
  const wonDeals = deals.filter((d) => {
    const stage = currentPipeline.stages.find((s) => s.id === d.stageId);
    return stage?.name.toLowerCase().includes("won");
  });
  const lostDeals = deals.filter((d) => {
    const stage = currentPipeline.stages.find((s) => s.id === d.stageId);
    return stage?.name.toLowerCase().includes("lost");
  });

  const totalWonValue = wonDeals.reduce((sum, d) => sum + (d.value || 0), 0);
  const totalLostValue = lostDeals.reduce((sum, d) => sum + (d.value || 0), 0);

  // Leaderboard by rep
  const repStats = users.map((user) => {
    const userWonDeals = wonDeals.filter((d) => d.assignedToId === user.id);
    const revenue = userWonDeals.reduce((sum, d) => sum + (d.value || 0), 0);
    const activeCount = deals.filter((d) => d.assignedToId === user.id).length;
    return {
      user,
      wonCount: userWonDeals.length,
      revenue,
      activeCount,
    };
  }).sort((a, b) => b.revenue - a.revenue);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-bold tracking-tight text-foreground">Sales Analytics & Performance Reports</h1>
        <p className="text-xs text-slate-500 mt-0.5">
          Detailed metrics on sales velocity, rep productivity, and conversion ratios.
        </p>
      </div>

      {/* Top Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-lg bg-card border border-border shadow-card space-y-2">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Avg Deal Size</span>
          <div className="text-2xl font-bold text-foreground">
            {formatCurrency(wonDeals.length > 0 ? Math.round(totalWonValue / wonDeals.length) : 550000, currentOrg.currency)}
          </div>
          <span className="text-[11px] text-emerald-600 font-semibold block">+12% vs last quarter</span>
        </div>

        <div className="p-5 rounded-lg bg-card border border-border shadow-card space-y-2">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Avg Sales Cycle</span>
          <div className="text-2xl font-bold text-foreground">18.4 Days</div>
          <span className="text-[11px] text-blue-600 font-semibold block">Fast velocity</span>
        </div>

        <div className="p-5 rounded-lg bg-card border border-border shadow-card space-y-2">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Total Won Revenue</span>
          <div className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">
            {formatCurrency(totalWonValue, currentOrg.currency)}
          </div>
          <span className="text-[11px] text-slate-400 block">{wonDeals.length} deals closed won</span>
        </div>

        <div className="p-5 rounded-lg bg-card border border-border shadow-card space-y-2">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Total Lost Revenue</span>
          <div className="text-2xl font-bold text-rose-600 dark:text-rose-400">
            {formatCurrency(totalLostValue, currentOrg.currency)}
          </div>
          <span className="text-[11px] text-slate-400 block">{lostDeals.length} deals lost</span>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <RevenueChart />
        </div>
        <div className="lg:col-span-1">
          <StageFunnel />
        </div>
      </div>

      {/* Rep Performance Leaderboard */}
      <div className="bg-card p-5 rounded-lg border border-border shadow-card space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Trophy className="w-5 h-5 text-amber-500" />
            <h3 className="text-sm font-bold text-foreground">Sales Rep Productivity Leaderboard</h3>
          </div>
          <span className="text-xs text-slate-400">Ranked by closed revenue</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-border text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                <th className="py-2.5 px-3">Rank & Sales Rep</th>
                <th className="py-2.5 px-3">Active Pipeline</th>
                <th className="py-2.5 px-3">Deals Won</th>
                <th className="py-2.5 px-3 text-right">Closed Revenue</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {repStats.map((item, idx) => (
                <tr key={item.user.id} className="hover:bg-slate-50 dark:hover:bg-slate-900/40">
                  <td className="py-3 px-3">
                    <div className="flex items-center gap-3">
                      <span className={`w-5 h-5 rounded-full flex items-center justify-center font-black text-[11px] ${
                        idx === 0 ? "bg-amber-500/20 text-amber-600" : "bg-slate-100 dark:bg-slate-800 text-slate-500"
                      }`}>
                        #{idx + 1}
                      </span>
                      <img src={item.user.avatar} alt="" className="w-7 h-7 rounded-full object-cover" />
                      <div>
                        <span className="font-bold text-foreground block">{item.user.name}</span>
                        <span className="text-[10px] text-slate-400">{item.user.role.replace('_', ' ')}</span>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 px-3 text-slate-500">{item.activeCount} active deals</td>
                  <td className="py-3 px-3 font-semibold text-foreground">{item.wonCount} won</td>
                  <td className="py-3 px-3 text-right font-black text-foreground">
                    {formatCurrency(item.revenue, currentOrg.currency)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
