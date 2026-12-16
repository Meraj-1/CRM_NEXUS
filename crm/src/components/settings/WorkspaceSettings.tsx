"use client";

import React, { useState } from "react";
import { useCRM } from "@/context/CRMContext";
import { Building2, Save, CheckCircle2 } from "lucide-react";

export function WorkspaceSettings() {
  const { currentOrg, updateOrganization } = useCRM();

  const [orgName, setOrgName] = useState(currentOrg.name);
  const [currency, setCurrency] = useState(currentOrg.currency);
  const [saved, setSaved] = useState(false);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const currencySymbol = { INR: "₹", USD: "$", EUR: "€", AED: "د.إ" }[currency] || currency;
    if (await updateOrganization({ name: orgName, currency, currencySymbol })) {
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    }
  };

  return (
    <div className="bg-card p-6 rounded-lg border border-border shadow-card space-y-6">
      <div className="flex items-center gap-3 pb-4 border-b border-border">
        <div className="w-10 h-10 rounded-lg bg-blue-500/10 text-primary flex items-center justify-center font-bold">
          <Building2 className="w-5 h-5" />
        </div>
        <div>
          <h3 className="text-sm font-bold text-foreground">Workspace Profile & Localization</h3>
          <p className="text-xs text-slate-500">Configure company details, branding, and currency.</p>
        </div>
      </div>

      <form onSubmit={handleSave} className="space-y-4 max-w-xl">
        <div>
          <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
            Company / Workspace Name
          </label>
          <input
            type="text"
            required
            value={orgName}
            onChange={(e) => setOrgName(e.target.value)}
            className="w-full px-3 py-2 text-xs rounded-lg border border-border bg-slate-50 dark:bg-slate-900 text-foreground outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
            Workspace Slug (Subdomain URL)
          </label>
          <div className="flex items-center">
            <span className="px-3 py-2 text-xs bg-slate-100 dark:bg-slate-800 text-slate-500 border border-r-0 border-border rounded-l-xl">
              https://
            </span>
            <input
              type="text"
              readOnly
              value={`${currentOrg.slug}.nexus-crm.app`}
              className="flex-1 px-3 py-2 text-xs border border-border bg-slate-100 dark:bg-slate-800/60 text-slate-500 rounded-r-xl outline-none"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
            Default Operating Currency
          </label>
          <select
            value={currency}
            onChange={(e) => setCurrency(e.target.value)}
            className="w-full px-3 py-2 text-xs rounded-lg border border-border bg-slate-50 dark:bg-slate-900 text-foreground outline-none"
          >
            <option value="INR">INR (₹) - Indian Rupee</option>
            <option value="USD">USD ($) - US Dollar</option>
            <option value="EUR">EUR (€) - Euro</option>
            <option value="AED">AED (د.إ) - UAE Dirham</option>
          </select>
        </div>

        <div className="pt-2">
          <button
            type="submit"
            className="px-4 py-2 bg-primary hover:bg-primary/90 text-white text-xs font-semibold rounded-lg shadow-sm flex items-center gap-1.5 transition-colors"
          >
            {saved ? <CheckCircle2 className="w-4 h-4" /> : <Save className="w-4 h-4" />}
            <span>{saved ? "Settings Saved!" : "Save Changes"}</span>
          </button>
        </div>
      </form>
    </div>
  );
}
