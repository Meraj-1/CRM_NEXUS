"use client";

import React, { useState, useEffect } from "react";
import { useCRM } from "@/context/CRMContext";
import { Modal } from "@/components/ui/Modal";
import { Deal, Priority } from "@/types";

interface AddEditDealModalProps {
  isOpen: boolean;
  onClose: () => void;
  deal?: Deal | null;
  defaultStageId?: string;
}

export function AddEditDealModal({ isOpen, onClose, deal, defaultStageId }: AddEditDealModalProps) {
  const { addDeal, updateDeal, currentPipeline, users, currentOrg } = useCRM();

  const [formData, setFormData] = useState({
    title: "",
    value: 250000,
    stageId: defaultStageId || currentPipeline.stages[0]?.id || "",
    companyName: "",
    contactName: "",
    assignedToId: "",
    priority: "HIGH" as Priority,
    expectedCloseDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10),
    probability: 50,
    tags: "Enterprise, Q1",
    notes: "",
  });

  useEffect(() => {
    if (deal) {
      setFormData({
        title: deal.title,
        value: deal.value,
        stageId: deal.stageId,
        companyName: deal.companyName,
        contactName: deal.contactName,
        assignedToId: deal.assignedToId,
        priority: deal.priority,
        expectedCloseDate: deal.expectedCloseDate ? deal.expectedCloseDate.slice(0, 10) : "",
        probability: deal.probability,
        tags: deal.tags?.join(", ") || "",
        notes: deal.notes || "",
      });
    } else {
      const defaultStage = currentPipeline.stages.find((s) => s.id === defaultStageId) || currentPipeline.stages[0];
      setFormData({
        title: "",
        value: 250000,
        stageId: defaultStage?.id || "",
        companyName: "",
        contactName: "",
        assignedToId: users[0]?.id || "",
        priority: "HIGH",
        expectedCloseDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10),
        probability: defaultStage?.probability || 25,
        tags: "Pipeline",
        notes: "",
      });
    }
  }, [deal, defaultStageId, isOpen, currentPipeline, users]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title.trim()) return;

    const parsedTags = formData.tags
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean);

    if (deal) {
      updateDeal(deal.id, {
        title: formData.title,
        value: Number(formData.value) || 0,
        stageId: formData.stageId,
        companyName: formData.companyName,
        contactName: formData.contactName,
        assignedToId: formData.assignedToId,
        priority: formData.priority,
        expectedCloseDate: formData.expectedCloseDate,
        probability: Number(formData.probability) || 0,
        tags: parsedTags,
        notes: formData.notes,
      });
    } else {
      addDeal({
        pipelineId: currentPipeline.id,
        stageId: formData.stageId,
        title: formData.title,
        value: Number(formData.value) || 0,
        currency: currentOrg.currency,
        companyName: formData.companyName || "Direct Client",
        contactName: formData.contactName || "Contact Person",
        assignedToId: formData.assignedToId || users[0]?.id || "usr-1",
        priority: formData.priority,
        expectedCloseDate: formData.expectedCloseDate,
        probability: Number(formData.probability) || 0,
        tags: parsedTags,
        notes: formData.notes,
      });
    }

    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={deal ? "Edit Deal Information" : "Create New Sales Deal"}
      description="Track expected revenue, closing timeline, and assigned account reps."
      maxWidth="xl"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
            Deal Opportunity Title *
          </label>
          <input
            type="text"
            required
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            placeholder="e.g. Enterprise CRM Annual Subscription (50 seats)"
            className="w-full px-3 py-2 text-xs rounded-lg border border-border bg-slate-50 dark:bg-slate-900 text-foreground focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
              Deal Value ({currentOrg.currencySymbol}) *
            </label>
            <input
              type="number"
              required
              min="0"
              value={formData.value}
              onChange={(e) => setFormData({ ...formData, value: Number(e.target.value) })}
              className="w-full px-3 py-2 text-xs rounded-lg border border-border bg-slate-50 dark:bg-slate-900 text-foreground outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
              Pipeline Stage
            </label>
            <select
              value={formData.stageId}
              onChange={(e) => {
                const selectedStage = currentPipeline.stages.find((s) => s.id === e.target.value);
                setFormData({
                  ...formData,
                  stageId: e.target.value,
                  probability: selectedStage?.probability ?? formData.probability,
                });
              }}
              className="w-full px-3 py-2 text-xs rounded-lg border border-border bg-slate-50 dark:bg-slate-900 text-foreground outline-none"
            >
              {currentPipeline.stages.map((stage) => (
                <option key={stage.id} value={stage.id}>
                  {stage.name} ({stage.probability}%)
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
              Company Name
            </label>
            <input
              type="text"
              value={formData.companyName}
              onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
              placeholder="e.g. Acme Tech Solutions"
              className="w-full px-3 py-2 text-xs rounded-lg border border-border bg-slate-50 dark:bg-slate-900 text-foreground outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
              Primary Contact Person
            </label>
            <input
              type="text"
              value={formData.contactName}
              onChange={(e) => setFormData({ ...formData, contactName: e.target.value })}
              placeholder="e.g. Rajesh Mehra"
              className="w-full px-3 py-2 text-xs rounded-lg border border-border bg-slate-50 dark:bg-slate-900 text-foreground outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
              Assigned Sales Rep
            </label>
            <select
              value={formData.assignedToId}
              onChange={(e) => setFormData({ ...formData, assignedToId: e.target.value })}
              className="w-full px-3 py-2 text-xs rounded-lg border border-border bg-slate-50 dark:bg-slate-900 text-foreground outline-none"
            >
              {users.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.name} ({u.role.replace("_", " ")})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
              Expected Close Date
            </label>
            <input
              type="date"
              value={formData.expectedCloseDate}
              onChange={(e) => setFormData({ ...formData, expectedCloseDate: e.target.value })}
              className="w-full px-3 py-2 text-xs rounded-lg border border-border bg-slate-50 dark:bg-slate-900 text-foreground outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
              Deal Priority
            </label>
            <select
              value={formData.priority}
              onChange={(e) => setFormData({ ...formData, priority: e.target.value as Priority })}
              className="w-full px-3 py-2 text-xs rounded-lg border border-border bg-slate-50 dark:bg-slate-900 text-foreground outline-none"
            >
              <option value="LOW">Low</option>
              <option value="MEDIUM">Medium</option>
              <option value="HIGH">High</option>
              <option value="URGENT">Urgent ⚡</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
              Win Probability %
            </label>
            <input
              type="number"
              min="0"
              max="100"
              value={formData.probability}
              onChange={(e) => setFormData({ ...formData, probability: Number(e.target.value) })}
              className="w-full px-3 py-2 text-xs rounded-lg border border-border bg-slate-50 dark:bg-slate-900 text-foreground outline-none"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
            Tags (comma separated)
          </label>
          <input
            type="text"
            value={formData.tags}
            onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
            placeholder="e.g. Enterprise, Urgent, Q1 Priority"
            className="w-full px-3 py-2 text-xs rounded-lg border border-border bg-slate-50 dark:bg-slate-900 text-foreground outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
            Deal Details & Next Steps
          </label>
          <textarea
            rows={3}
            value={formData.notes}
            onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
            placeholder="Key decision makers, quotation terms, discounts offered..."
            className="w-full px-3 py-2 text-xs rounded-lg border border-border bg-slate-50 dark:bg-slate-900 text-foreground outline-none resize-none"
          />
        </div>

        <div className="flex items-center justify-end gap-3 pt-4 border-t border-border">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-5 py-2 text-xs font-semibold bg-primary hover:bg-primary/90 text-white rounded-lg shadow-md transition-all"
          >
            {deal ? "Save Changes" : "Create Deal"}
          </button>
        </div>
      </form>
    </Modal>
  );
}
