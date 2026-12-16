"use client";

import React, { useState, useMemo } from "react";
import { useCRM } from "@/context/CRMContext";
import { Lead, LeadStatus, LeadSource, Priority } from "@/types";
import { StatusBadge, PriorityBadge } from "@/components/ui/Badge";
import { formatCurrency, formatDate, getSourceLabel, exportToCSV } from "@/lib/utils";
import { 
  Search, 
  Filter, 
  Download, 
  Plus, 
  MoreHorizontal, 
  MessageSquare, 
  Mail, 
  Phone, 
  Eye, 
  Edit2, 
  Trash2, 
  UserCheck,
  Building,
  ArrowUpDown
} from "lucide-react";
import { AddEditLeadModal } from "./AddEditLeadModal";
import { LeadDetailModal } from "./LeadDetailModal";
import { QuickCommunicationModal } from "./QuickCommunicationModal";

export function LeadsTable() {
  const { leads, users, currentOrg, deleteLead } = useCRM();

  // Search & Filters
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("ALL");
  const [sourceFilter, setSourceFilter] = useState<string>("ALL");
  const [priorityFilter, setPriorityFilter] = useState<string>("ALL");
  const [sortBy, setSortBy] = useState<"createdAt" | "estimatedValue" | "name">("createdAt");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc");

  // Modals state
  const [isAddEditOpen, setIsAddEditOpen] = useState(false);
  const [editingLead, setEditingLead] = useState<Lead | null>(null);
  const [selectedLeadForDetail, setSelectedLeadForDetail] = useState<Lead | null>(null);
  const [commModalEntity, setCommModalEntity] = useState<Lead | null>(null);
  const [commChannel, setCommChannel] = useState<"WHATSAPP" | "EMAIL" | "CALL">("WHATSAPP");

  // Filtered and Sorted Leads
  const filteredLeads = useMemo(() => {
    return leads
      .filter((lead) => {
        const matchesSearch =
          lead.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          lead.company?.toLowerCase().includes(searchQuery.toLowerCase()) ||
          lead.email?.toLowerCase().includes(searchQuery.toLowerCase()) ||
          lead.phone?.includes(searchQuery);

        const matchesStatus = statusFilter === "ALL" || lead.status === statusFilter;
        const matchesSource = sourceFilter === "ALL" || lead.source === sourceFilter;
        const matchesPriority = priorityFilter === "ALL" || lead.priority === priorityFilter;

        return matchesSearch && matchesStatus && matchesSource && matchesPriority;
      })
      .sort((a, b) => {
        if (sortBy === "estimatedValue") {
          return sortOrder === "asc"
            ? a.estimatedValue - b.estimatedValue
            : b.estimatedValue - a.estimatedValue;
        }
        if (sortBy === "name") {
          return sortOrder === "asc"
            ? a.name.localeCompare(b.name)
            : b.name.localeCompare(a.name);
        }
        return sortOrder === "asc"
          ? new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
          : new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      });
  }, [leads, searchQuery, statusFilter, sourceFilter, priorityFilter, sortBy, sortOrder]);

  const handleExport = () => {
    const exportData = filteredLeads.map((l) => ({
      ID: l.id,
      Name: l.name,
      Company: l.company || "",
      Email: l.email || "",
      Phone: l.phone || "",
      Status: l.status,
      Source: l.source,
      Priority: l.priority,
      Value: l.estimatedValue,
      Created: l.createdAt,
    }));
    exportToCSV(exportData, `leads-${currentOrg.slug}`);
  };

  const handleQuickComm = (e: React.MouseEvent, lead: Lead, channel: "WHATSAPP" | "EMAIL" | "CALL") => {
    e.stopPropagation();
    setCommModalEntity(lead);
    setCommChannel(channel);
  };

  const handleEdit = (e: React.MouseEvent, lead: Lead) => {
    e.stopPropagation();
    setEditingLead(lead);
    setIsAddEditOpen(true);
  };

  const handleDelete = (e: React.MouseEvent, lead: Lead) => {
    e.stopPropagation();
    if (confirm(`Delete lead "${lead.name}"?`)) {
      deleteLead(lead.id);
    }
  };

  return (
    <div className="space-y-4">
      {/* Top Filter & Action Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 bg-card p-4 rounded-lg border border-border shadow-card">
        {/* Search */}
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search by name, company, email, phone..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 text-xs rounded-lg border border-border bg-slate-50 dark:bg-slate-900 text-foreground outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
          />
        </div>

        {/* Filter Dropdowns */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Status Filter */}
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-2.5 py-1.5 text-xs rounded-lg border border-border bg-slate-50 dark:bg-slate-900 text-foreground outline-none cursor-pointer"
          >
            <option value="ALL">All Statuses</option>
            <option value="NEW">New</option>
            <option value="CONTACTED">Contacted</option>
            <option value="QUALIFIED">Qualified</option>
            <option value="PROPOSAL_SENT">Proposal Sent</option>
            <option value="WON">Won</option>
            <option value="LOST">Lost</option>
          </select>

          {/* Source Filter */}
          <select
            value={sourceFilter}
            onChange={(e) => setSourceFilter(e.target.value)}
            className="px-2.5 py-1.5 text-xs rounded-lg border border-border bg-slate-50 dark:bg-slate-900 text-foreground outline-none cursor-pointer"
          >
            <option value="ALL">All Sources</option>
            <option value="WEBSITE">Website</option>
            <option value="META_ADS">Meta Ads</option>
            <option value="GOOGLE_ADS">Google Ads</option>
            <option value="LINKEDIN">LinkedIn</option>
            <option value="REFERRAL">Referral</option>
            <option value="WHATSAPP">WhatsApp</option>
          </select>

          {/* Priority Filter */}
          <select
            value={priorityFilter}
            onChange={(e) => setPriorityFilter(e.target.value)}
            className="px-2.5 py-1.5 text-xs rounded-lg border border-border bg-slate-50 dark:bg-slate-900 text-foreground outline-none cursor-pointer"
          >
            <option value="ALL">All Priorities</option>
            <option value="URGENT">Urgent</option>
            <option value="HIGH">High</option>
            <option value="MEDIUM">Medium</option>
            <option value="LOW">Low</option>
          </select>

          {/* Export Button */}
          <button
            onClick={handleExport}
            className="p-2 rounded-lg border border-border hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 text-xs font-semibold flex items-center gap-1.5 transition-colors"
            title="Export to CSV"
          >
            <Download className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Export</span>
          </button>

          {/* New Lead Button */}
          <button
            onClick={() => {
              setEditingLead(null);
              setIsAddEditOpen(true);
            }}
            className="px-3.5 py-1.5 rounded-lg bg-primary hover:bg-primary/90 text-white text-xs font-semibold shadow-sm flex items-center gap-1.5 transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span>Add Lead</span>
          </button>
        </div>
      </div>

      {/* Leads Table Container */}
      <div className="bg-card rounded-lg border border-border shadow-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-border bg-slate-50/50 dark:bg-slate-900/50 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                <th className="py-3 px-4">Lead Name / Contact</th>
                <th className="py-3 px-4">Company</th>
                <th className="py-3 px-4">Status</th>
                <th 
                  className="py-3 px-4 cursor-pointer hover:text-foreground flex items-center gap-1"
                  onClick={() => {
                    if (sortBy === "estimatedValue") {
                      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
                    } else {
                      setSortBy("estimatedValue");
                      setSortOrder("desc");
                    }
                  }}
                >
                  <span>Value ({currentOrg.currencySymbol})</span>
                  <ArrowUpDown className="w-3 h-3" />
                </th>
                <th className="py-3 px-4">Source</th>
                <th className="py-3 px-4">Priority</th>
                <th className="py-3 px-4">Assigned Rep</th>
                <th className="py-3 px-4 text-right">Quick Outreach</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border text-xs">
              {filteredLeads.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-12 text-center text-slate-400">
                    No leads found matching your search & filters.
                  </td>
                </tr>
              ) : (
                filteredLeads.map((lead) => {
                  const assignedUser = users.find((u) => u.id === lead.assignedToId);
                  return (
                    <tr
                      key={lead.id}
                      onClick={() => setSelectedLeadForDetail(lead)}
                      className="hover:bg-slate-50/80 dark:hover:bg-slate-800/40 cursor-pointer transition-colors group"
                    >
                      {/* Name & Phone */}
                      <td className="py-3 px-4">
                        <div className="font-semibold text-foreground group-hover:text-primary transition-colors">
                          {lead.name}
                        </div>
                        <div className="text-[11px] text-slate-400 mt-0.5 flex items-center gap-2">
                          <span>{lead.email || "No email"}</span>
                          {lead.phone && <span>• {lead.phone}</span>}
                        </div>
                      </td>

                      {/* Company */}
                      <td className="py-3 px-4 text-slate-600 dark:text-slate-300">
                        {lead.company || "—"}
                      </td>

                      {/* Status */}
                      <td className="py-3 px-4">
                        <StatusBadge status={lead.status} />
                      </td>

                      {/* Value */}
                      <td className="py-3 px-4 font-bold text-foreground">
                        {formatCurrency(lead.estimatedValue, currentOrg.currency)}
                      </td>

                      {/* Source */}
                      <td className="py-3 px-4 text-slate-500">
                        {getSourceLabel(lead.source)}
                      </td>

                      {/* Priority */}
                      <td className="py-3 px-4">
                        <PriorityBadge priority={lead.priority} />
                      </td>

                      {/* Assigned Rep */}
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-2">
                          {assignedUser?.avatar && (
                            <img
                              src={assignedUser.avatar}
                              alt=""
                              className="w-5 h-5 rounded-full object-cover"
                            />
                          )}
                          <span className="text-slate-600 dark:text-slate-300 truncate max-w-[100px]">
                            {assignedUser?.name?.split(" ")[0] || "Unassigned"}
                          </span>
                        </div>
                      </td>

                      {/* Actions */}
                      <td className="py-3 px-4 text-right">
                        <div className="flex items-center justify-end gap-1">
                          {/* WhatsApp button */}
                          <button
                            onClick={(e) => handleQuickComm(e, lead, "WHATSAPP")}
                            title="Send WhatsApp Message"
                            className="p-1.5 rounded-lg text-emerald-600 hover:bg-emerald-500/10 dark:text-emerald-400 transition-colors"
                          >
                            <MessageSquare className="w-3.5 h-3.5" />
                          </button>

                          {/* Email button */}
                          <button
                            onClick={(e) => handleQuickComm(e, lead, "EMAIL")}
                            title="Send Email"
                            className="p-1.5 rounded-lg text-blue-600 hover:bg-blue-500/10 dark:text-blue-400 transition-colors"
                          >
                            <Mail className="w-3.5 h-3.5" />
                          </button>

                          {/* Call button */}
                          <button
                            onClick={(e) => handleQuickComm(e, lead, "CALL")}
                            title="Log Phone Call"
                            className="p-1.5 rounded-lg text-purple-600 hover:bg-purple-500/10 dark:text-purple-400 transition-colors"
                          >
                            <Phone className="w-3.5 h-3.5" />
                          </button>

                          {/* Edit button */}
                          <button
                            onClick={(e) => handleEdit(e, lead)}
                            title="Edit Lead"
                            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                          </button>

                          {/* Delete button */}
                          <button
                            onClick={(e) => handleDelete(e, lead)}
                            title="Delete Lead"
                            className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-500/10 transition-colors"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modals */}
      <AddEditLeadModal
        isOpen={isAddEditOpen}
        onClose={() => setIsAddEditOpen(false)}
        lead={editingLead}
      />

      <LeadDetailModal
        isOpen={!!selectedLeadForDetail}
        onClose={() => setSelectedLeadForDetail(null)}
        lead={selectedLeadForDetail}
        onEdit={(lead) => {
          setSelectedLeadForDetail(null);
          setEditingLead(lead);
          setIsAddEditOpen(true);
        }}
      />

      <QuickCommunicationModal
        isOpen={!!commModalEntity}
        onClose={() => setCommModalEntity(null)}
        entity={commModalEntity}
        initialChannel={commChannel}
      />
    </div>
  );
}
