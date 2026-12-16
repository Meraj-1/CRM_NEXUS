"use client";

import React from "react";
import { ActivityLogView } from "@/components/activities/ActivityLogView";

export default function ActivitiesPage() {
  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-xl font-bold tracking-tight text-foreground">Tasks, Follow-ups & Activity Logs</h1>
        <p className="text-xs text-slate-500 mt-0.5">
          Actionable reminders and comprehensive chronological timeline of team interactions.
        </p>
      </div>

      <ActivityLogView />
    </div>
  );
}
