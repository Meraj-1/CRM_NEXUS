"use client";

import React from "react";
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from "recharts";
import { useCRM } from "@/context/CRMContext";
import { formatCompactNumber } from "@/lib/utils";

const monthlyData = [
  { month: "Sep", revenue: 420000, target: 400000, leads: 28 },
  { month: "Oct", revenue: 580000, target: 500000, leads: 34 },
  { month: "Nov", revenue: 510000, target: 550000, leads: 31 },
  { month: "Dec", revenue: 790000, target: 650000, leads: 48 },
  { month: "Jan", revenue: 860000, target: 750000, leads: 52 },
  { month: "Feb", revenue: 1150000, target: 900000, leads: 64 },
];

export function RevenueChart() {
  const { currentOrg } = useCRM();

  return (
    <div className="bg-card p-5 rounded-lg border border-border shadow-card space-y-3">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-sm font-bold text-foreground">Revenue Trajectory & Sales Target</h3>
          <p className="text-xs text-slate-500">Monthly closed revenue vs. planned quota</p>
        </div>
        <div className="flex items-center gap-4 text-xs">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-blue-600" />
            <span className="text-slate-600 dark:text-slate-300 font-semibold">Closed Revenue</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-slate-300 dark:bg-slate-700" />
            <span className="text-slate-400">Target</span>
          </div>
        </div>
      </div>

      <div className="h-64 w-full pt-2">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={monthlyData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#2563eb" stopOpacity={0.35} />
                <stop offset="95%" stopColor="#2563eb" stopOpacity={0.0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} opacity={0.15} />
            <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
            <YAxis 
              tick={{ fontSize: 11, fill: "#94a3b8" }} 
              axisLine={false} 
              tickLine={false} 
              tickFormatter={(v) => `${currentOrg.currencySymbol}${formatCompactNumber(v)}`}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "var(--card)",
                borderColor: "var(--border)",
                borderRadius: "0.75rem",
                fontSize: "12px",
                color: "var(--foreground)",
                boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1)",
              }}
              formatter={(value: any) => [`${currentOrg.currencySymbol}${Number(value).toLocaleString()}`, "Amount"]}
            />
            <Area
              type="monotone"
              dataKey="target"
              stroke="#94a3b8"
              strokeWidth={1.5}
              strokeDasharray="4 4"
              fill="transparent"
            />
            <Area
              type="monotone"
              dataKey="revenue"
              stroke="#2563eb"
              strokeWidth={2.5}
              fillOpacity={1}
              fill="url(#colorRev)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
