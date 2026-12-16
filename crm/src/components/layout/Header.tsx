"use client";

import React, { useState } from "react";
import { useCRM } from "@/context/CRMContext";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { 
  Search, 
  Plus, 
  Menu, 
  LogOut, 
  Bell, 
  UserPlus, 
  TrendingUp
} from "lucide-react";
import { AddEditLeadModal } from "@/components/leads/AddEditLeadModal";
import { AddEditDealModal } from "@/components/deals/AddEditDealModal";

interface HeaderProps {
  onOpenMobileMenu: () => void;
}

export function Header({ onOpenMobileMenu }: HeaderProps) {
  const { logout, tasks } = useCRM();
  const [quickMenuOpen, setQuickMenuOpen] = useState(false);
  const [isLeadModalOpen, setIsLeadModalOpen] = useState(false);
  const [isDealModalOpen, setIsDealModalOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);

  const pendingTasks = tasks.filter(t => t.status !== "COMPLETED");

  return (
    <>
      <header className="h-[60px] border-b border-border bg-card px-4 sm:px-6 flex items-center justify-between sticky top-0 z-20">
        {/* Left: Mobile Toggle & Breadcrumb / Search */}
        <div className="flex items-center gap-3 flex-1 max-w-xl">
          <button
            onClick={onOpenMobileMenu}
            className="md:hidden p-2 rounded-lg border border-border hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300"
            aria-label="Toggle menu"
          >
            <Menu className="w-5 h-5" />
          </button>

          {/* Global search simulation */}
          <div className="relative w-full max-w-md hidden sm:block">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search this workspace"
              aria-label="Search this workspace"
              className="w-full pl-9 pr-4 py-2 rounded-md border border-transparent bg-slate-100 dark:bg-slate-800 text-xs text-foreground placeholder:text-slate-500 focus:bg-card focus:border-primary transition-all"
            />
          </div>
        </div>

        {/* Right: Actions, Notifications, Theme Toggle */}
        <div className="flex items-center gap-2.5">
          {/* Quick Add Action Button */}
          <div className="relative">
            <button
              onClick={() => setQuickMenuOpen(!quickMenuOpen)}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md bg-primary hover:bg-primary/90 text-white text-xs font-semibold transition-colors"
            >
              <Plus className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">New Action</span>
            </button>

            {/* Quick Action Dropdown */}
            {quickMenuOpen && (
              <>
                <div 
                  className="fixed inset-0 z-40" 
                  onClick={() => setQuickMenuOpen(false)} 
                />
                <div className="absolute right-0 mt-2 w-48 bg-card border border-border rounded-lg shadow-xl p-1.5 z-50 animate-in fade-in zoom-in-95 duration-150">
                  <button
                    onClick={() => {
                      setQuickMenuOpen(false);
                      setIsLeadModalOpen(true);
                    }}
                    className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium text-foreground hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                  >
                    <UserPlus className="w-4 h-4 text-blue-500" />
                    <span>Create Lead</span>
                  </button>
                  <button
                    onClick={() => {
                      setQuickMenuOpen(false);
                      setIsDealModalOpen(true);
                    }}
                    className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium text-foreground hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                  >
                    <TrendingUp className="w-4 h-4 text-purple-500" />
                    <span>Create Deal</span>
                  </button>
                </div>
              </>
            )}
          </div>

          <button
            onClick={logout}
            title="Sign out"
            aria-label="Sign out"
            className="p-2 rounded-lg border border-border bg-card hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 dark:text-slate-400 transition-colors"
          >
            <LogOut className="w-4 h-4" />
          </button>

          {/* Notification Bell */}
          <div className="relative">
            <button
              onClick={() => setNotificationsOpen(!notificationsOpen)}
              className="p-2 rounded-lg border border-border bg-card hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 transition-colors relative"
            >
              <Bell className="w-4 h-4" />
              {pendingTasks.length > 0 && (
                <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
              )}
            </button>

            {notificationsOpen && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setNotificationsOpen(false)} />
                <div className="absolute right-0 mt-2 w-80 bg-card border border-border rounded-lg shadow-xl p-3 z-50 animate-in fade-in zoom-in-95 duration-150">
                  <div className="flex items-center justify-between pb-2 border-b border-border">
                    <span className="text-xs font-bold text-foreground">Notifications & Tasks</span>
                    <span className="text-[10px] text-slate-400">{pendingTasks.length} pending</span>
                  </div>
                  <div className="mt-2 space-y-2 max-h-60 overflow-y-auto">
                    {pendingTasks.length === 0 ? (
                      <p className="text-xs text-slate-400 py-4 text-center">All caught up! No overdue tasks.</p>
                    ) : (
                      pendingTasks.slice(0, 4).map(t => (
                        <div key={t.id} className="p-2 rounded-lg bg-slate-50 dark:bg-slate-900/50 border border-border text-xs">
                          <p className="font-semibold text-foreground truncate">{t.title}</p>
                          <p className="text-[10px] text-slate-400 mt-0.5">Due: {new Date(t.dueDate).toLocaleDateString()}</p>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Dark / Light Mode Switcher */}
          <ThemeToggle />
        </div>
      </header>

      {/* Modals for Quick Add Actions */}
      <AddEditLeadModal
        isOpen={isLeadModalOpen}
        onClose={() => setIsLeadModalOpen(false)}
      />

      <AddEditDealModal
        isOpen={isDealModalOpen}
        onClose={() => setIsDealModalOpen(false)}
      />
    </>
  );
}
