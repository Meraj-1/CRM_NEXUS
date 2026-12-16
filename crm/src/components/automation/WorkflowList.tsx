"use client";

import React, { useState } from "react";
import { useCRM } from "@/context/CRMContext";
import { AutomationRule } from "@/types";
import { formatDate, formatRelativeTime } from "@/lib/utils";
import { 
  Zap, 
  Plus, 
  MessageSquare, 
  Mail, 
  CheckCircle2, 
  Bell, 
  ArrowRight, 
  Power, 
  Activity,
  Play
} from "lucide-react";
import { CreateWorkflowModal } from "./CreateWorkflowModal";

export function WorkflowList() {
  const { automations, toggleAutomation } = useCRM();
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  const getActionIcon = (action: string) => {
    switch (action) {
      case "SEND_WHATSAPP": return <MessageSquare className="w-4 h-4 text-emerald-500" />;
      case "SEND_EMAIL": return <Mail className="w-4 h-4 text-blue-500" />;
      case "CREATE_TASK": return <CheckCircle2 className="w-4 h-4 text-purple-500" />;
      default: return <Bell className="w-4 h-4 text-amber-500" />;
    }
  };

  return (
    <div className="space-y-4">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-card p-4 rounded-lg border border-border shadow-card">
        <div>
          <h3 className="text-sm font-bold text-foreground">Sales & Marketing Automation Engine</h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Trigger automated actions on WhatsApp, Email & Task pipelines without manual work.
          </p>
        </div>

        <button
          onClick={() => setIsCreateModalOpen(true)}
          className="px-3.5 py-1.5 rounded-lg bg-primary hover:bg-primary/90 text-white text-xs font-semibold shadow-sm flex items-center gap-1.5 transition-colors self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>New Workflow</span>
        </button>
      </div>

      {/* Rules List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {automations.map((rule) => (
          <div
            key={rule.id}
            className={`p-5 rounded-lg bg-card border transition-all space-y-4 shadow-card ${
              rule.isActive
                ? "border-border hover:shadow-card-hover"
                : "border-border/50 opacity-60 bg-slate-50/50 dark:bg-slate-900/30"
            }`}
          >
            {/* Header with Title & Active Toggle */}
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-amber-500/10 border border-amber-500/20 text-amber-500 flex items-center justify-center">
                  <Zap className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-foreground leading-snug">{rule.name}</h4>
                  <span className="text-[10px] text-slate-400 block">{formatDate(rule.createdAt)}</span>
                </div>
              </div>

              {/* Toggle Switch */}
              <button
                onClick={() => toggleAutomation(rule.id)}
                className={`relative inline-flex h-5 w-9 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                  rule.isActive ? "bg-emerald-500" : "bg-slate-300 dark:bg-slate-700"
                }`}
                title={rule.isActive ? "Disable workflow" : "Enable workflow"}
              >
                <span
                  className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                    rule.isActive ? "translate-x-4" : "translate-x-0"
                  }`}
                />
              </button>
            </div>

            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              {rule.description}
            </p>

            {/* Trigger -> Action Pathway Box */}
            <div className="p-2.5 rounded-lg bg-slate-50 dark:bg-slate-900/60 border border-border text-[11px] space-y-2">
              <div className="flex items-center gap-1.5 text-slate-600 dark:text-slate-300">
                <span className="font-bold text-slate-400">WHEN:</span>
                <span className="truncate">{rule.trigger.replace(/_/g, " ")}</span>
              </div>
              <div className="flex items-center gap-1.5 text-primary font-semibold">
                <ArrowRight className="w-3 h-3 text-slate-400" />
                <span className="flex items-center gap-1">
                  {getActionIcon(rule.action)}
                  <span className="truncate">{rule.action.replace(/_/g, " ")}</span>
                </span>
              </div>
            </div>

            {/* Execution Stats Footer */}
            <div className="flex items-center justify-between pt-2 border-t border-border text-[11px] text-slate-400">
              <span className="flex items-center gap-1">
                <Play className="w-3 h-3 text-emerald-500" />
                <span>{rule.executionCount} triggered</span>
              </span>
              {rule.lastExecutedAt && (
                <span>Last: {formatRelativeTime(rule.lastExecutedAt)}</span>
              )}
            </div>
          </div>
        ))}
      </div>

      <CreateWorkflowModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
      />
    </div>
  );
}
