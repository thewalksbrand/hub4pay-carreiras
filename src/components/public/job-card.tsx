import Link from "next/link";
import { ArrowUpRight, Briefcase, MapPin, Building2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { contractTypeLabels, workModelLabels } from "@/lib/labels";
import type { Job } from "@/types";

export function JobCard({ job }: { job: Job }) {
  return (
    <Link
      href={`/carreiras/${job.slug}`}
      aria-label={`Ver detalhes da vaga ${job.title}`}
      className="group block rounded-2xl border border-border bg-white p-6 shadow-sm transition-all hover:-translate-y-[2px] hover:border-primary/40 hover:shadow-md focus-visible:-translate-y-[2px] focus-visible:border-primary focus-visible:shadow-md focus:outline-none"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <Badge tone="brand" size="sm">
              {job.department}
            </Badge>
            <Badge tone="neutral" size="sm">
              {workModelLabels[job.workModel]}
            </Badge>
          </div>
          <h3 className="mt-3 font-display text-xl font-bold tracking-tight text-slate-800">
            {job.title}
          </h3>
        </div>
        <span
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border text-slate-500 transition-colors group-hover:border-primary group-hover:bg-blue-50 group-hover:text-primary"
          aria-hidden
        >
          <ArrowUpRight size={18} />
        </span>
      </div>
      <p className="mt-3 line-clamp-2 text-base leading-relaxed text-slate-600">
        {job.description}
      </p>
      <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-500">
        <span className="inline-flex items-center gap-1.5">
          <MapPin size={14} aria-hidden />
          {job.location}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <Briefcase size={14} aria-hidden />
          {contractTypeLabels[job.contractType]}
        </span>
        {job.salaryRange && (
          <span className="inline-flex items-center gap-1.5">
            <Building2 size={14} aria-hidden />
            {job.salaryRange}
          </span>
        )}
      </div>
    </Link>
  );
}
