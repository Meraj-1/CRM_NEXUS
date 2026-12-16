"use client";

import React from "react";
import Link from "next/link";
import { useCRM } from "@/context/CRMContext";
import { formatRelativeTime } from "@/lib/utils";
import { 
  Clock, 
  ArrowRight, 
  Phone, 
  Mail, 
  MessageSquare, 
  Calendar, 
  TrendingUp, 
  CheckCircle2, 
  FileText 
} from "lucide-react";

export function RecentActivityFeed() {
  const { activities } = useCRM();

  const recent = activities.slice(0, 5);

  const getActivityIcon = (type: string) => {
    switch (type) {
      case "CALL": return <Phone className="w-3.5 h-3.5 text-purple-500" />;
      case "EMAIL": return <Mail className="w-3.5 h-3.5 text-blue-500" />;
      case "WHATSAPP": return <MessageSquare className="w-3.5 h-3.5 text-emerald-500" />;
      case "MEETING": return <Calendar className="w-3.5 h-3.5 text-amber-500" />;
      case "STAGE_CHANGE": return <TrendingUp className="w-3.5 h-3.5 text-indigo-500" />;
      case "TASK_DONE": return <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />;
      default: return <FileText className="w-3.5 h-3.5 text-slate-500" />;
    }
  };

  return (
    <div className="bg-card p-5 rounded-lg border border-border shadow-card space-y-3">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-sm font-bold text-foreground">Live Activity Stream</h3>
          <p className="text-xs text-slate-500">Real-time team outreach & deal updates</p>
        </div>
        <Link
          href="/activities"
          className="text-xs font-semibold text-primary hover:underline flex items-center gap-1"
        >
          <span>Audit Log</span>
          <ArrowRight className="w-3 h-3" />
        </Link>
      </div>

      <div className="space-y-3 pt-1">
        {recent.map((act) => (
          <div key={act.id} className="flex items-start gap-3 text-xs">
            <div className="w-7 h-7 rounded-lg bg-slate-100 dark:bg-slate-800/80 border border-border flex items-center justify-center flex-shrink-0 mt-0.5">
              {getActivityIcon(act.type)}
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-1">
                <h4 className="font-semibold text-foreground truncate">{act.title}</h4>
                <span className="text-[10px] text-slate-400 flex-shrink-0">{formatRelativeTime(act.createdAt)}</span>
              </div>
              <p className="text-slate-500 truncate text-[11px] mt-0.5">{act.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
