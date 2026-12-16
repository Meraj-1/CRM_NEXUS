"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCRM } from "@/context/CRMContext";
import { 
  LayoutDashboard, 
  Users, 
  Kanban, 
  Contact2, 
  CheckSquare, 
  Zap, 
  BarChart3, 
  Settings, 
  Sparkles,
  Shield,
  Bot,
} from "lucide-react";
import { PlanBadge } from "@/components/ui/Badge";

const navItems = [
  { name: "Dashboard", href: "/", icon: LayoutDashboard },
  { name: "Leads", href: "/leads", icon: Users, badgeKey: "leads" },
  { name: "Deals & Pipeline", href: "/deals", icon: Kanban, badgeKey: "deals" },
  { name: "Contacts & Accounts", href: "/contacts", icon: Contact2, badgeKey: "contacts" },
  { name: "Tasks & Activity", href: "/activities", icon: CheckSquare, badgeKey: "tasks" },
  { name: "Automations", href: "/automation", icon: Zap, badgeKey: "automations" },
  { name: "Analytics & Reports", href: "/analytics", icon: BarChart3 },
  { name: "AI Assistant", href: "/ai", icon: Bot },
  { name: "Settings & Team", href: "/settings", icon: Settings },
];

export function Sidebar({ onCloseMobile }: { onCloseMobile?: () => void }) {
  const pathname = usePathname();
  const { currentOrg, currentUser, leads, deals, contacts, tasks, automations } = useCRM();

  const getBadgeCount = (key?: string) => {
    switch (key) {
      case "leads": return leads.length;
      case "deals": return deals.length;
      case "contacts": return contacts.length;
      case "tasks": return tasks.filter(t => t.status !== "COMPLETED").length;
      case "automations": return automations.filter(a => a.isActive).length;
      default: return null;
    }
  };

  return (
    <aside className="w-[258px] flex-shrink-0 flex flex-col h-screen bg-sidebar border-r border-sidebar-border select-none z-30">
      {/* Workspace / Org Switcher Header */}
      <div className="px-4 pt-5 pb-4 border-b border-sidebar-border relative">
        <div className="mb-5 flex items-center gap-2.5 px-1">
          <div className="w-8 h-8 rounded-md bg-primary flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
            N
          </div>
          <div>
            <p className="text-sm font-bold tracking-tight text-foreground">Nexus</p>
            <p className="text-[10px] text-slate-500 dark:text-slate-400">Customer workspace</p>
          </div>
        </div>
        <div className="w-full flex items-center justify-between p-2.5 rounded-md border border-border bg-card text-left">
          <div className="flex items-center gap-3 overflow-hidden">
            <div className="w-8 h-8 rounded-md bg-primary/10 text-primary flex items-center justify-center font-bold text-sm flex-shrink-0">
              {currentOrg.name.charAt(0)}
            </div>
            <div className="truncate">
              <h2 className="text-xs font-semibold text-foreground truncate">
                {currentOrg.name}
              </h2>
              <div className="flex items-center gap-1.5 mt-0.5">
                <PlanBadge plan={currentOrg.plan} />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation Links */}
      <nav aria-label="Main navigation" className="flex-1 overflow-y-auto px-3 py-5 space-y-1">
        <div className="px-3 pb-2 text-[10px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
          Workspace
        </div>
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          const badgeCount = getBadgeCount(item.badgeKey);

          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onCloseMobile}
              aria-current={isActive ? "page" : undefined}
              className={`relative flex items-center justify-between px-3 py-2.5 rounded-md text-xs transition-colors duration-150 ${
                isActive
                  ? "bg-sidebar-active text-primary font-semibold before:absolute before:left-0 before:top-2 before:bottom-2 before:w-0.5 before:rounded-full before:bg-primary"
                  : "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/60 hover:text-foreground"
              }`}
            >
              <div className="flex items-center gap-3">
                <item.icon className={`w-4 h-4 ${isActive ? "text-primary" : "text-slate-500 dark:text-slate-400"}`} />
                <span>{item.name}</span>
              </div>
              {badgeCount !== null && (
                <span
                  className={`text-[11px] px-1.5 py-0.5 rounded-full font-bold transition-colors ${
                    isActive
                      ? "bg-primary/10 text-primary"
                      : "bg-slate-200/70 dark:bg-slate-800 text-slate-600 dark:text-slate-400"
                  }`}
                >
                  {badgeCount}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      {/* SaaS Feature Upgrade Promo Card */}
      {currentOrg.plan !== "ENTERPRISE" && (
        <div className="p-3 mx-3 mb-3 rounded-md bg-primary/5 border border-primary/15">
          <div className="flex items-center gap-2 text-primary font-semibold text-xs">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Scale your Sales</span>
          </div>
          <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
            Unlock WhatsApp automation, unlimited pipelines & AI lead scoring.
          </p>
          <Link
            href="/settings"
            className="mt-2.5 inline-flex items-center justify-center w-full py-1.5 px-3 rounded-md text-xs font-semibold bg-primary hover:bg-primary/90 text-white transition-colors"
          >
            Upgrade Plan
          </Link>
        </div>
      )}

      {/* User Profile & Role Footer */}
      <div className="p-3 border-t border-sidebar-border">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5 min-w-0">
            {currentUser.avatar ? (
              <img
                src={currentUser.avatar}
                alt=""
                className="w-8 h-8 rounded-full ring-1 ring-border object-cover flex-shrink-0"
              />
            ) : (
              <div aria-hidden="true" className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xs font-semibold flex-shrink-0">
                {currentUser.name.split(" ").map(part => part[0]).slice(0, 2).join("").toUpperCase()}
              </div>
            )}
            <div className="truncate min-w-0">
              <p className="text-xs font-bold text-foreground truncate">{currentUser.name}</p>
              <div className="flex items-center gap-1 text-[10px] text-slate-500 dark:text-slate-400">
                <Shield className="w-2.5 h-2.5" />
                <span className="capitalize">{currentUser.role.replace('_', ' ').toLowerCase()}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
