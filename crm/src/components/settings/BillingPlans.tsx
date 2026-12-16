"use client";

import React, { useState } from "react";
import { useCRM } from "@/context/CRMContext";
import { PlanTier } from "@/types";
import { PlanBadge } from "@/components/ui/Badge";
import { Check, Sparkles, Zap, Shield, Crown } from "lucide-react";

interface PlanCardProps {
  tier: PlanTier;
  name: string;
  priceINR: string;
  priceUSD: string;
  description: string;
  features: string[];
  isCurrent: boolean;
  popular?: boolean;
  onSelect: (tier: PlanTier) => void;
}

function PlanCard({
  tier,
  name,
  priceINR,
  priceUSD,
  description,
  features,
  isCurrent,
  popular,
  onSelect,
}: PlanCardProps) {
  const { currentOrg } = useCRM();
  const price = currentOrg.currency === "INR" ? priceINR : priceUSD;

  return (
    <div
      className={`relative p-6 rounded-lg border transition-all flex flex-col justify-between ${
        isCurrent
          ? "border-primary ring-2 ring-primary/20 bg-primary/5 dark:bg-primary/10 shadow-lg"
          : popular
          ? "border-indigo-500/50 bg-card shadow-md"
          : "border-border bg-card shadow-card"
      }`}
    >
      {popular && (
        <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-[10px] font-extrabold px-3 py-0.5 rounded-full uppercase tracking-wider shadow-md">
          Most Popular
        </span>
      )}

      <div>
        <div className="flex items-center justify-between">
          <h4 className="text-base font-bold text-foreground">{name}</h4>
          {isCurrent && <PlanBadge plan={tier} />}
        </div>

        <p className="text-xs text-slate-500 mt-1 min-h-[32px]">{description}</p>

        <div className="mt-4 mb-5">
          <span className="text-2xl font-black text-foreground">{price}</span>
          {price !== "Free" && (
            <span className="text-xs text-slate-400 font-medium"> / month billed yearly</span>
          )}
        </div>

        <div className="space-y-2.5 pt-3 border-t border-border/80">
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
            What is included:
          </span>
          {features.map((f, idx) => (
            <div key={idx} className="flex items-start gap-2 text-xs text-slate-600 dark:text-slate-300">
              <Check className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0 mt-0.5" />
              <span>{f}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="pt-6">
        <button
          onClick={() => onSelect(tier)}
          disabled={isCurrent}
          className={`w-full py-2.5 px-4 rounded-lg text-xs font-bold transition-all shadow-sm ${
            isCurrent
              ? "bg-slate-200 dark:bg-slate-800 text-slate-400 cursor-default"
              : popular
              ? "bg-primary hover:bg-primary/90 text-white"
              : "bg-card border border-border hover:bg-slate-100 dark:hover:bg-slate-800 text-foreground"
          }`}
        >
          {isCurrent ? "Current Active Plan" : `Upgrade to ${name}`}
        </button>
      </div>
    </div>
  );
}

export function BillingPlans() {
  const { currentOrg, updateOrgPlan } = useCRM();
  const [upgradedModal, setUpgradedModal] = useState<string | null>(null);

  const handleSelectPlan = async (tier: PlanTier) => {
    if (!await updateOrgPlan(tier)) return;
    setUpgradedModal(tier);
    setTimeout(() => setUpgradedModal(null), 2500);
  };

  return (
    <div className="space-y-6">
      {/* Current plan banner */}
      <div className="bg-card p-6 rounded-lg border border-border shadow-card flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="text-base font-bold text-foreground">Active Subscription</h3>
            <PlanBadge plan={currentOrg.plan} />
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Your workspace is active with access up to {currentOrg.maxUsers} team seats and {currentOrg.maxLeads.toLocaleString()} leads.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="text-right text-xs">
            <span className="text-slate-400 block font-medium">Next Renewal Date</span>
            <span className="font-bold text-foreground">March 15, 2026</span>
          </div>
        </div>
      </div>

      {/* Pricing Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <PlanCard
          tier="STARTER"
          name="Starter Tier"
          priceINR="₹1,999"
          priceUSD="$29"
          description="Essential tools for small sales teams getting started."
          features={[
            "Up to 5 Sales Rep Seats",
            "2,000 Active Leads",
            "1 Sales Deal Pipeline",
            "Email Two-Way Sync",
            "Standard Reporting",
          ]}
          isCurrent={currentOrg.plan === "STARTER"}
          onSelect={handleSelectPlan}
        />

        <PlanCard
          tier="PRO"
          name="Professional"
          priceINR="₹4,999"
          priceUSD="$69"
          popular={true}
          description="High velocity sales automation for growing organizations."
          features={[
            "Up to 15 Sales Rep Seats",
            "10,000 Active Leads",
            "Unlimited Custom Pipelines",
            "WhatsApp Cloud API Hub",
            "Automated Workflow Triggers",
            "Custom Lead Fields (JSONB)",
            "Advanced Funnel Analytics",
          ]}
          isCurrent={currentOrg.plan === "PRO"}
          onSelect={handleSelectPlan}
        />

        <PlanCard
          tier="ENTERPRISE"
          name="Enterprise Suite"
          priceINR="₹14,999"
          priceUSD="$199"
          description="Dedicated security, custom domain, and enterprise SLA."
          features={[
            "Up to 100 User Seats",
            "100,000 Active Leads",
            "Custom Subdomain Branding",
            "Role-based Custom Security (RBAC)",
            "Audit Log Export & Webhooks",
            "24/7 Dedicated Account Manager",
            "Custom Contract & Invoicing",
          ]}
          isCurrent={currentOrg.plan === "ENTERPRISE"}
          onSelect={handleSelectPlan}
        />
      </div>

      {upgradedModal && (
        <div className="fixed bottom-6 right-6 z-50 bg-card p-4 rounded-lg border border-emerald-500/30 shadow-2xl flex items-center gap-3 animate-in slide-in-from-bottom-5">
          <div className="w-8 h-8 rounded-full bg-emerald-500/10 text-emerald-500 flex items-center justify-center font-bold">
            ✓
          </div>
          <div>
            <h5 className="text-xs font-bold text-foreground">Plan Upgraded!</h5>
            <p className="text-[11px] text-slate-500">
              Your workspace is now on the <strong>{upgradedModal}</strong> plan.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
