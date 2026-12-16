"use client";

import React, { useState } from "react";
import { Modal } from "@/components/ui/Modal";
import { useCRM } from "@/context/CRMContext";
import { Lead, LeadStatus } from "@/types";
import { StatusBadge, PriorityBadge } from "@/components/ui/Badge";
import { formatCurrency, formatDate, getSourceLabel, formatRelativeTime } from "@/lib/utils";
import { 
  Building, 
  Mail, 
  Phone, 
  Tag, 
  Calendar, 
  TrendingUp, 
  Clock, 
  MessageSquare, 
  Plus, 
  CheckCircle,
  ExternalLink,
  Edit2,
  Trash2
} from "lucide-react";
import { QuickCommunicationModal } from "./QuickCommunicationModal";
import { LeadScoreCard } from "./LeadScoreCard";

interface LeadDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  lead: Lead | null;
  onEdit: (lead: Lead) => void;
}

export function LeadDetailModal({ isOpen, onClose, lead, onEdit }: LeadDetailModalProps) {
  const { currentOrg, users, updateLeadStatus, deleteLead, activities, logActivity, addDeal, currentPipeline } = useCRM();
  const [commModalOpen, setCommModalOpen] = useState(false);
  const [commChannel, setCommChannel] = useState<"WHATSAPP" | "EMAIL" | "CALL">("WHATSAPP");
  const [noteInput, setNoteInput] = useState("");

  if (!lead) return null;

  const assignedUser = users.find((u) => u.id === lead.assignedToId);
  const leadActivities = activities.filter((a) => a.entityId === lead.id);

  const handleStatusChange = (newStatus: LeadStatus) => {
    updateLeadStatus(lead.id, newStatus);
  };

  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!noteInput.trim()) return;

    logActivity({
      type: "NOTE",
      title: "Note Added to Lead",
      description: noteInput,
      entityType: "LEAD",
      entityId: lead.id,
      entityName: lead.name,
    });
    setNoteInput("");
  };

  const handleConvertToDeal = () => {
    const firstStage = currentPipeline.stages[0];
    addDeal({
      pipelineId: currentPipeline.id,
      stageId: firstStage.id,
      title: `${lead.company || lead.name} - CRM Opportunity`,
      value: lead.estimatedValue || 100000,
      currency: currentOrg.currency,
      contactName: lead.name,
      companyName: lead.company || "Individual Account",
      assignedToId: lead.assignedToId || users[0]?.id || "usr-1",
      priority: lead.priority,
      expectedCloseDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10),
      probability: firstStage.probability,
      tags: [...lead.tags, "Converted Lead"],
      notes: lead.notes,
    });

    updateLeadStatus(lead.id, "WON");
    alert("Lead converted into Deal Pipeline successfully!");
    onClose();
  };

  const handleDelete = () => {
    if (confirm(`Are you sure you want to delete lead ${lead.name}?`)) {
      deleteLead(lead.id);
      onClose();
    }
  };

  return (
    <>
      <Modal
        isOpen={isOpen}
        onClose={onClose}
        title={lead.name}
        description={lead.title ? `${lead.title} at ${lead.company || "Company"}` : (lead.company || "Individual Client")}
        maxWidth="2xl"
      >
        <div className="space-y-6">
          {/* Top Action Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-lg bg-slate-50 dark:bg-slate-900/60 border border-border">
            <div className="flex items-center gap-2">
              <StatusBadge status={lead.status} />
              <PriorityBadge priority={lead.priority} />
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => {
                  setCommChannel("WHATSAPP");
                  setCommModalOpen(true);
                }}
                className="p-2 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-xs font-semibold flex items-center gap-1.5 transition-colors"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>WhatsApp</span>
              </button>

              <button
                onClick={() => {
                  setCommChannel("EMAIL");
                  setCommModalOpen(true);
                }}
                className="p-2 rounded-lg bg-blue-500/10 hover:bg-blue-500/20 text-blue-600 dark:text-blue-400 text-xs font-semibold flex items-center gap-1.5 transition-colors"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>Email</span>
              </button>

              <button
                onClick={() => {
                  setCommChannel("CALL");
                  setCommModalOpen(true);
                }}
                className="p-2 rounded-lg bg-purple-500/10 hover:bg-purple-500/20 text-purple-600 dark:text-purple-400 text-xs font-semibold flex items-center gap-1.5 transition-colors"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>Call</span>
              </button>

              <button
                onClick={() => {
                  onClose();
                  onEdit(lead);
                }}
                className="p-2 rounded-lg border border-border hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 text-xs font-semibold transition-colors"
              >
                <Edit2 className="w-3.5 h-3.5" />
              </button>

              <button
                onClick={handleDelete}
                className="p-2 rounded-lg border border-rose-500/20 hover:bg-rose-500/10 text-rose-600 text-xs font-semibold transition-colors"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <LeadScoreCard leadId={lead.id} />

          {/* Quick Stage Progression */}
          <div>
            <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2">
              Lead Lifecycle Stage
            </label>
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-1.5">
              {(["NEW", "CONTACTED", "QUALIFIED", "PROPOSAL_SENT", "WON", "LOST"] as LeadStatus[]).map((st) => (
                <button
                  key={st}
                  onClick={() => handleStatusChange(st)}
                  className={`py-1.5 px-2 text-[11px] font-bold rounded-lg border transition-all text-center ${
                    lead.status === st
                      ? "bg-primary text-white border-primary shadow-sm"
                      : "bg-card hover:bg-slate-100 dark:hover:bg-slate-800 border-border text-slate-600 dark:text-slate-400"
                  }`}
                >
                  {st.replace("_", " ")}
                </button>
              ))}
            </div>
          </div>

          {/* Details Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-lg bg-card border border-border">
            <div>
              <span className="text-[11px] text-slate-400 font-semibold block">Email</span>
              <div className="flex items-center gap-2 mt-0.5 text-xs font-medium text-foreground">
                <Mail className="w-3.5 h-3.5 text-slate-400" />
                <span>{lead.email || "No email"}</span>
              </div>
            </div>

            <div>
              <span className="text-[11px] text-slate-400 font-semibold block">Phone</span>
              <div className="flex items-center gap-2 mt-0.5 text-xs font-medium text-foreground">
                <Phone className="w-3.5 h-3.5 text-slate-400" />
                <span>{lead.phone || "No phone"}</span>
              </div>
            </div>

            <div>
              <span className="text-[11px] text-slate-400 font-semibold block">Estimated Value</span>
              <div className="flex items-center gap-2 mt-0.5 text-sm font-bold text-emerald-600 dark:text-emerald-400">
                <TrendingUp className="w-3.5 h-3.5" />
                <span>{formatCurrency(lead.estimatedValue, currentOrg.currency)}</span>
              </div>
            </div>

            <div>
              <span className="text-[11px] text-slate-400 font-semibold block">Acquisition Source</span>
              <div className="flex items-center gap-2 mt-0.5 text-xs font-medium text-foreground">
                <Tag className="w-3.5 h-3.5 text-slate-400" />
                <span>{getSourceLabel(lead.source)}</span>
              </div>
            </div>

            <div>
              <span className="text-[11px] text-slate-400 font-semibold block">Assigned Account Exec</span>
              <div className="flex items-center gap-2 mt-1">
                {assignedUser?.avatar && (
                  <img src={assignedUser.avatar} alt="" className="w-5 h-5 rounded-full object-cover" />
                )}
                <span className="text-xs font-medium text-foreground">{assignedUser?.name || "Unassigned"}</span>
              </div>
            </div>

            <div>
              <span className="text-[11px] text-slate-400 font-semibold block">Created Date</span>
              <div className="flex items-center gap-2 mt-0.5 text-xs font-medium text-foreground">
                <Calendar className="w-3.5 h-3.5 text-slate-400" />
                <span>{formatDate(lead.createdAt)}</span>
              </div>
            </div>
          </div>

          {/* Lead Notes */}
          {lead.notes && (
            <div className="p-3.5 rounded-lg bg-amber-500/10 border border-amber-500/20 text-xs">
              <span className="font-bold text-amber-700 dark:text-amber-300 block mb-1">Requirements & Notes:</span>
              <p className="text-slate-700 dark:text-slate-300 leading-relaxed">{lead.notes}</p>
            </div>
          )}

          {/* Convert to Deal Button */}
          {lead.status !== "WON" && (
            <button
              onClick={handleConvertToDeal}
              className="w-full py-2.5 px-4 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold text-xs shadow-md flex items-center justify-center gap-2 transition-all"
            >
              <TrendingUp className="w-4 h-4" />
              <span>Convert Lead into Opportunity Pipeline Deal</span>
            </button>
          )}

          {/* Activity Timeline */}
          <div className="space-y-3 pt-2">
            <h4 className="text-xs font-bold text-foreground uppercase tracking-wider flex items-center gap-2">
              <Clock className="w-3.5 h-3.5 text-slate-400" />
              <span>Lead Activity & Audit Timeline</span>
            </h4>

            {/* Add Note Bar */}
            <form onSubmit={handleAddNote} className="flex gap-2">
              <input
                type="text"
                value={noteInput}
                onChange={(e) => setNoteInput(e.target.value)}
                placeholder="Log a quick meeting note or update..."
                className="flex-1 px-3 py-1.5 text-xs rounded-lg border border-border bg-slate-50 dark:bg-slate-900 text-foreground outline-none focus:border-primary"
              />
              <button
                type="submit"
                className="px-3 py-1.5 rounded-lg bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 text-xs font-semibold text-foreground flex items-center gap-1 transition-colors"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Note</span>
              </button>
            </form>

            <div className="space-y-2.5 max-h-48 overflow-y-auto pr-1">
              {leadActivities.length === 0 ? (
                <p className="text-xs text-slate-400 py-3 text-center">No previous activity recorded for this lead.</p>
              ) : (
                leadActivities.map((act) => (
                  <div key={act.id} className="p-2.5 rounded-lg bg-card border border-border text-xs">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-foreground">{act.title}</span>
                      <span className="text-[10px] text-slate-400">{formatRelativeTime(act.createdAt)}</span>
                    </div>
                    <p className="text-slate-600 dark:text-slate-300 mt-1">{act.description}</p>
                    <span className="text-[10px] text-slate-400 mt-1 block">by {act.performedByName}</span>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </Modal>

      <QuickCommunicationModal
        isOpen={commModalOpen}
        onClose={() => setCommModalOpen(false)}
        entity={lead}
        initialChannel={commChannel}
      />
    </>
  );
}
