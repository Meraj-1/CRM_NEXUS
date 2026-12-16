"use client";

import React, { useState } from "react";
import { Modal } from "@/components/ui/Modal";
import { useCRM } from "@/context/CRMContext";
import { Deal } from "@/types";
import { PriorityBadge } from "@/components/ui/Badge";
import { formatCurrency, formatDate, formatRelativeTime } from "@/lib/utils";
import { 
  Building, 
  User, 
  Calendar, 
  Percent, 
  DollarSign, 
  Clock, 
  Plus, 
  CheckCircle2, 
  XCircle, 
  Edit2, 
  Trash2,
  Tag
} from "lucide-react";

interface DealDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  deal: Deal | null;
  onEdit: (deal: Deal) => void;
}

export function DealDetailModal({ isOpen, onClose, deal, onEdit }: DealDetailModalProps) {
  const { currentPipeline, currentOrg, users, moveDealToStage, deleteDeal, activities, logActivity, updateDeal } = useCRM();
  const [noteInput, setNoteInput] = useState("");
  const [lossReasonInput, setLossReasonInput] = useState("");
  const [showLossModal, setShowLossModal] = useState(false);

  if (!deal) return null;

  const currentStage = currentPipeline.stages.find((s) => s.id === deal.stageId);
  const assignedUser = users.find((u) => u.id === deal.assignedToId);
  const dealActivities = activities.filter((a) => a.entityId === deal.id);

  const handleStageSelect = (stageId: string) => {
    const targetStage = currentPipeline.stages.find((s) => s.id === stageId);
    if (targetStage?.name.toLowerCase().includes("lost")) {
      setShowLossModal(true);
    } else {
      moveDealToStage(deal.id, stageId);
    }
  };

  const handleConfirmLost = () => {
    const lostStage = currentPipeline.stages.find((s) => s.name.toLowerCase().includes("lost"));
    if (lostStage) {
      updateDeal(deal.id, {
        stageId: lostStage.id,
        lossReason: lossReasonInput || "Budget / Competitor",
        probability: 0,
      });
      logActivity({
        type: "STAGE_CHANGE",
        title: "Deal Closed Lost",
        description: `Deal marked as lost. Reason: ${lossReasonInput || "Budget / Competitor"}`,
        entityType: "DEAL",
        entityId: deal.id,
        entityName: deal.title,
      });
    }
    setShowLossModal(false);
  };

  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!noteInput.trim()) return;

    logActivity({
      type: "NOTE",
      title: "Deal Discussion Note Added",
      description: noteInput,
      entityType: "DEAL",
      entityId: deal.id,
      entityName: deal.title,
    });
    setNoteInput("");
  };

  const handleDelete = () => {
    if (confirm(`Delete deal "${deal.title}"?`)) {
      deleteDeal(deal.id);
      onClose();
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={deal.title}
      description={`${deal.companyName} • Contact: ${deal.contactName}`}
      maxWidth="2xl"
    >
      <div className="space-y-6">
        {/* Deal Value Hero Box */}
        <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-lg bg-gradient-to-r from-blue-600/10 via-indigo-600/10 to-purple-600/10 border border-blue-500/20">
          <div>
            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">Expected Revenue</span>
            <span className="text-2xl font-black text-foreground">
              {formatCurrency(deal.value, currentOrg.currency)}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <div className="text-right">
              <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">Win Probability</span>
              <span className="text-sm font-bold text-primary">{deal.probability}%</span>
            </div>
            <PriorityBadge priority={deal.priority} />
            <button
              onClick={() => {
                onClose();
                onEdit(deal);
              }}
              className="p-2 rounded-lg border border-border bg-card hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 text-xs font-semibold"
            >
              <Edit2 className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={handleDelete}
              className="p-2 rounded-lg border border-rose-500/20 hover:bg-rose-500/10 text-rose-600 text-xs font-semibold"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Pipeline Stage Transition Tabs */}
        <div>
          <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2">
            Pipeline Stage Progression
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
            {currentPipeline.stages.map((stage) => {
              const isCurrent = stage.id === deal.stageId;
              return (
                <button
                  key={stage.id}
                  onClick={() => handleStageSelect(stage.id)}
                  className={`py-2 px-2.5 text-xs font-bold rounded-lg border transition-all text-left truncate ${
                    isCurrent
                      ? "bg-primary text-white border-primary shadow-sm ring-2 ring-primary/20"
                      : "bg-card hover:bg-slate-100 dark:hover:bg-slate-800 border-border text-slate-600 dark:text-slate-400"
                  }`}
                >
                  <div className="truncate">{stage.name}</div>
                  <div className={`text-[10px] font-medium opacity-80 ${isCurrent ? 'text-white' : 'text-slate-400'}`}>
                    {stage.probability}% prob
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Details Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-lg bg-card border border-border text-xs">
          <div>
            <span className="text-[11px] text-slate-400 font-semibold block">Company Account</span>
            <div className="flex items-center gap-2 mt-0.5 font-bold text-foreground">
              <Building className="w-3.5 h-3.5 text-slate-400" />
              <span>{deal.companyName}</span>
            </div>
          </div>

          <div>
            <span className="text-[11px] text-slate-400 font-semibold block">Primary Contact</span>
            <div className="flex items-center gap-2 mt-0.5 font-bold text-foreground">
              <User className="w-3.5 h-3.5 text-slate-400" />
              <span>{deal.contactName}</span>
            </div>
          </div>

          <div>
            <span className="text-[11px] text-slate-400 font-semibold block">Assigned Deal Owner</span>
            <div className="flex items-center gap-2 mt-1">
              {assignedUser?.avatar && (
                <img src={assignedUser.avatar} alt="" className="w-5 h-5 rounded-full object-cover" />
              )}
              <span className="font-semibold text-foreground">{assignedUser?.name || "Unassigned"}</span>
            </div>
          </div>

          <div>
            <span className="text-[11px] text-slate-400 font-semibold block">Expected Close Date</span>
            <div className="flex items-center gap-2 mt-0.5 font-semibold text-foreground">
              <Calendar className="w-3.5 h-3.5 text-slate-400" />
              <span>{deal.expectedCloseDate ? formatDate(deal.expectedCloseDate) : "Not set"}</span>
            </div>
          </div>
        </div>

        {/* Loss Reason notice if lost */}
        {deal.lossReason && (
          <div className="p-3 rounded-lg bg-rose-500/10 border border-rose-500/20 text-xs text-rose-700 dark:text-rose-400">
            <span className="font-bold block">Loss Reason:</span>
            <span>{deal.lossReason}</span>
          </div>
        )}

        {/* Deal Notes */}
        {deal.notes && (
          <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-900 border border-border text-xs">
            <span className="font-bold text-slate-500 block mb-1">Deal Notes & Requirements:</span>
            <p className="text-slate-700 dark:text-slate-300">{deal.notes}</p>
          </div>
        )}

        {/* Activity Feed */}
        <div className="space-y-3 pt-2">
          <h4 className="text-xs font-bold text-foreground uppercase tracking-wider flex items-center gap-2">
            <Clock className="w-3.5 h-3.5 text-slate-400" />
            <span>Deal Stage & History Logs</span>
          </h4>

          <form onSubmit={handleAddNote} className="flex gap-2">
            <input
              type="text"
              value={noteInput}
              onChange={(e) => setNoteInput(e.target.value)}
              placeholder="Add deal update note..."
              className="flex-1 px-3 py-1.5 text-xs rounded-lg border border-border bg-slate-50 dark:bg-slate-900 text-foreground outline-none"
            />
            <button
              type="submit"
              className="px-3 py-1.5 rounded-lg bg-primary text-white text-xs font-semibold flex items-center gap-1"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add</span>
            </button>
          </form>

          <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
            {dealActivities.length === 0 ? (
              <p className="text-xs text-slate-400 py-3 text-center">No previous logs for this deal.</p>
            ) : (
              dealActivities.map((act) => (
                <div key={act.id} className="p-2.5 rounded-lg bg-card border border-border text-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-foreground">{act.title}</span>
                    <span className="text-[10px] text-slate-400">{formatRelativeTime(act.createdAt)}</span>
                  </div>
                  <p className="text-slate-600 dark:text-slate-300 mt-1">{act.description}</p>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Loss Reason Capture Sub-Modal */}
      {showLossModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-card p-6 rounded-lg border border-border shadow-2xl max-w-md w-full space-y-4 animate-in zoom-in-95">
            <h4 className="text-sm font-bold text-rose-600 dark:text-rose-400 flex items-center gap-2">
              <XCircle className="w-4 h-4" />
              <span>Mark Deal as Closed Lost</span>
            </h4>
            <p className="text-xs text-slate-500">
              Capturing loss reasons helps improve conversion rates and sales forecasting.
            </p>
            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                Reason for Lost Deal:
              </label>
              <select
                value={lossReasonInput}
                onChange={(e) => setLossReasonInput(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-lg border border-border bg-slate-50 dark:bg-slate-900 text-foreground outline-none"
              >
                <option value="Pricing / Budget Limitations">Pricing / Budget Limitations</option>
                <option value="Competitor Chosen">Competitor Chosen</option>
                <option value="Feature Missing / Incompatible">Feature Missing / Incompatible</option>
                <option value="Project Delayed / Cancelled">Project Delayed / Cancelled</option>
                <option value="No Response / Ghosted">No Response / Ghosted</option>
              </select>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => setShowLossModal(false)}
                className="px-3 py-1.5 text-xs text-slate-500 hover:bg-slate-100 rounded-lg"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmLost}
                className="px-4 py-1.5 text-xs font-semibold bg-rose-600 text-white rounded-lg hover:bg-rose-700"
              >
                Save as Lost
              </button>
            </div>
          </div>
        </div>
      )}
    </Modal>
  );
}
