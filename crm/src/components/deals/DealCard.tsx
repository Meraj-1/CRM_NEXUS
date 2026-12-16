"use client";

import React from "react";
import { Deal } from "@/types";
import { useCRM } from "@/context/CRMContext";
import { PriorityBadge } from "@/components/ui/Badge";
import { formatCurrency, formatDate } from "@/lib/utils";
import { Building, Calendar, DollarSign, GripVertical, User } from "lucide-react";

interface DealCardProps {
  deal: Deal;
  onClick: () => void;
  onDragStart?: (e: React.DragEvent, dealId: string) => void;
}

export function DealCard({ deal, onClick, onDragStart }: DealCardProps) {
  const { currentOrg, users } = useCRM();
  const assignedUser = users.find((u) => u.id === deal.assignedToId);

  return (
    <div
      draggable
      onDragStart={(e) => onDragStart && onDragStart(e, deal.id)}
      onClick={onClick}
      className="bg-card hover:border-primary/50 text-card-foreground p-3.5 rounded-lg border border-border shadow-card hover:shadow-card-hover transition-all duration-200 cursor-grab active:cursor-grabbing group select-none relative"
    >
      {/* Top row: Priority badge & probability */}
      <div className="flex items-center justify-between gap-2 mb-2">
        <PriorityBadge priority={deal.priority} />
        <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 bg-slate-100 dark:bg-slate-800/80 px-2 py-0.5 rounded-full">
          {deal.probability}% win
        </span>
      </div>

      {/* Deal Title */}
      <h4 className="text-xs font-bold text-foreground group-hover:text-primary transition-colors leading-snug line-clamp-2">
        {deal.title}
      </h4>

      {/* Company Name */}
      <div className="flex items-center gap-1.5 text-[11px] text-slate-500 dark:text-slate-400 mt-1.5">
        <Building className="w-3 h-3 flex-shrink-0" />
        <span className="truncate">{deal.companyName}</span>
      </div>

      {/* Value & Owner Footer */}
      <div className="flex items-center justify-between mt-3 pt-2.5 border-t border-border/60">
        <span className="text-xs font-black text-foreground">
          {formatCurrency(deal.value, currentOrg.currency)}
        </span>

        <div className="flex items-center gap-2">
          {deal.expectedCloseDate && (
            <span className="text-[10px] text-slate-400 hidden sm:inline">
              {formatDate(deal.expectedCloseDate)}
            </span>
          )}
          {assignedUser?.avatar && (
            <img
              src={assignedUser.avatar}
              alt={assignedUser.name}
              title={`Owner: ${assignedUser.name}`}
              className="w-5 h-5 rounded-full object-cover ring-1 ring-border"
            />
          )}
        </div>
      </div>
    </div>
  );
}
