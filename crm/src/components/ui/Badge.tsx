import React from "react";
import { LeadStatus, Priority, PlanTier } from "@/types";
import { getStatusBadgeClasses, getPriorityBadgeClasses } from "@/lib/utils";

export function StatusBadge({ status }: { status: LeadStatus }) {
  const meta = getStatusBadgeClasses(status);
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border ${meta.bg} ${meta.text} ${meta.border}`}>
      {meta.label}
    </span>
  );
}

export function PriorityBadge({ priority }: { priority: Priority }) {
  const meta = getPriorityBadgeClasses(priority);
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md text-xs font-medium ${meta.bg}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${meta.dot}`} />
      {meta.text}
    </span>
  );
}

export function PlanBadge({ plan }: { plan: PlanTier }) {
  const styles: Record<PlanTier, { bg: string; text: string; border: string }> = {
    FREE: { bg: "bg-slate-500/10", text: "text-slate-500 dark:text-slate-400", border: "border-slate-500/20" },
    STARTER: { bg: "bg-blue-500/10", text: "text-blue-600 dark:text-blue-400", border: "border-blue-500/20" },
    PRO: { bg: "bg-gradient-to-r from-amber-500/10 to-orange-500/10", text: "text-amber-600 dark:text-amber-400", border: "border-amber-500/30" },
    ENTERPRISE: { bg: "bg-gradient-to-r from-purple-500/10 to-indigo-500/10", text: "text-purple-600 dark:text-purple-400", border: "border-purple-500/30" },
  };

  const style = styles[plan] || styles.FREE;

  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold tracking-wider uppercase border ${style.bg} ${style.text} ${style.border}`}>
      {plan}
    </span>
  );
}
