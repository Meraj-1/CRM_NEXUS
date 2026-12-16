import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import { Priority, LeadStatus, LeadSource, ActivityType, TaskStatus } from "@/types";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(amount: number, currency: string = "INR"): string {
  if (currency === "INR") {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(amount);
  }
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: currency || "USD",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatCompactNumber(number: number): string {
  return Intl.NumberFormat('en-US', {
    notation: "compact",
    maximumFractionDigits: 1
  }).format(number);
}

export function formatDate(dateString: string | undefined): string {
  if (!dateString) return "—";
  try {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    }).format(date);
  } catch {
    return dateString;
  }
}

export function formatRelativeTime(dateString: string | undefined): string {
  if (!dateString) return "—";
  try {
    const date = new Date(dateString);
    const now = new Date();
    const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);

    if (diffInSeconds < 60) return "Just now";
    if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}m ago`;
    if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)}h ago`;
    if (diffInSeconds < 604800) return `${Math.floor(diffInSeconds / 86400)}d ago`;
    return formatDate(dateString);
  } catch {
    return dateString;
  }
}

export function getStatusBadgeClasses(status: LeadStatus): { bg: string; text: string; border: string; label: string } {
  switch (status) {
    case 'NEW':
      return { bg: 'bg-blue-500/10 dark:bg-blue-500/20', text: 'text-blue-600 dark:text-blue-400', border: 'border-blue-500/30', label: 'New' };
    case 'CONTACTED':
      return { bg: 'bg-amber-500/10 dark:bg-amber-500/20', text: 'text-amber-600 dark:text-amber-400', border: 'border-amber-500/30', label: 'Contacted' };
    case 'QUALIFIED':
      return { bg: 'bg-purple-500/10 dark:bg-purple-500/20', text: 'text-purple-600 dark:text-purple-400', border: 'border-purple-500/30', label: 'Qualified' };
    case 'PROPOSAL_SENT':
      return { bg: 'bg-indigo-500/10 dark:bg-indigo-500/20', text: 'text-indigo-600 dark:text-indigo-400', border: 'border-indigo-500/30', label: 'Proposal Sent' };
    case 'WON':
      return { bg: 'bg-emerald-500/10 dark:bg-emerald-500/20', text: 'text-emerald-600 dark:text-emerald-400', border: 'border-emerald-500/30', label: 'Won' };
    case 'LOST':
      return { bg: 'bg-rose-500/10 dark:bg-rose-500/20', text: 'text-rose-600 dark:text-rose-400', border: 'border-rose-500/30', label: 'Lost' };
    case 'JUNK':
      return { bg: 'bg-slate-500/10 dark:bg-slate-500/20', text: 'text-slate-600 dark:text-slate-400', border: 'border-slate-500/30', label: 'Junk' };
    default:
      return { bg: 'bg-slate-500/10', text: 'text-slate-600', border: 'border-slate-500/30', label: status };
  }
}

export function getPriorityBadgeClasses(priority: Priority): { bg: string; text: string; dot: string } {
  switch (priority) {
    case 'URGENT':
      return { bg: 'bg-red-500/10 text-red-600 dark:text-red-400', text: 'Urgent', dot: 'bg-red-500' };
    case 'HIGH':
      return { bg: 'bg-orange-500/10 text-orange-600 dark:text-orange-400', text: 'High', dot: 'bg-orange-500' };
    case 'MEDIUM':
      return { bg: 'bg-yellow-500/10 text-yellow-600 dark:text-yellow-400', text: 'Medium', dot: 'bg-yellow-500' };
    case 'LOW':
      return { bg: 'bg-slate-500/10 text-slate-600 dark:text-slate-400', text: 'Low', dot: 'bg-slate-400' };
  }
}

export function getSourceLabel(source: LeadSource): string {
  switch (source) {
    case 'WEBSITE': return 'Website Form';
    case 'META_ADS': return 'Meta / FB Ads';
    case 'GOOGLE_ADS': return 'Google Ads';
    case 'LINKEDIN': return 'LinkedIn Outreach';
    case 'REFERRAL': return 'Client Referral';
    case 'COLD_OUTREACH': return 'Cold Email/Call';
    case 'WHATSAPP': return 'WhatsApp Inbound';
    default: return 'Direct';
  }
}

export function exportToCSV(data: any[], filename: string) {
  if (!data || !data.length) return;
  const headers = Object.keys(data[0]);
  const csvRows = [
    headers.join(','),
    ...data.map(row => 
      headers.map(header => {
        let val = row[header];
        if (typeof val === 'object') val = JSON.stringify(val);
        val = String(val ?? '').replace(/"/g, '""');
        return `"${val}"`;
      }).join(',')
    )
  ];

  const blob = new Blob([csvRows.join('\n')], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.setAttribute('href', url);
  link.setAttribute('download', `${filename}-${new Date().toISOString().slice(0, 10)}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
