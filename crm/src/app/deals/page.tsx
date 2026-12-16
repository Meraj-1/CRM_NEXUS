"use client";

import React from "react";
import { KanbanBoard } from "@/components/deals/KanbanBoard";

export default function DealsPage() {
  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-xl font-bold tracking-tight text-foreground">Sales Pipeline & Kanban Deals</h1>
        <p className="text-xs text-slate-500 mt-0.5">
          Drag and drop opportunities through deal stages to forecast and close revenue.
        </p>
      </div>

      <KanbanBoard />
    </div>
  );
}
