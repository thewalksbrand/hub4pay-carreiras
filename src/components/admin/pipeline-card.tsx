"use client";

import { Briefcase, Clock, MessageSquare } from "lucide-react";
import { cn } from "@/lib/cn";
import { TagPill } from "@/components/ui/tag-pill";
import { stageStaleness, timeAgo } from "@/lib/format";
import type { Application, Job } from "@/types";

const stalenessStyles = {
  fresh: "bg-slate-100 text-slate-600",
  watch: "bg-orange-50 text-orange-700",
  stale: "bg-red-50 text-red-700",
};

export function PipelineCard({
  application,
  job,
  onOpen,
  onDragStart,
  onDragEnd,
  isDragging,
}: {
  application: Application;
  job?: Job;
  onOpen: (a: Application) => void;
  onDragStart: () => void;
  onDragEnd: () => void;
  isDragging: boolean;
}) {
  const initials = application.fullName
    .split(" ")
    .slice(0, 2)
    .map((s) => s[0])
    .join("")
    .toUpperCase();

  const staleness = stageStaleness(application.stageChangedAt);

  return (
    <article
      draggable
      onDragStart={(e) => {
        e.dataTransfer.effectAllowed = "move";
        e.dataTransfer.setData("text/plain", application.id);
        onDragStart();
      }}
      onDragEnd={onDragEnd}
      onClick={() => onOpen(application)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onOpen(application);
        }
      }}
      role="button"
      tabIndex={0}
      aria-label={`Abrir detalhes de ${application.fullName}`}
      className={cn(
        "group cursor-grab active:cursor-grabbing select-none rounded-xl border border-border bg-white p-3.5 shadow-sm transition-all",
        "hover:-translate-y-[1px] hover:border-primary/40 hover:shadow-md",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
        isDragging && "opacity-40 rotate-[1deg]",
      )}
    >
      <header className="flex items-start gap-2.5">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-50 text-xs font-semibold text-blue-700">
          {initials}
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold text-slate-800">
            {application.fullName}
          </p>
          {job && (
            <p
              className="mt-0.5 flex items-center gap-1 text-xs text-slate-500"
              title={job.title}
            >
              <Briefcase size={11} className="shrink-0" aria-hidden />
              <span className="min-w-0 flex-1 truncate">{job.title}</span>
            </p>
          )}
        </div>
      </header>

      {application.tags.length > 0 && (
        <div className="mt-2.5 flex flex-wrap gap-1">
          {application.tags.slice(0, 3).map((t) => (
            <TagPill key={t.id} tag={t} size="sm" />
          ))}
          {application.tags.length > 3 && (
            <span className="inline-flex items-center rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-slate-600">
              +{application.tags.length - 3}
            </span>
          )}
        </div>
      )}

      <footer className="mt-3 flex items-center justify-between gap-2">
        <span
          className={cn(
            "inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[11px] font-semibold",
            stalenessStyles[staleness],
          )}
          title={`Mudou de etapa ${timeAgo(application.stageChangedAt)}`}
        >
          <Clock size={11} aria-hidden />
          {timeAgo(application.stageChangedAt)}
        </span>
        {application.notes.length > 0 && (
          <span className="inline-flex items-center gap-1 text-xs text-slate-500">
            <MessageSquare size={11} aria-hidden />
            {application.notes.length}
          </span>
        )}
      </footer>
    </article>
  );
}
