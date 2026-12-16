"use client";

import React from "react";
import { ContactsDirectory } from "@/components/contacts/ContactsDirectory";

export default function ContactsPage() {
  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-xl font-bold tracking-tight text-foreground">Contacts & Corporate Accounts</h1>
        <p className="text-xs text-slate-500 mt-0.5">
          Directory of key business stakeholders, decision makers, and company profiles.
        </p>
      </div>

      <ContactsDirectory />
    </div>
  );
}
