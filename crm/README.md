# 🚀 Nexus CRM - Enterprise Multi-Tenant SaaS & Sales Automation Suite

A modern, high-performance, full-featured **Multi-Tenant Customer Relationship Management (CRM)** built with **Next.js 14 (App Router)**, **TypeScript**, **Tailwind CSS**, **Recharts**, and **Lucide Icons**. Designed to be used both internally for your own business and sold as a B2B SaaS product.

---

## ✨ Key Features & Capabilities

### 🌓 1. Seamless Light & Dark Mode
* System default detection with zero hydration flickers.
* Dedicated smooth theme toggle with custom CSS variable color palettes.

### 🏢 2. Multi-Tenant SaaS Architecture
* **Workspace Switcher:** Instant switching between corporate tenants (e.g. *Nexus Innovations*, *Apex Growth Agency*).
* **Role-Based Access Control (RBAC):** *Owner*, *Admin*, *Manager*, *Sales Representative* roles.
* **Tiered Subscription Plans:** Starter, Pro, and Enterprise tiers with live upgrade simulation.

### 👥 3. Lead & Inbound Management
* **Data Table:** Search by name, company, email, phone with multi-filter dropdowns (*Status, Source, Priority*).
* **Column Sorting:** Sort by Date, Value, or Name.
* **CSV Export:** 1-click export of filtered leads.
* **Quick Omnichannel Outreach:** Direct WhatsApp Web dispatch (with dynamic templates), Email composer, and Call logger.
* **1-Click Deal Conversion:** Instantly graduate qualified leads into your sales pipeline.

### 📊 4. Visual Kanban Deal Pipeline
* **Drag-and-Drop / Interactive Stages:** *Lead In → Contact Made → Needs Discovery → Proposal Sent → Negotiation → Closed Won / Closed Lost*.
* **Dynamic Calculations:** Real-time stage sum values, total pipeline value, and weighted win forecasts.
* **Loss Reason Capture:** Modal to capture reasons for lost opportunities to improve conversion analytics.

### 📇 5. Contacts & Corporate Accounts Directory
* Dual-tab management for individual contacts and enterprise companies.
* Employee size, industry categorization, and direct outreach actions.

### ⚡ 6. Sales Automation Engine
* Visual trigger-action workflow builder (*e.g., When Lead is Created → Send Instant WhatsApp Welcome brochure*).
* Execution count counters and active/inactive toggles.

### 📈 7. Analytics & Rep Leaderboard
* Monthly revenue trajectory vs quota area charts.
* Sales pipeline conversion funnel with drop-off visualizer.
* Marketing channel breakdown (*Meta Ads, Google, LinkedIn, Referrals*).
* Productivity leaderboard ranking sales reps by closed revenue.

### 📋 8. Tasks & Audit Trail
* Action item checklists with due dates and priority badges.
* Chronological audit log of calls, meetings, notes, and deal stage transitions.

## 👋 First-time user? Start here

On your first visit to the dashboard, Nexus CRM opens a short guided tour. It explains both what to do and why each step helps. You can close the tour and reopen it later from the **Getting started** panel on the dashboard.

### A simple day-to-day workflow

1. **Add a lead** — Open **Leads** and select **Add Lead**. Save the person's contact details, company, where they came from, and who will follow up. This gives the team one place to find and own every enquiry.
2. **Keep the conversation history** — Open a lead to update its status, record a call, email, or WhatsApp follow-up, and add notes. Teammates can see the context before they reach out, so information is less likely to get lost or repeated.
3. **Create an opportunity** — When a lead is qualified, open its details and select **Convert Lead into Opportunity Pipeline Deal**. The new deal appears in the first stage of **Deals & Pipeline** with its customer and value information. Move it through stages as the sale progresses.
4. **Schedule the next step** — In **Tasks & Activity**, create a follow-up task with an owner and due date. Mark it complete when done. This makes the next action clear and helps prevent missed callbacks.
5. **Review progress** — Use the dashboard and **Analytics & Reports** to review leads, pipeline stages, tasks, and sales results. This helps the team spot what needs attention and where to focus.

**Contacts & Accounts** keeps customer and company profiles organized. Once the team has a consistent workflow, **Automations** can help reduce repetitive follow-up work.

---

## 🛠️ How to Run Locally

```bash
# 1. Navigate to the project directory
cd C:\Users\mohdm\development\personal\crm

# 2. Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🏗️ Production Tech Stack & Extensibility

* **Frontend:** Next.js 14 App Router, React 18, Tailwind CSS, Lucide React, Recharts, next-themes.
* **State & Persistence:** React Context with automated LocalStorage sync.
* **Database (Production Ready):** Easily plug in PostgreSQL + Prisma ORM / Drizzle ORM using the provided data models in `src/types/index.ts`.
* **Payments:** Plug in Stripe / Razorpay Webhooks in `src/components/settings/BillingPlans.tsx`.
