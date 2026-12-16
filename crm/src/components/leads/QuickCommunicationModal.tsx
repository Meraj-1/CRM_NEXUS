"use client";

import React, { useState } from "react";
import { Modal } from "@/components/ui/Modal";
import { useCRM } from "@/context/CRMContext";
import { Lead, Contact } from "@/types";
import { MessageSquare, Mail, Phone, Send, CheckCircle2, Sparkles } from "lucide-react";

interface QuickCommunicationModalProps {
  isOpen: boolean;
  onClose: () => void;
  entity: Lead | Contact | null;
  initialChannel?: "WHATSAPP" | "EMAIL" | "CALL";
}

export function QuickCommunicationModal({
  isOpen,
  onClose,
  entity,
  initialChannel = "WHATSAPP"
}: QuickCommunicationModalProps) {
  const { sendCommunication, currentOrg } = useCRM();
  const [channel, setChannel] = useState<"WHATSAPP" | "EMAIL" | "CALL">(initialChannel);

  // Form states
  const [whatsappTemplate, setWhatsappTemplate] = useState("welcome");
  const [whatsappMessage, setWhatsappMessage] = useState(
    `Namaste ${entity?.name || "Client"}, thank you for connecting with ${currentOrg.name}. We would love to share a brief presentation and discuss how we can assist you.`
  );

  const [emailSubject, setEmailSubject] = useState(
    `Exploring collaboration with ${currentOrg.name}`
  );
  const [emailBody, setEmailBody] = useState(
    `Hi ${entity?.name || "there"},\n\nHope this email finds you well.\n\nI am reaching out from ${currentOrg.name} regarding your recent inquiry. When would be a good time this week for a brief 15-minute introductory call?\n\nBest regards,\nSales Team`
  );

  const [callNotes, setCallNotes] = useState("");
  const [callDuration, setCallDuration] = useState("5");
  const [callOutcome, setCallOutcome] = useState("Connected - Positive");

  const [sentSuccess, setSentSuccess] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [sendError, setSendError] = useState("");

  if (!entity) return null;

  const handleTemplateChange = (template: string) => {
    setWhatsappTemplate(template);
    if (template === "welcome") {
      setWhatsappMessage(
        `Namaste ${entity.name}, thank you for connecting with ${currentOrg.name}. We would love to share a brief presentation and discuss how we can assist you.`
      );
    } else if (template === "followup") {
      setWhatsappMessage(
        `Hi ${entity.name}, just following up on our previous conversation. Did you get a chance to review the proposal? Let me know if you have any questions!`
      );
    } else if (template === "meeting") {
      setWhatsappMessage(
        `Hi ${entity.name}, this is a gentle reminder regarding our scheduled demo meeting tomorrow at 3:00 PM. Looking forward to speaking with you!`
      );
    }
  };

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    setSendError("");
    const body = channel === "WHATSAPP"
      ? whatsappMessage
      : channel === "EMAIL"
      ? emailBody
      : `${callDuration} minute call. Outcome: ${callOutcome}. Notes: ${callNotes || "No notes provided."}`;
    const recipient = channel === "EMAIL" ? entity.email || "" : entity.phone || entity.email || "";
    if (!recipient) return;

    if (channel === "WHATSAPP" && entity.phone) {
        const cleanPhone = entity.phone.replace(/[^0-9]/g, "");
        const url = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(whatsappMessage)}`;
        window.open(url, "_blank");
    }

    setIsSending(true);
    try {
      await sendCommunication({
        channel,
        recipient,
        subject: channel === "EMAIL" ? emailSubject : channel === "CALL" ? callOutcome : "",
        body,
        entityType: "companyName" in entity ? "CONTACT" : "LEAD",
        entityId: entity.id,
        entityName: entity.name,
      });
      setSentSuccess(true);
      setTimeout(() => { setSentSuccess(false); onClose(); }, 1200);
    } catch (error) {
      setSendError(error instanceof Error ? error.message : "The communication could not be saved.");
    } finally {
      setIsSending(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={`Quick Outreach to ${entity.name}`}
      description={`${('companyName' in entity ? entity.companyName : entity.company) || "Individual"} • ${entity.phone || "No phone"} • ${entity.email || "No email"}`}
      maxWidth="lg"
    >
      {/* Channel Switcher Tabs */}
      <div className="flex border-b border-border mb-5 gap-2">
        <button
          type="button"
          onClick={() => setChannel("WHATSAPP")}
          className={`flex items-center gap-2 pb-2.5 px-3 text-xs font-bold border-b-2 transition-colors ${
            channel === "WHATSAPP"
              ? "border-emerald-500 text-emerald-600 dark:text-emerald-400"
              : "border-transparent text-slate-500 hover:text-foreground"
          }`}
        >
          <MessageSquare className="w-4 h-4" />
          <span>WhatsApp Hub</span>
        </button>

        <button
          type="button"
          onClick={() => setChannel("EMAIL")}
          className={`flex items-center gap-2 pb-2.5 px-3 text-xs font-bold border-b-2 transition-colors ${
            channel === "EMAIL"
              ? "border-blue-500 text-blue-600 dark:text-blue-400"
              : "border-transparent text-slate-500 hover:text-foreground"
          }`}
        >
          <Mail className="w-4 h-4" />
          <span>Direct Email</span>
        </button>

        <button
          type="button"
          onClick={() => setChannel("CALL")}
          className={`flex items-center gap-2 pb-2.5 px-3 text-xs font-bold border-b-2 transition-colors ${
            channel === "CALL"
              ? "border-purple-500 text-purple-600 dark:text-purple-400"
              : "border-transparent text-slate-500 hover:text-foreground"
          }`}
        >
          <Phone className="w-4 h-4" />
          <span>Log Call</span>
        </button>
      </div>

      {sentSuccess ? (
        <div className="py-8 flex flex-col items-center justify-center text-center space-y-3 animate-in zoom-in-95 duration-200">
          <div className="w-12 h-12 rounded-full bg-emerald-500/10 text-emerald-500 flex items-center justify-center">
            <CheckCircle2 className="w-7 h-7" />
          </div>
          <h4 className="text-sm font-bold text-foreground">Communication recorded</h4>
          <p className="text-xs text-slate-500">The activity timeline and communication history are updated.</p>
        </div>
      ) : (
        <form onSubmit={handleSend} className="space-y-4">
          {/* WhatsApp Form */}
          {channel === "WHATSAPP" && (
            <>
              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                  Quick AI & Outreach Templates
                </label>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => handleTemplateChange("welcome")}
                    className={`p-2 rounded-lg text-left border text-xs transition-all ${
                      whatsappTemplate === "welcome"
                        ? "border-emerald-500 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 font-semibold"
                        : "border-border hover:bg-slate-50 dark:hover:bg-slate-900 text-slate-600 dark:text-slate-400"
                    }`}
                  >
                    👋 Welcome Intro
                  </button>
                  <button
                    type="button"
                    onClick={() => handleTemplateChange("followup")}
                    className={`p-2 rounded-lg text-left border text-xs transition-all ${
                      whatsappTemplate === "followup"
                        ? "border-emerald-500 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 font-semibold"
                        : "border-border hover:bg-slate-50 dark:hover:bg-slate-900 text-slate-600 dark:text-slate-400"
                    }`}
                  >
                    ⏳ Deal Follow-up
                  </button>
                  <button
                    type="button"
                    onClick={() => handleTemplateChange("meeting")}
                    className={`p-2 rounded-lg text-left border text-xs transition-all ${
                      whatsappTemplate === "meeting"
                        ? "border-emerald-500 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 font-semibold"
                        : "border-border hover:bg-slate-50 dark:hover:bg-slate-900 text-slate-600 dark:text-slate-400"
                    }`}
                  >
                    📅 Demo Reminder
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                  Message Content (Direct WhatsApp Web Sync)
                </label>
                <textarea
                  rows={4}
                  required
                  value={whatsappMessage}
                  onChange={(e) => setWhatsappMessage(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-lg border border-border bg-slate-50 dark:bg-slate-900 text-foreground focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 outline-none resize-none font-sans"
                />
              </div>

              <div className="p-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-800 dark:text-emerald-300 text-[11px] flex items-center gap-2">
                <Sparkles className="w-4 h-4 flex-shrink-0" />
                <span>Clicking Send will open WhatsApp Web with prefilled message & save to CRM audit history.</span>
              </div>
            </>
          )}

          {/* Email Form */}
          {channel === "EMAIL" && (
            <>
              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                  Recipient Email
                </label>
                <input
                  type="email"
                  required
                  readOnly
                  value={entity.email || "No email available"}
                  className="w-full px-3 py-2 text-xs rounded-lg border border-border bg-slate-100 dark:bg-slate-900 text-slate-500 outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                  Subject Line
                </label>
                <input
                  type="text"
                  required
                  value={emailSubject}
                  onChange={(e) => setEmailSubject(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-lg border border-border bg-slate-50 dark:bg-slate-900 text-foreground focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                  Email Message Body
                </label>
                <textarea
                  rows={5}
                  required
                  value={emailBody}
                  onChange={(e) => setEmailBody(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-lg border border-border bg-slate-50 dark:bg-slate-900 text-foreground focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none resize-none font-sans"
                />
              </div>
            </>
          )}

          {/* Call Logger Form */}
          {channel === "CALL" && (
            <>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                    Call Duration (Minutes)
                  </label>
                  <input
                    type="number"
                    min="1"
                    value={callDuration}
                    onChange={(e) => setCallDuration(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-lg border border-border bg-slate-50 dark:bg-slate-900 text-foreground outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                    Call Outcome / Sentiment
                  </label>
                  <select
                    value={callOutcome}
                    onChange={(e) => setCallOutcome(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-lg border border-border bg-slate-50 dark:bg-slate-900 text-foreground outline-none"
                  >
                    <option value="Connected - Positive">Connected - Positive 🔥</option>
                    <option value="Follow-up Requested">Follow-up Requested 📅</option>
                    <option value="Left Voicemail / Not Answered">Not Answered / Busy 📵</option>
                    <option value="Not Interested / Wrong Number">Not Interested ❌</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                  Call Discussion Notes & Key Points
                </label>
                <textarea
                  rows={4}
                  required
                  placeholder="Discussed client's timeline, budget constraints, decision maker involvement..."
                  value={callNotes}
                  onChange={(e) => setCallNotes(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-lg border border-border bg-slate-50 dark:bg-slate-900 text-foreground focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 outline-none resize-none font-sans"
                />
              </div>
            </>
          )}

          {sendError && <p role="alert" className="rounded-md border border-rose-500/30 bg-rose-500/10 px-3 py-2 text-xs text-rose-700 dark:text-rose-300">{sendError}</p>}

          {/* Action buttons */}
          <div className="flex items-center justify-end gap-3 pt-4 border-t border-border">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSending || (channel === "EMAIL" && !entity.email) || ((channel === "CALL" || channel === "WHATSAPP") && !entity.phone)}
              className={`px-5 py-2 text-xs font-semibold text-white rounded-lg shadow-md transition-all flex items-center gap-1.5 ${
                channel === "WHATSAPP"
                  ? "bg-emerald-600 hover:bg-emerald-700"
                  : channel === "EMAIL"
                  ? "bg-blue-600 hover:bg-blue-700"
                  : "bg-purple-600 hover:bg-purple-700"
              }`}
            >
              <Send className="w-3.5 h-3.5" />
              <span>
                {isSending ? "Saving..." : channel === "WHATSAPP" ? "Send WhatsApp" : channel === "EMAIL" ? "Send Email" : "Save Call Log"}
              </span>
            </button>
          </div>
        </form>
      )}
    </Modal>
  );
}
