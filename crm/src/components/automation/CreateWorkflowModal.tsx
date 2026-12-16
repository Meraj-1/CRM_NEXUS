"use client";

import React, { useState } from "react";
import { Modal } from "@/components/ui/Modal";
import { useCRM } from "@/context/CRMContext";
import { TriggerType, ActionType } from "@/types";
import { Zap, ArrowRight } from "lucide-react";

interface CreateWorkflowModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function CreateWorkflowModal({ isOpen, onClose }: CreateWorkflowModalProps) {
  const { addAutomation } = useCRM();

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [trigger, setTrigger] = useState<TriggerType>("LEAD_CREATED");
  const [action, setAction] = useState<ActionType>("SEND_WHATSAPP");
  const [actionPayload, setActionPayload] = useState("Namaste {{lead.name}}, welcome to our platform!");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    addAutomation({
      name,
      description,
      trigger,
      action,
      actionPayload,
      isActive: true,
    });

    setName("");
    setDescription("");
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Create Sales Automation Rule"
      description="Automate repetitive tasks like instant greetings, Slack alerts, and stage follow-ups."
      maxWidth="lg"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
            Automation Rule Name *
          </label>
          <input
            type="text"
            required
            placeholder="e.g. Instant WhatsApp brochure for high budget leads"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-3 py-2 text-xs rounded-lg border border-border bg-slate-50 dark:bg-slate-900 text-foreground outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
            Rule Description
          </label>
          <input
            type="text"
            placeholder="Brief explanation of when and why this rule triggers..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full px-3 py-2 text-xs rounded-lg border border-border bg-slate-50 dark:bg-slate-900 text-foreground outline-none"
          />
        </div>

        {/* Visual If / Then Trigger -> Action Box */}
        <div className="p-4 rounded-lg bg-gradient-to-r from-blue-500/10 via-purple-500/10 to-indigo-500/10 border border-blue-500/20 space-y-4">
          <div>
            <span className="text-[10px] font-bold text-primary uppercase tracking-wider block mb-1">
              ⚡ 1. WHEN THIS HAPPENS (TRIGGER):
            </span>
            <select
              value={trigger}
              onChange={(e) => setTrigger(e.target.value as TriggerType)}
              className="w-full px-3 py-2 text-xs rounded-lg border border-border bg-card text-foreground outline-none font-semibold"
            >
              <option value="LEAD_CREATED">New Lead is Created (Any Source)</option>
              <option value="LEAD_STATUS_CHANGED">Lead Status Changes (e.g. to Qualified)</option>
              <option value="DEAL_STAGE_CHANGED">Deal Moves to Proposal Sent</option>
              <option value="DEAL_WON">Deal is Marked as Won</option>
              <option value="HIGH_VALUE_DEAL">Deal Value exceeds ₹10,00,000</option>
            </select>
          </div>

          <div>
            <span className="text-[10px] font-bold text-purple-600 dark:text-purple-400 uppercase tracking-wider block mb-1">
              🎯 2. AUTOMATICALLY DO THIS (ACTION):
            </span>
            <select
              value={action}
              onChange={(e) => setAction(e.target.value as ActionType)}
              className="w-full px-3 py-2 text-xs rounded-lg border border-border bg-card text-foreground outline-none font-semibold"
            >
              <option value="SEND_WHATSAPP">Send Instant WhatsApp Message</option>
              <option value="SEND_EMAIL">Send Automated Email</option>
              <option value="CREATE_TASK">Auto Create Urgent Follow-Up Task</option>
              <option value="NOTIFY_TEAM">Broadcast Alert to Team / Admin</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
            Action Message / Payload (Supports dynamic tags like {"{{lead.name}}"})
          </label>
          <textarea
            rows={3}
            required
            value={actionPayload}
            onChange={(e) => setActionPayload(e.target.value)}
            className="w-full px-3 py-2 text-xs rounded-lg border border-border bg-slate-50 dark:bg-slate-900 text-foreground outline-none resize-none font-mono"
          />
        </div>

        <div className="flex items-center justify-end gap-3 pt-4 border-t border-border">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 rounded-lg"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-5 py-2 text-xs font-semibold bg-primary hover:bg-primary/90 text-white rounded-lg shadow-md"
          >
            Save Automation Rule
          </button>
        </div>
      </form>
    </Modal>
  );
}
