"use client";

import React from "react";
import { WorkflowList } from "@/components/automation/WorkflowList";

export default function AutomationPage() {
  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-xl font-bold tracking-tight text-foreground">Sales Automation & Workflow Rules</h1>
        <p className="text-xs text-slate-500 mt-0.5">
          Build triggers and automated actions to scale customer interactions seamlessly.
        </p>
      </div>

      <WorkflowList />
    </div>
  );
}
