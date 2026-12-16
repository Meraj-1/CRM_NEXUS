"use client";

import React, { useState } from "react";
import { WorkspaceSettings } from "@/components/settings/WorkspaceSettings";
import { TeamManagement } from "@/components/settings/TeamManagement";
import { BillingPlans } from "@/components/settings/BillingPlans";
import { Building2, Users, CreditCard } from "lucide-react";

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState<"workspace" | "team" | "billing">("workspace");

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-bold tracking-tight text-foreground">Workspace Settings & Administration</h1>
        <p className="text-xs text-slate-500 mt-0.5">
          Manage company profile, user access permissions, and SaaS subscription tiers.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 p-1 bg-card rounded-lg border border-border w-fit shadow-sm">
        <button
          onClick={() => setActiveTab("workspace")}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-all ${
            activeTab === "workspace"
              ? "bg-primary text-white shadow-sm"
              : "text-slate-500 hover:text-foreground"
          }`}
        >
          <Building2 className="w-3.5 h-3.5" />
          <span>Workspace</span>
        </button>

        <button
          onClick={() => setActiveTab("team")}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-all ${
            activeTab === "team"
              ? "bg-primary text-white shadow-sm"
              : "text-slate-500 hover:text-foreground"
          }`}
        >
          <Users className="w-3.5 h-3.5" />
          <span>Team & Roles</span>
        </button>

        <button
          onClick={() => setActiveTab("billing")}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-all ${
            activeTab === "billing"
              ? "bg-primary text-white shadow-sm"
              : "text-slate-500 hover:text-foreground"
          }`}
        >
          <CreditCard className="w-3.5 h-3.5" />
          <span>Billing & Plans</span>
        </button>
      </div>

      {/* Content */}
      {activeTab === "workspace" && <WorkspaceSettings />}
      {activeTab === "team" && <TeamManagement />}
      {activeTab === "billing" && <BillingPlans />}
    </div>
  );
}
