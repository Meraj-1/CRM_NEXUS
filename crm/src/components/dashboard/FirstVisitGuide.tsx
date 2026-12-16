"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BarChart3,
  BriefcaseBusiness,
  CheckSquare,
  ClipboardList,
  Sparkles,
  UserRoundPlus,
  X,
} from "lucide-react";
import { useCRM } from "@/context/CRMContext";

const guideSteps = [
  {
    title: "Add a lead",
    description: "Open Leads, choose Add Lead, and enter the person, company, contact details, source, and owner.",
    benefit: "Every enquiry becomes one searchable record instead of getting lost in messages or spreadsheets.",
    href: "/leads",
    action: "Open Leads",
    icon: UserRoundPlus,
  },
  {
    title: "Log conversations",
    description: "Open a lead to update its status, add a note, or record a call, email, or WhatsApp follow-up.",
    benefit: "Your team can see the history and context before contacting the customer again.",
    href: "/leads",
    action: "See lead records",
    icon: ClipboardList,
  },
  {
    title: "Create an opportunity",
    description: "When a lead is qualified, open its details and choose Convert Lead into Opportunity Pipeline Deal.",
    benefit: "The opportunity appears in your pipeline with its value and customer context, ready to progress.",
    href: "/leads",
    action: "Find a qualified lead",
    icon: BriefcaseBusiness,
  },
  {
    title: "Plan the next follow-up",
    description: "Create a task with an owner and due date in Tasks & Activity. Mark it complete when it is done.",
    benefit: "Clear owners and reminders make callbacks and next steps less likely to be missed.",
    href: "/activities",
    action: "Open Tasks & Activity",
    icon: CheckSquare,
  },
  {
    title: "Review progress",
    description: "Use the dashboard and Analytics to review pipeline value, deal stages, lead sources, and results.",
    benefit: "Shared numbers help you see what needs attention and where the team should focus.",
    href: "/analytics",
    action: "Open Analytics",
    icon: BarChart3,
  },
];

export function FirstVisitGuide() {
  const { currentOrg, currentUser } = useCRM();
  const accountKey = `${currentOrg.id}:${currentUser.id}`;
  const storageKey = `nexus-crm-guide-dismissed:${accountKey}`;
  const tourSeenKey = `nexus-crm-tour-seen:${accountKey}`;
  const [isDismissed, setIsDismissed] = useState(false);
  const [isReady, setIsReady] = useState(false);
  const [isTourOpen, setIsTourOpen] = useState(false);
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    setIsDismissed(window.localStorage.getItem(storageKey) === "true");
    setIsTourOpen(window.localStorage.getItem(tourSeenKey) !== "true");
    setIsReady(true);
  }, [storageKey, tourSeenKey]);

  const dismissGuide = () => {
    window.localStorage.setItem(storageKey, "true");
    setIsDismissed(true);
  };

  const openTour = () => {
    setActiveStep(0);
    setIsTourOpen(true);
  };

  const closeTour = () => {
    window.localStorage.setItem(tourSeenKey, "true");
    setIsTourOpen(false);
  };
  const step = guideSteps[activeStep];
  const StepIcon = step.icon;

  if (!isReady) return null;

  return (
    <>
      {isDismissed ? (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-md border border-border bg-card px-4 py-3">
          <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
            <Sparkles className="h-4 w-4 text-primary" />
            <span>New to Nexus CRM? Take a quick tour of how everything fits together.</span>
          </div>
          <button onClick={openTour} className="text-xs font-semibold text-primary hover:underline">
            Take a tour
          </button>
        </div>
      ) : (
        <section aria-labelledby="getting-started-title" className="rounded-md border border-primary/20 bg-card overflow-hidden">
          <div className="flex flex-col gap-3 border-b border-border bg-primary/[0.04] px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-wider text-primary">Getting started</p>
              <h2 id="getting-started-title" className="mt-1 text-base font-semibold text-foreground">
                How this CRM helps you move work forward
              </h2>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                Keep customer details, conversations, opportunities, and next steps connected in one place.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <button onClick={openTour} className="rounded-md bg-primary px-3 py-2 text-xs font-semibold text-white hover:bg-primary/90">
                Start a quick tour
              </button>
              <button
                onClick={dismissGuide}
                aria-label="Hide getting started guide"
                title="Hide guide"
                className="rounded-md p-1.5 text-slate-500 hover:bg-slate-200/70 dark:hover:bg-slate-700"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>
          <ol className="grid grid-cols-1 divide-y divide-border sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-5">
            {guideSteps.map((item, index) => {
              const Icon = item.icon;
              return (
                <li key={item.title} className="flex gap-3 p-4 lg:border-r lg:border-border lg:last:border-r-0">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary">
                    {index + 1}
                  </span>
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <Icon className="h-3.5 w-3.5 text-primary" />
                      <h3 className="text-xs font-semibold text-foreground">{item.title}</h3>
                    </div>
                    <p className="mt-1.5 text-[11px] leading-relaxed text-slate-600 dark:text-slate-300">{item.description}</p>
                    <p className="mt-2 text-[10px] leading-relaxed text-slate-500 dark:text-slate-400">
                      <span className="font-semibold text-foreground">Why it helps: </span>{item.benefit}
                    </p>
                    <Link href={item.href} className="mt-2 inline-flex items-center gap-1 text-[11px] font-semibold text-primary hover:underline">
                      {item.action}
                      <ArrowRight className="h-3 w-3" />
                    </Link>
                  </div>
                </li>
              );
            })}
          </ol>
        </section>
      )}

      {isTourOpen && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-950/45 p-4" onMouseDown={event => {
          if (event.target === event.currentTarget) closeTour();
        }}>
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="crm-tour-title"
            className="w-full max-w-lg rounded-lg border border-border bg-card p-5 shadow-2xl sm:p-6"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-start gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary">
                  <StepIcon className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-primary">
                    Step {activeStep + 1} of {guideSteps.length}
                  </p>
                  <h2 id="crm-tour-title" className="mt-1 text-lg font-semibold text-foreground">{step.title}</h2>
                </div>
              </div>
              <button onClick={closeTour} aria-label="Close tour" className="rounded-md p-1.5 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800">
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 h-1 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
              <div className="h-full rounded-full bg-primary transition-all" style={{ width: `${((activeStep + 1) / guideSteps.length) * 100}%` }} />
            </div>
            <p className="mt-5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{step.description}</p>
            <div className="mt-4 rounded-md border border-primary/15 bg-primary/[0.04] p-3">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-primary">Why this helps</p>
              <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">{step.benefit}</p>
            </div>
            <Link href={step.href} onClick={closeTour} className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline">
              {step.action}
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>

            <div className="mt-7 flex items-center justify-between border-t border-border pt-4">
              <button
                onClick={() => setActiveStep(index => Math.max(0, index - 1))}
                disabled={activeStep === 0}
                className="inline-flex items-center gap-1.5 rounded-md px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Back
              </button>
              {activeStep === guideSteps.length - 1 ? (
                <button onClick={closeTour} className="rounded-md bg-primary px-3.5 py-2 text-xs font-semibold text-white hover:bg-primary/90">
                  Finish tour
                </button>
              ) : (
                <button onClick={() => setActiveStep(index => Math.min(guideSteps.length - 1, index + 1))} className="inline-flex items-center gap-1.5 rounded-md bg-primary px-3.5 py-2 text-xs font-semibold text-white hover:bg-primary/90">
                  Next
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </section>
        </div>
      )}
    </>
  );
}
