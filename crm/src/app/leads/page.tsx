"use client";

import React from "react";
import { LeadsTable } from "@/components/leads/LeadsTable";
import { Users } from "lucide-react";

export default function LeadsPage() {
  return (
    <div className="space-y-4">
      <div>
        <div className="flex items-center gap-2">
          <h1 className="text-xl font-bold tracking-tight text-foreground">Lead Management & Inbound Hub</h1>
        </div>
        <p className="text-xs text-slate-500 mt-0.5">
          Capture, qualify, and engage with potential clients across WhatsApp, Email, and Phone.
        </p>
      </div>

      <LeadsTable />
    </div>
  );
}
