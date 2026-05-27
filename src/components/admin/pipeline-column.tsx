"use client";

import { useState, type ReactNode } from "react";
import { cn } from "@/lib/cn";
import { candidateStatusLabels } from "@/lib/labels";
import type { CandidateStatus } from "@/types";

const accentMap: Record<
  CandidateStatus,
  { dot: string; ring: string; bg: string }
> = {
  new: {
    dot: "bg-blue-500",
    ring: "ring-blue-300/60",
    bg: "bg-blue-50/60",
  },
  reviewing: {
    dot: "bg-slate-400",
    ring: "ring-slate-300/60",
    bg: "bg-slate-50",
  },
  interview: {
    dot: "bg-orange-500",
    ring: "ring-orange-300/60",
    bg: "bg-orange-50/60",
  },
  leadership_approval: {
    dot: "bg-purple-500",
    ring: "ring-purple-300/60",
    bg: "bg-purple-50/60",
  },
  approved: {
    dot: "bg-emerald-500",
    ring: "ring-emerald-300/60",
    bg: "bg-emerald-50/60",
  },
  rejected: {
    dot: "bg-red-500",
    ring: "ring-red-300/60",
    bg: "bg-red-50/40",
  },
};

export function PipelineColumn({
  status,
  count,
  totalCount,
  onDrop,
  children,
}: {
  status: CandidateStatus;
  count: number;
  totalCount: number;
  onDrop: (applicationId: string) => void;
  children: ReactNode;
}) {
  const [over, setOver] = useState(false);
  const accent = accentMap[status];

  return (
    <div
      onDragOver={(e) => {
        e.preventDefault();
        e.dataTransfer.dropEffect = "move";
        if (!over) setOver(true);
      }}
      onDragLeave={(e) => {
        if (
          e.currentTarget.contains(e.relatedTarget as Node | null) === false
        ) {
          setOver(false);
        }
      }}
      onDrop={(e) => {
        e.preventDefault();
        setOver(false);
        const id = e.dataTransfer.getData("text/plain");
        if (id) onDrop(id);
      }}
      className={cn(
        "flex h-full min-h-[420px] flex-col rounded-2xl border border-border bg-white shadow-sm transition-all",
        over && cn("ring-2 ring-offset-2", accent.ring, accent.bg),
      )}
    >
      <header className="flex items-center justify-between gap-2 border-b border-border px-4 py-3">
        <div className="flex items-center gap-2 min-w-0">
          <span className={cn("h-2 w-2 rounded-full", accent.dot)} aria-hidden />
          <h3 className="text-sm font-semibold tracking-tight text-slate-800">
            {candidateStatusLabels[status]}
          </h3>
        </div>
        <span className="inline-flex items-center gap-1 rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-slate-600">
          {count}
          {count !== totalCount && (
            <span className="text-slate-400">/{totalCount}</span>
          )}
        </span>
      </header>
      <div className="flex flex-1 flex-col gap-2 overflow-y-auto p-3">
        {children}
      </div>
    </div>
  );
}
