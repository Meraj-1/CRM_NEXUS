"use client";

import React from "react";
import { useCRM } from "@/context/CRMContext";
import { OverviewStats } from "@/components/dashboard/OverviewStats";
import { RevenueChart } from "@/components/dashboard/RevenueChart";
import { StageFunnel } from "@/components/dashboard/StageFunnel";
import { LeadSourceChart } from "@/components/dashboard/LeadSourceChart";
import { UpcomingTasksWidget } from "@/components/dashboard/UpcomingTasksWidget";
import { RecentActivityFeed } from "@/components/dashboard/RecentActivityFeed";
import { Plus } from "lucide-react";
import Link from "next/link";
import { FirstVisitGuide } from "@/components/dashboard/FirstVisitGuide";

export default function DashboardPage() {
  const { currentOrg, currentUser } = useCRM();

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">Workspace / Overview</p>
          <h1 className="text-2xl font-semibold text-foreground tracking-tight">
            Good to see you, {currentUser.name.split(" ")[0]}
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Your sales overview for <strong className="font-medium text-foreground">{currentOrg.name}</strong>
          </p>
        </div>
        <Link
          href="/leads"
          className="self-start sm:self-auto px-3.5 py-2 bg-primary hover:bg-primary/90 text-white text-xs font-semibold rounded-md flex items-center gap-2 transition-colors"
        >
          <Plus className="w-4 h-4" />
          Add a lead
        </Link>
      </div>

      <FirstVisitGuide />

      {/* KPI Cards */}
      <OverviewStats />

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2">
          <RevenueChart />
        </div>
        <div className="lg:col-span-1">
          <StageFunnel />
        </div>
      </div>

      {/* Bottom Grid: Channels, Tasks, Activities */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        <LeadSourceChart />
        <UpcomingTasksWidget />
        <RecentActivityFeed />
      </div>
    </div>
  );
}
