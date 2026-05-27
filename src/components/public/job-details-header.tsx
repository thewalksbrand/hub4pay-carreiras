import Link from "next/link";
import { ArrowLeft, Briefcase, MapPin, Wallet } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { contractTypeLabels, workModelLabels } from "@/lib/labels";
import type { Job } from "@/types";

export function JobDetailsHeader({ job }: { job: Job }) {
  return (
    <section className="relative overflow-hidden border-b border-border bg-white">
      <div className="absolute inset-0 -z-10">
        <div className="dot-grid absolute right-10 top-10 h-32 w-40 opacity-60" />
      </div>
      <div className="mx-auto max-w-[1200px] px-5 md:px-8 lg:px-10 py-10 md:py-14">
        <Link
          href="/carreiras"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-500 hover:text-slate-800"
        >
          <ArrowLeft size={14} aria-hidden />
          Voltar para carreiras
        </Link>
        <div className="mt-5 flex flex-wrap items-center gap-2">
          <Badge tone="brand">{job.department}</Badge>
          <Badge tone="neutral">{workModelLabels[job.workModel]}</Badge>
          <Badge tone="neutral">{contractTypeLabels[job.contractType]}</Badge>
        </div>
        <h1 className="mt-4 font-display text-3xl md:text-5xl font-bold leading-tight tracking-tight text-balance text-slate-900">
          {job.title}
        </h1>
        <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-600">
          <span className="inline-flex items-center gap-1.5">
            <MapPin size={15} aria-hidden /> {job.location}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Briefcase size={15} aria-hidden />{" "}
            {contractTypeLabels[job.contractType]}
          </span>
          {job.salaryRange && (
            <span className="inline-flex items-center gap-1.5">
              <Wallet size={15} aria-hidden /> {job.salaryRange}
            </span>
          )}
        </div>
      </div>
    </section>
  );
}
