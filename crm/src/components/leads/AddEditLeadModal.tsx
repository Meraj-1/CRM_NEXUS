"use client";

import React, { useState, useEffect } from "react";
import { useCRM } from "@/context/CRMContext";
import { Modal } from "@/components/ui/Modal";
import { Lead, LeadStatus, LeadSource, Priority } from "@/types";

interface AddEditLeadModalProps {
  isOpen: boolean;
  onClose: () => void;
  lead?: Lead | null;
}

export function AddEditLeadModal({ isOpen, onClose, lead }: AddEditLeadModalProps) {
  const { addLead, updateLead, users } = useCRM();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    title: "",
    status: "NEW" as LeadStatus,
    source: "WEBSITE" as LeadSource,
    priority: "MEDIUM" as Priority,
    estimatedValue: 100000,
    assignedToId: "",
    notes: "",
    tags: "Enterprise, Q1 Priority",
  });

  useEffect(() => {
    if (lead) {
      setFormData({
        name: lead.name,
        email: lead.email || "",
        phone: lead.phone || "",
        company: lead.company || "",
        title: lead.title || "",
        status: lead.status,
        source: lead.source,
        priority: lead.priority,
        estimatedValue: lead.estimatedValue || 0,
        assignedToId: lead.assignedToId || users[0]?.id || "",
        notes: lead.notes || "",
        tags: lead.tags?.join(", ") || "",
      });
    } else {
      setFormData({
        name: "",
        email: "",
        phone: "",
        company: "",
        title: "",
        status: "NEW",
        source: "WEBSITE",
        priority: "MEDIUM",
        estimatedValue: 100000,
        assignedToId: users[0]?.id || "",
        notes: "",
        tags: "Inbound",
      });
    }
  }, [lead, isOpen, users]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim()) return;

    const parsedTags = formData.tags
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean);

    if (lead) {
      updateLead(lead.id, {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        company: formData.company,
        title: formData.title,
        status: formData.status,
        source: formData.source,
        priority: formData.priority,
        estimatedValue: Number(formData.estimatedValue) || 0,
        assignedToId: formData.assignedToId,
        notes: formData.notes,
        tags: parsedTags,
      });
    } else {
      addLead({
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        company: formData.company,
        title: formData.title,
        status: formData.status,
        source: formData.source,
        priority: formData.priority,
        estimatedValue: Number(formData.estimatedValue) || 0,
        assignedToId: formData.assignedToId || users[0]?.id || "usr-1",
        notes: formData.notes,
        tags: parsedTags,
      });
    }

    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={lead ? "Edit Lead Information" : "Create New Lead"}
      description="Enter contact details, estimated deal size, and source information."
      maxWidth="xl"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
              Full Name *
            </label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="e.g. Vikram Sharma"
              className="w-full px-3 py-2 text-xs rounded-lg border border-border bg-slate-50 dark:bg-slate-900 text-foreground focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
              Company / Organization
            </label>
            <input
              type="text"
              value={formData.company}
              onChange={(e) => setFormData({ ...formData, company: e.target.value })}
              placeholder="e.g. Acme Industries Ltd."
              className="w-full px-3 py-2 text-xs rounded-lg border border-border bg-slate-50 dark:bg-slate-900 text-foreground focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
              Email Address *
            </label>
            <input
              type="email"
              required
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              placeholder="e.g. vikram@acme.com"
              className="w-full px-3 py-2 text-xs rounded-lg border border-border bg-slate-50 dark:bg-slate-900 text-foreground focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
              Phone / WhatsApp
            </label>
            <input
              type="text"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              placeholder="+91 98765 43210"
              className="w-full px-3 py-2 text-xs rounded-lg border border-border bg-slate-50 dark:bg-slate-900 text-foreground focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
              Job Title / Designation
            </label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              placeholder="e.g. VP of Operations"
              className="w-full px-3 py-2 text-xs rounded-lg border border-border bg-slate-50 dark:bg-slate-900 text-foreground focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
              Estimated Deal Value (₹/$)
            </label>
            <input
              type="number"
              min="0"
              value={formData.estimatedValue}
              onChange={(e) => setFormData({ ...formData, estimatedValue: Number(e.target.value) })}
              className="w-full px-3 py-2 text-xs rounded-lg border border-border bg-slate-50 dark:bg-slate-900 text-foreground focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
              Lead Status
            </label>
            <select
              value={formData.status}
              onChange={(e) => setFormData({ ...formData, status: e.target.value as LeadStatus })}
              className="w-full px-3 py-2 text-xs rounded-lg border border-border bg-slate-50 dark:bg-slate-900 text-foreground focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
            >
              <option value="NEW">New</option>
              <option value="CONTACTED">Contacted</option>
              <option value="QUALIFIED">Qualified</option>
              <option value="PROPOSAL_SENT">Proposal Sent</option>
              <option value="WON">Won (Converted)</option>
              <option value="LOST">Lost</option>
              <option value="JUNK">Junk / Invalid</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
              Acquisition Source
            </label>
            <select
              value={formData.source}
              onChange={(e) => setFormData({ ...formData, source: e.target.value as LeadSource })}
              className="w-full px-3 py-2 text-xs rounded-lg border border-border bg-slate-50 dark:bg-slate-900 text-foreground focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
            >
              <option value="WEBSITE">Website Form</option>
              <option value="META_ADS">Meta / FB Ads</option>
              <option value="GOOGLE_ADS">Google Ads</option>
              <option value="LINKEDIN">LinkedIn Outreach</option>
              <option value="REFERRAL">Referral</option>
              <option value="COLD_OUTREACH">Cold Outreach</option>
              <option value="WHATSAPP">WhatsApp Inbound</option>
              <option value="OTHER">Other</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
              Priority
            </label>
            <select
              value={formData.priority}
              onChange={(e) => setFormData({ ...formData, priority: e.target.value as Priority })}
              className="w-full px-3 py-2 text-xs rounded-lg border border-border bg-slate-50 dark:bg-slate-900 text-foreground focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
            >
              <option value="LOW">Low</option>
              <option value="MEDIUM">Medium</option>
              <option value="HIGH">High</option>
              <option value="URGENT">Urgent ⚡</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
              Assign Sales Rep
            </label>
            <select
              value={formData.assignedToId}
              onChange={(e) => setFormData({ ...formData, assignedToId: e.target.value })}
              className="w-full px-3 py-2 text-xs rounded-lg border border-border bg-slate-50 dark:bg-slate-900 text-foreground focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
            >
              {users.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.name} ({u.role.replace("_", " ")})
                </option>
              ))}
            </select>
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
            placeholder="e.g. VIP, Inbound, High Budget"
            className="w-full px-3 py-2 text-xs rounded-lg border border-border bg-slate-50 dark:bg-slate-900 text-foreground focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
            Notes / Requirement Summary
          </label>
          <textarea
            rows={3}
            value={formData.notes}
            onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
            placeholder="Enter any client requirements, follow-up notes, or budget details..."
            className="w-full px-3 py-2 text-xs rounded-lg border border-border bg-slate-50 dark:bg-slate-900 text-foreground focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none resize-none"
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
            {lead ? "Save Changes" : "Create Lead"}
          </button>
        </div>
      </form>
    </Modal>
  );
}
