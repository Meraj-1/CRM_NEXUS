"use client";

import React, { useState, useEffect } from "react";
import { useCRM } from "@/context/CRMContext";
import { Modal } from "@/components/ui/Modal";
import { Contact, LeadSource } from "@/types";

interface AddEditContactModalProps {
  isOpen: boolean;
  onClose: () => void;
  contact?: Contact | null;
}

export function AddEditContactModal({ isOpen, onClose, contact }: AddEditContactModalProps) {
  const { addContact, updateContact, companies } = useCRM();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    companyName: "",
    designation: "",
    leadSource: "LINKEDIN" as LeadSource,
    location: "Mumbai, India",
  });

  useEffect(() => {
    if (contact) {
      setFormData({
        name: contact.name,
        email: contact.email,
        phone: contact.phone,
        companyName: contact.companyName,
        designation: contact.designation,
        leadSource: contact.leadSource || "LINKEDIN",
        location: contact.location || "India",
      });
    } else {
      setFormData({
        name: "",
        email: "",
        phone: "",
        companyName: "",
        designation: "Manager",
        leadSource: "LINKEDIN",
        location: "Mumbai, India",
      });
    }
  }, [contact, isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim()) return;

    if (contact) {
      updateContact(contact.id, {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        companyName: formData.companyName,
        designation: formData.designation,
        leadSource: formData.leadSource,
        location: formData.location,
      });
    } else {
      addContact({
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        companyName: formData.companyName || "Direct Account",
        designation: formData.designation,
        leadSource: formData.leadSource,
        location: formData.location,
      });
    }

    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={contact ? "Edit Contact" : "Add New Contact"}
      description="Store key customer relationships and business designations."
      maxWidth="lg"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
            Full Name *
          </label>
          <input
            type="text"
            required
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder="e.g. Ananya Rao"
            className="w-full px-3 py-2 text-xs rounded-lg border border-border bg-slate-50 dark:bg-slate-900 text-foreground outline-none"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
              Email Address *
            </label>
            <input
              type="email"
              required
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              placeholder="ananya@company.com"
              className="w-full px-3 py-2 text-xs rounded-lg border border-border bg-slate-50 dark:bg-slate-900 text-foreground outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
              Phone / Mobile
            </label>
            <input
              type="text"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              placeholder="+91 98200 12345"
              className="w-full px-3 py-2 text-xs rounded-lg border border-border bg-slate-50 dark:bg-slate-900 text-foreground outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
              Company Name
            </label>
            <input
              type="text"
              value={formData.companyName}
              onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
              placeholder="e.g. Tata Consultancy Services"
              className="w-full px-3 py-2 text-xs rounded-lg border border-border bg-slate-50 dark:bg-slate-900 text-foreground outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
              Designation
            </label>
            <input
              type="text"
              value={formData.designation}
              onChange={(e) => setFormData({ ...formData, designation: e.target.value })}
              placeholder="e.g. Chief Procurement Officer"
              className="w-full px-3 py-2 text-xs rounded-lg border border-border bg-slate-50 dark:bg-slate-900 text-foreground outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
              Location / City
            </label>
            <input
              type="text"
              value={formData.location}
              onChange={(e) => setFormData({ ...formData, location: e.target.value })}
              placeholder="e.g. Bengaluru, India"
              className="w-full px-3 py-2 text-xs rounded-lg border border-border bg-slate-50 dark:bg-slate-900 text-foreground outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
              Channel Source
            </label>
            <select
              value={formData.leadSource}
              onChange={(e) => setFormData({ ...formData, leadSource: e.target.value as LeadSource })}
              className="w-full px-3 py-2 text-xs rounded-lg border border-border bg-slate-50 dark:bg-slate-900 text-foreground outline-none"
            >
              <option value="LINKEDIN">LinkedIn</option>
              <option value="WEBSITE">Website Form</option>
              <option value="REFERRAL">Referral</option>
              <option value="COLD_OUTREACH">Cold Outreach</option>
              <option value="GOOGLE_ADS">Google Ads</option>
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
            {contact ? "Save Changes" : "Save Contact"}
          </button>
        </div>
      </form>
    </Modal>
  );
}
