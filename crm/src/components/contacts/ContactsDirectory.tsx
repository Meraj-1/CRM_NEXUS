"use client";

import React, { useState } from "react";
import { useCRM } from "@/context/CRMContext";
import { Contact, Company } from "@/types";
import { formatCurrency, formatDate } from "@/lib/utils";
import { 
  Search, 
  Plus, 
  Building2, 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  ExternalLink, 
  MessageSquare,
  Globe, 
  Briefcase,
  Users,
  Edit2,
  Trash2
} from "lucide-react";
import { AddEditContactModal } from "./AddEditContactModal";
import { QuickCommunicationModal } from "@/components/leads/QuickCommunicationModal";

export function ContactsDirectory() {
  const { contacts, companies, currentOrg, deleteContact } = useCRM();
  const [activeTab, setActiveTab] = useState<"contacts" | "companies">("contacts");
  const [searchQuery, setSearchQuery] = useState("");

  const [isAddContactOpen, setIsAddContactOpen] = useState(false);
  const [editingContact, setEditingContact] = useState<Contact | null>(null);

  const [commEntity, setCommEntity] = useState<Contact | null>(null);
  const [commChannel, setCommChannel] = useState<"WHATSAPP" | "EMAIL" | "CALL">("WHATSAPP");

  const filteredContacts = contacts.filter((c) =>
    c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.companyName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.email?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.designation?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredCompanies = companies.filter((comp) =>
    comp.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    comp.industry?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    comp.address?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-4">
      {/* Top Header & Tab Controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 bg-card p-4 rounded-lg border border-border shadow-card">
        {/* Tab switchers */}
        <div className="flex items-center gap-2 p-1 bg-slate-100 dark:bg-slate-900 rounded-lg border border-border">
          <button
            onClick={() => setActiveTab("contacts")}
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
              activeTab === "contacts"
                ? "bg-card text-foreground shadow-sm"
                : "text-slate-500 hover:text-foreground"
            }`}
          >
            <User className="w-3.5 h-3.5" />
            <span>Contacts ({contacts.length})</span>
          </button>
          <button
            onClick={() => setActiveTab("companies")}
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
              activeTab === "companies"
                ? "bg-card text-foreground shadow-sm"
                : "text-slate-500 hover:text-foreground"
            }`}
          >
            <Building2 className="w-3.5 h-3.5" />
            <span>Companies ({companies.length})</span>
          </button>
        </div>

        {/* Search & Actions */}
        <div className="flex items-center gap-2.5">
          <div className="relative">
            <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder={activeTab === "contacts" ? "Search contacts..." : "Search companies..."}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-8 pr-3 py-1.5 text-xs rounded-lg border border-border bg-slate-50 dark:bg-slate-900 text-foreground outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary w-44 sm:w-56"
            />
          </div>

          <button
            onClick={() => {
              setEditingContact(null);
              setIsAddContactOpen(true);
            }}
            className="px-3.5 py-1.5 rounded-lg bg-primary hover:bg-primary/90 text-white text-xs font-semibold shadow-sm flex items-center gap-1.5 transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span>Add Contact</span>
          </button>
        </div>
      </div>

      {/* Grid View of Contacts */}
      {activeTab === "contacts" && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredContacts.length === 0 ? (
            <div className="col-span-full py-12 text-center text-slate-400 bg-card rounded-lg border border-border">
              No contacts found matching your search.
            </div>
          ) : (
            filteredContacts.map((contact) => (
              <div
                key={contact.id}
                className="bg-card p-5 rounded-lg border border-border shadow-card hover:shadow-card-hover transition-all space-y-4 group"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-tr from-blue-600/20 to-indigo-600/20 border border-blue-500/30 flex items-center justify-center font-bold text-primary text-sm">
                      {contact.name.charAt(0)}
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-foreground group-hover:text-primary transition-colors">
                        {contact.name}
                      </h4>
                      <span className="text-[11px] text-slate-500 block truncate">
                        {contact.designation}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => {
                        setEditingContact(contact);
                        setIsAddContactOpen(true);
                      }}
                      className="p-1.5 rounded-lg text-slate-400 hover:text-foreground hover:bg-slate-100 dark:hover:bg-slate-800"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => {
                        if (confirm(`Delete contact ${contact.name}?`)) deleteContact(contact.id);
                      }}
                      className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-500/10"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Company & Details */}
                <div className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300">
                  <div className="flex items-center gap-2">
                    <Building2 className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
                    <span className="font-semibold text-foreground truncate">{contact.companyName}</span>
                  </div>
                  {contact.email && (
                    <div className="flex items-center gap-2">
                      <Mail className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
                      <span className="truncate">{contact.email}</span>
                    </div>
                  )}
                  {contact.phone && (
                    <div className="flex items-center gap-2">
                      <Phone className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
                      <span>{contact.phone}</span>
                    </div>
                  )}
                  {contact.location && (
                    <div className="flex items-center gap-2 text-slate-400 text-[11px]">
                      <MapPin className="w-3.5 h-3.5 flex-shrink-0" />
                      <span>{contact.location}</span>
                    </div>
                  )}
                </div>

                {/* Quick Outreach Footer */}
                <div className="flex items-center gap-2 pt-3 border-t border-border">
                  <button
                    onClick={() => {
                      setCommEntity(contact);
                      setCommChannel("WHATSAPP");
                    }}
                    className="flex-1 py-1.5 px-2 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>WhatsApp</span>
                  </button>

                  <button
                    onClick={() => {
                      setCommEntity(contact);
                      setCommChannel("EMAIL");
                    }}
                    className="flex-1 py-1.5 px-2 rounded-lg bg-blue-500/10 hover:bg-blue-500/20 text-blue-600 dark:text-blue-400 text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    <span>Email</span>
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* Grid View of Corporate Accounts */}
      {activeTab === "companies" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredCompanies.length === 0 ? (
            <div className="col-span-full py-12 text-center text-slate-400 bg-card rounded-lg border border-border">
              No company accounts found.
            </div>
          ) : (
            filteredCompanies.map((comp) => (
              <div
                key={comp.id}
                className="bg-card p-5 rounded-lg border border-border shadow-card hover:shadow-card-hover transition-all space-y-3"
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-600">
                      <Building2 className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-foreground">{comp.name}</h4>
                      <span className="text-xs text-slate-500">{comp.industry}</span>
                    </div>
                  </div>
                  <span className="text-[10px] font-bold text-slate-500 bg-slate-100 dark:bg-slate-800 px-2.5 py-1 rounded-full border border-border">
                    {comp.size} Employees
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs pt-2">
                  <div className="p-2 rounded-lg bg-slate-50 dark:bg-slate-900/60 border border-border">
                    <span className="text-[10px] text-slate-400 block font-semibold">Location</span>
                    <span className="font-medium text-foreground truncate block">{comp.address || "India"}</span>
                  </div>
                  <div className="p-2 rounded-lg bg-slate-50 dark:bg-slate-900/60 border border-border">
                    <span className="text-[10px] text-slate-400 block font-semibold">Website</span>
                    <a
                      href={comp.website}
                      target="_blank"
                      rel="noreferrer"
                      className="font-medium text-primary hover:underline truncate block flex items-center gap-1"
                    >
                      <span>Visit Site</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* Modals */}
      <AddEditContactModal
        isOpen={isAddContactOpen}
        onClose={() => setIsAddContactOpen(false)}
        contact={editingContact}
      />

      <QuickCommunicationModal
        isOpen={!!commEntity}
        onClose={() => setCommEntity(null)}
        entity={commEntity}
        initialChannel={commChannel}
      />
    </div>
  );
}
