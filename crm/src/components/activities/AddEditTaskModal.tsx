"use client";

import React, { useState } from "react";
import { Modal } from "@/components/ui/Modal";
import { useCRM } from "@/context/CRMContext";
import { Priority, TaskStatus } from "@/types";

interface AddEditTaskModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function AddEditTaskModal({ isOpen, onClose }: AddEditTaskModalProps) {
  const { addTask, users, leads, deals } = useCRM();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [dueDate, setDueDate] = useState(new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10));
  const [priority, setPriority] = useState<Priority>("HIGH");
  const [assignedToId, setAssignedToId] = useState(users[0]?.id || "");
  const [relatedType, setRelatedType] = useState<"LEAD" | "DEAL">("LEAD");
  const [relatedId, setRelatedId] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    let relatedName = "";
    if (relatedType === "LEAD") {
      const l = leads.find((lead) => lead.id === relatedId);
      relatedName = l?.name || "";
    } else {
      const d = deals.find((deal) => deal.id === relatedId);
      relatedName = d?.title || "";
    }

    addTask({
      title,
      description,
      dueDate: new Date(dueDate).toISOString(),
      priority,
      status: "TODO",
      assignedToId: assignedToId || users[0]?.id || "usr-1",
      relatedToType: relatedId ? relatedType : undefined,
      relatedToId: relatedId || undefined,
      relatedToName: relatedName || undefined,
    });

    setTitle("");
    setDescription("");
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Create New Action Task"
      description="Assign follow-up tasks, calls, or demos to sales reps."
      maxWidth="md"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
            Task Description / Title *
          </label>
          <input
            type="text"
            required
            placeholder="e.g. Call client to discuss commercial contract terms"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full px-3 py-2 text-xs rounded-lg border border-border bg-slate-50 dark:bg-slate-900 text-foreground outline-none"
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
              Due Date
            </label>
            <input
              type="date"
              required
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              className="w-full px-3 py-2 text-xs rounded-lg border border-border bg-slate-50 dark:bg-slate-900 text-foreground outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
              Priority
            </label>
            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value as Priority)}
              className="w-full px-3 py-2 text-xs rounded-lg border border-border bg-slate-50 dark:bg-slate-900 text-foreground outline-none"
            >
              <option value="LOW">Low</option>
              <option value="MEDIUM">Medium</option>
              <option value="HIGH">High</option>
              <option value="URGENT">Urgent ⚡</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
            Assign To Sales Rep
          </label>
          <select
            value={assignedToId}
            onChange={(e) => setAssignedToId(e.target.value)}
            className="w-full px-3 py-2 text-xs rounded-lg border border-border bg-slate-50 dark:bg-slate-900 text-foreground outline-none"
          >
            {users.map((u) => (
              <option key={u.id} value={u.id}>
                {u.name}
              </option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
              Link to Entity
            </label>
            <select
              value={relatedType}
              onChange={(e) => {
                setRelatedType(e.target.value as "LEAD" | "DEAL");
                setRelatedId("");
              }}
              className="w-full px-3 py-2 text-xs rounded-lg border border-border bg-slate-50 dark:bg-slate-900 text-foreground outline-none"
            >
              <option value="LEAD">Lead Record</option>
              <option value="DEAL">Deal Opportunity</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
              Select Record
            </label>
            <select
              value={relatedId}
              onChange={(e) => setRelatedId(e.target.value)}
              className="w-full px-3 py-2 text-xs rounded-lg border border-border bg-slate-50 dark:bg-slate-900 text-foreground outline-none"
            >
              <option value="">None / General</option>
              {relatedType === "LEAD"
                ? leads.map((l) => (
                    <option key={l.id} value={l.id}>
                      {l.name} ({l.company || "Individual"})
                    </option>
                  ))
                : deals.map((d) => (
                    <option key={d.id} value={d.id}>
                      {d.title}
                    </option>
                  ))}
            </select>
          </div>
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
            Create Task
          </button>
        </div>
      </form>
    </Modal>
  );
}
