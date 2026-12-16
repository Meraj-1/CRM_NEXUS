"use client";

import React, { useEffect, useState } from "react";
import { RefreshCw, Sparkles } from "lucide-react";
import { apiRequest } from "@/lib/api";

interface ScoreHistory {
  score: number;
  category: "HOT" | "WARM" | "POTENTIAL" | "COLD";
  positiveFactors: string[];
  negativeFactors: string[];
  explanation: string;
  nextBestAction: string;
}

export function LeadScoreCard({ leadId }: { leadId: string }) {
  const [score, setScore] = useState<ScoreHistory | null>(null);
  const [loading, setLoading] = useState(false);

  const refresh = async () => {
    setLoading(true);
    try {
      const history = await apiRequest<ScoreHistory[]>(`/ai/lead-scoring/${leadId}`);
      setScore(history[0] || null);
    } catch {
      setScore(null);
    } finally {
      setLoading(false);
    }
  };

  const calculate = async () => {
    setLoading(true);
    try {
      const result = await apiRequest<ScoreHistory>(`/ai/lead-scoring/${leadId}`, { method: "POST", body: "{}" });
      setScore(result);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { refresh(); }, [leadId]);

  const categoryColor = score?.category === "HOT"
    ? "text-rose-600 bg-rose-500/10"
    : score?.category === "WARM"
      ? "text-amber-600 bg-amber-500/10"
      : "text-sky-600 bg-sky-500/10";

  return (
    <div className="rounded-lg border border-border bg-card p-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-sm font-semibold">
          <Sparkles className="h-4 w-4 text-primary" /> AI Lead Score
        </div>
        <button onClick={calculate} disabled={loading} className="flex items-center gap-1.5 rounded-md border border-border px-2 py-1.5 text-xs hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-50">
          <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`} /> Recalculate
        </button>
      </div>
      {score ? (
        <div className="mt-3">
          <div className="flex items-center gap-3">
            <span className="text-3xl font-bold">{score.score}</span>
            <span className={`rounded-full px-2 py-1 text-[11px] font-bold ${categoryColor}`}>{score.category}</span>
          </div>
          <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">{score.explanation}</p>
          <p className="mt-2 text-xs font-semibold text-primary">Next action: {score.nextBestAction}</p>
        </div>
      ) : (
        <p className="mt-3 text-xs text-slate-500">No score history yet. Recalculate to generate an explainable score.</p>
      )}
    </div>
  );
}
