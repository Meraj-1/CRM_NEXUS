"use client";

import React, { useState } from "react";
import { useCRM } from "@/context/CRMContext";
import { UserRole } from "@/types";
import { Users, UserPlus, Shield, Mail } from "lucide-react";
import { Modal } from "@/components/ui/Modal";

export function TeamManagement() {
  const { users, currentOrg, inviteUser } = useCRM();
  const [inviteModalOpen, setInviteModalOpen] = useState(false);
  const [inviteEmail, setInviteEmail] = useState("");
  const [inviteName, setInviteName] = useState("");
  const [inviteRole, setInviteRole] = useState<UserRole>("SALES_REP");
  const [invitedSuccess, setInvitedSuccess] = useState(false);
  const [invitePassword, setInvitePassword] = useState("");
  const [inviteError, setInviteError] = useState("");

  const closeInviteModal = () => {
    setInviteModalOpen(false);
    setInvitedSuccess(false);
    setInvitePassword("");
    setInviteError("");
    setInviteEmail("");
    setInviteName("");
  };

  const handleInvite = async (e: React.FormEvent) => {
    e.preventDefault();
    const temporaryPassword = crypto.randomUUID();
    setInviteError("");
    try {
      await inviteUser({ name: inviteName, email: inviteEmail, password: temporaryPassword, role: inviteRole });
      setInvitePassword(temporaryPassword);
      setInvitedSuccess(true);
    } catch (error) {
      setInviteError(error instanceof Error ? error.message : "Could not create the team member account.");
    }
  };

  return (
    <div className="bg-card p-6 rounded-lg border border-border shadow-card space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-border">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-purple-500/10 text-purple-600 flex items-center justify-center font-bold">
            <Users className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-foreground">Team Members & Access Control</h3>
            <p className="text-xs text-slate-500">
              {users.length} of {currentOrg.maxUsers} seats used on {currentOrg.plan} plan.
            </p>
          </div>
        </div>

        <button
          onClick={() => { setInviteError(""); setInviteModalOpen(true); }}
          className="px-3.5 py-1.5 rounded-lg bg-primary hover:bg-primary/90 text-white text-xs font-semibold shadow-sm flex items-center gap-1.5 transition-colors self-start sm:self-auto"
        >
          <UserPlus className="w-4 h-4" />
          <span>Invite Member</span>
        </button>
      </div>

      {/* Team Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs border-collapse">
          <thead>
            <tr className="border-b border-border text-[11px] font-bold text-slate-400 uppercase tracking-wider">
              <th className="py-2.5 px-3">User</th>
              <th className="py-2.5 px-3">Email</th>
              <th className="py-2.5 px-3">Role & Permissions</th>
              <th className="py-2.5 px-3">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {users.map((user) => (
              <tr key={user.id} className="hover:bg-slate-50 dark:hover:bg-slate-900/40">
                <td className="py-3 px-3">
                  <div className="flex items-center gap-2.5">
                    <img
                      src={user.avatar}
                      alt={user.name}
                      className="w-7 h-7 rounded-full object-cover ring-1 ring-border"
                    />
                    <span className="font-bold text-foreground">{user.name}</span>
                  </div>
                </td>
                <td className="py-3 px-3 text-slate-500">{user.email}</td>
                <td className="py-3 px-3">
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-slate-100 dark:bg-slate-800 text-foreground border border-border">
                    <Shield className="w-3 h-3 text-primary" />
                    {user.role.replace("_", " ")}
                  </span>
                </td>
                <td className="py-3 px-3">
                  <span className="inline-flex items-center gap-1 text-[11px] text-emerald-600 font-semibold">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                    Active
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Invite Modal */}
      <Modal
        isOpen={inviteModalOpen}
        onClose={closeInviteModal}
        title="Invite New Team Member"
        description="Creates an account and a temporary password to share securely with the new member."
        maxWidth="md"
      >
        {invitedSuccess ? (
          <div className="space-y-4 py-5 text-sm">
            <p className="font-semibold text-emerald-700 dark:text-emerald-300">Team account created for {inviteEmail}.</p>
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">
              Temporary password
              <input readOnly value={invitePassword} className="mt-1.5 w-full rounded-md border border-border bg-slate-50 px-3 py-2 font-mono text-sm text-foreground dark:bg-slate-900" />
            </label>
            <p className="text-xs text-slate-500">Share this password through a secure channel. It will not be shown again after closing.</p>
            <button type="button" onClick={closeInviteModal} className="rounded-md bg-primary px-4 py-2 text-xs font-semibold text-white">Done</button>
          </div>
        ) : (
          <form onSubmit={handleInvite} className="space-y-4">
            {inviteError && <p role="alert" className="text-xs text-rose-600">{inviteError}</p>}
            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                Full Name
              </label>
              <input
                type="text"
                required
                value={inviteName}
                onChange={(e) => setInviteName(e.target.value)}
                placeholder="e.g. Sameer Khan"
                className="w-full px-3 py-2 text-xs rounded-lg border border-border bg-slate-50 dark:bg-slate-900 text-foreground outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                Corporate Email
              </label>
              <input
                type="email"
                required
                value={inviteEmail}
                onChange={(e) => setInviteEmail(e.target.value)}
                placeholder="sameer@company.com"
                className="w-full px-3 py-2 text-xs rounded-lg border border-border bg-slate-50 dark:bg-slate-900 text-foreground outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                Assign Role
              </label>
              <select
                value={inviteRole}
                onChange={(e) => setInviteRole(e.target.value as UserRole)}
                className="w-full px-3 py-2 text-xs rounded-lg border border-border bg-slate-50 dark:bg-slate-900 text-foreground outline-none"
              >
                <option value="SALES_REP">Sales Representative (Access only assigned records)</option>
                <option value="MANAGER">Sales Manager (View all deals & pipeline)</option>
                <option value="ADMIN">Workspace Admin (Full settings & user management)</option>
              </select>
            </div>

            <div className="flex justify-end gap-3 pt-3 border-t border-border">
              <button
                type="button"
                onClick={closeInviteModal}
                className="px-4 py-2 text-xs text-slate-500 hover:bg-slate-100 rounded-lg"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 text-xs font-semibold bg-primary text-white rounded-lg shadow-md"
              >
                Send Invite
              </button>
            </div>
          </form>
        )}
      </Modal>
    </div>
  );
}
