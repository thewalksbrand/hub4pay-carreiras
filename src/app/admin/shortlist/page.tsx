"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  Briefcase,
  Calendar,
  Check,
  Clock,
  ListChecks,
  Mail,
  MessageSquare,
  PhoneCall,
  Search,
  ShieldCheck,
  X,
} from "lucide-react";
import { AdminHeader } from "@/components/admin/admin-header";
import { CandidateDetailsModal } from "@/components/admin/candidate-details-modal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { LoadingState } from "@/components/ui/loading-state";
import { EmptyState } from "@/components/ui/empty-state";
import { TagPill } from "@/components/ui/tag-pill";
import { applicationsService } from "@/lib/services/applicationsService";
import { jobsService } from "@/lib/services/jobsService";
import { useToast } from "@/components/ui/toast";
import { useDbVersion } from "@/lib/hooks/useDbSync";
import { stageStaleness, timeAgo } from "@/lib/format";
import { cn } from "@/lib/cn";
import type { Application, CandidateStatus, Job } from "@/types";

const stalenessStyles = {
  fresh: "bg-surface-soft text-ink-muted",
  watch: "bg-amber-50 text-amber-800",
  stale: "bg-rose-50 text-rose-700",
};

export default function ShortlistPage() {
  const [applications, setApplications] = useState<Application[] | null>(null);
  const [jobs, setJobs] = useState<Job[]>([]);
  const [query, setQuery] = useState("");
  const [jobFilter, setJobFilter] = useState<string>("");
  const [selected, setSelected] = useState<Application | null>(null);
  const [pendingId, setPendingId] = useState<string | null>(null);
  const dbVersion = useDbVersion();
  const toast = useToast();

  useEffect(() => {
    let mounted = true;
    setApplications(null);
    Promise.all([
      applicationsService.getAll(),
      jobsService.getAllAdmin(),
    ]).then(([apps, js]) => {
      if (!mounted) return;
      setApplications(apps);
      setJobs(js);
    });
    return () => {
      mounted = false;
    };
  }, [dbVersion]);

  const jobsById = useMemo(() => {
    const map = new Map<string, Job>();
    jobs.forEach((j) => map.set(j.id, j));
    return map;
  }, [jobs]);

  const shortlist = useMemo(() => {
    if (!applications) return [];
    const q = query.trim().toLowerCase();
    return applications
      .filter((a) => a.status === "leadership_approval")
      .filter((a) => (jobFilter ? a.jobId === jobFilter : true))
      .filter((a) => {
        if (!q) return true;
        const job = jobsById.get(a.jobId);
        return [a.fullName, a.email, job?.title ?? ""]
          .join(" ")
          .toLowerCase()
          .includes(q);
      })
      .sort(
        (a, b) =>
          new Date(a.stageChangedAt).getTime() -
          new Date(b.stageChangedAt).getTime(),
      );
  }, [applications, query, jobFilter, jobsById]);

  const totalInShortlist = useMemo(
    () =>
      (applications ?? []).filter((a) => a.status === "leadership_approval")
        .length,
    [applications],
  );

  const jobsWithShortlist = useMemo(() => {
    const ids = new Set(
      (applications ?? [])
        .filter((a) => a.status === "leadership_approval")
        .map((a) => a.jobId),
    );
    return jobs.filter((j) => ids.has(j.id));
  }, [applications, jobs]);

  const filtersActive = query.length > 0 || jobFilter !== "";

  async function decide(app: Application, status: CandidateStatus) {
    setPendingId(app.id);
    const previous = app;
    setApplications((prev) =>
      prev
        ? prev.map((a) =>
            a.id === app.id
              ? { ...a, status, stageChangedAt: new Date().toISOString() }
              : a,
          )
        : prev,
    );
    try {
      const updated = await applicationsService.updateStatus(app.id, status);
      setApplications((prev) =>
        prev ? prev.map((a) => (a.id === updated.id ? updated : a)) : prev,
      );
      const firstName = app.fullName.split(" ")[0];
      if (status === "approved") {
        toast.success(`${firstName} aprovado pela gestão`, "Candidato aprovado.");
      } else if (status === "rejected") {
        toast.success(`${firstName} reprovado pela gestão`, "Decisão registrada.");
      }
    } catch {
      setApplications((prev) =>
        prev ? prev.map((a) => (a.id === app.id ? previous : a)) : prev,
      );
      toast.error("Não foi possível atualizar", "Tente novamente.");
    } finally {
      setPendingId(null);
    }
  }

  return (
    <>
      <AdminHeader
        title="Shortlist"
        description="Candidatos aguardando aprovação da diretoria."
        breadcrumbs={[
          { label: "Vagas", href: "/admin/carreiras" },
          { label: "Shortlist" },
        ]}
      />
      <div className="flex flex-1 flex-col px-5 md:px-8 py-6 space-y-5 min-w-0">
        <div className="grid gap-3 sm:grid-cols-3">
          <StatCard
            icon={<ListChecks size={16} />}
            label="Em aprovação"
            value={totalInShortlist}
            tone="brand"
          />
          <StatCard
            icon={<Briefcase size={16} />}
            label="Vagas com candidatos"
            value={jobsWithShortlist.length}
          />
          <StatCard
            icon={<Clock size={16} />}
            label="Aguardando há mais de 7 dias"
            value={
              (applications ?? []).filter(
                (a) =>
                  a.status === "leadership_approval" &&
                  stageStaleness(a.stageChangedAt) === "stale",
              ).length
            }
            tone="warn"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="relative min-w-[260px] flex-1">
            <Search
              size={16}
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink-subtle"
            />
            <Input
              className="pl-9"
              placeholder="Buscar por nome, e-mail ou vaga..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          <div className="w-[240px]">
            <Select
              value={jobFilter}
              onChange={(e) => setJobFilter(e.target.value)}
            >
              <option value="">Todas as vagas</option>
              {jobsWithShortlist.map((j) => (
                <option key={j.id} value={j.id}>
                  {j.title}
                </option>
              ))}
            </Select>
          </div>
          {filtersActive && (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setJobFilter("");
              }}
              className="inline-flex h-9 items-center gap-1.5 rounded-sm px-3 text-[13px] font-medium text-ink-muted hover:bg-surface-soft hover:text-ink"
            >
              <X size={13} />
              Limpar filtros
            </button>
          )}
        </div>

        {applications === null ? (
          <LoadingState />
        ) : shortlist.length === 0 ? (
          <EmptyState
            icon={<ShieldCheck size={20} />}
            title={
              filtersActive
                ? "Nenhum candidato com esses filtros"
                : "Nada aguardando aprovação"
            }
            description={
              filtersActive
                ? "Ajuste os filtros para ver outros candidatos."
                : "Quando o RH mover um candidato para a etapa Aprovação Gestão, ele aparecerá aqui."
            }
          />
        ) : (
          <ul className="space-y-3">
            {shortlist.map((app) => {
              const job = jobsById.get(app.jobId);
              const initials = app.fullName
                .split(" ")
                .slice(0, 2)
                .map((s) => s[0])
                .join("")
                .toUpperCase();
              const staleness = stageStaleness(app.stageChangedAt);
              const busy = pendingId === app.id;
              return (
                <li
                  key={app.id}
                  className="rounded-lg border border-line bg-white p-4 transition-colors hover:border-brand-accent/40"
                >
                  <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                    <button
                      type="button"
                      onClick={() => setSelected(app)}
                      className="flex flex-1 items-start gap-3.5 text-left"
                    >
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-tint text-[13px] font-semibold text-brand-primary">
                        {initials}
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-[15px] font-semibold text-ink">
                          {app.fullName}
                        </p>
                        <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-[12.5px] text-ink-muted">
                          {job && (
                            <span className="inline-flex items-center gap-1.5">
                              <Briefcase size={12} />
                              <span className="truncate max-w-[240px]">
                                {job.title}
                              </span>
                            </span>
                          )}
                          <span className="inline-flex items-center gap-1.5">
                            <Mail size={12} />
                            <span className="truncate max-w-[240px]">
                              {app.email}
                            </span>
                          </span>
                          <span className="inline-flex items-center gap-1.5">
                            <Calendar size={12} />
                            Movida {timeAgo(app.stageChangedAt)}
                          </span>
                          <span
                            className={cn(
                              "inline-flex items-center gap-1 rounded-pill px-2 py-0.5 text-[11px] font-medium",
                              stalenessStyles[staleness],
                            )}
                          >
                            <Clock size={11} />
                            {timeAgo(app.stageChangedAt)}
                          </span>
                        </div>

                        <div className="mt-2 flex flex-wrap items-center gap-1.5">
                          {app.tags.slice(0, 4).map((t) => (
                            <TagPill key={t.id} tag={t} size="sm" />
                          ))}
                          {app.tags.length > 4 && (
                            <span className="inline-flex items-center rounded-pill bg-surface-soft px-2 py-0.5 text-[11px] text-ink-muted">
                              +{app.tags.length - 4}
                            </span>
                          )}
                        </div>

                        <div className="mt-2.5 flex flex-wrap items-center gap-3 text-[12px] text-ink-subtle">
                          <span
                            className={cn(
                              "inline-flex items-center gap-1",
                              app.callSummary ? "text-emerald-700" : "",
                            )}
                          >
                            <PhoneCall size={12} />
                            {app.callSummary
                              ? "Resumo da call disponível"
                              : "Sem resumo da call"}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <MessageSquare size={12} />
                            {app.notes.length}{" "}
                            {app.notes.length === 1 ? "nota" : "notas"}
                          </span>
                        </div>

                        {app.callSummary && (
                          <p className="mt-2 line-clamp-2 rounded-md border border-line bg-surface-soft/60 px-3 py-2 text-[12.5px] leading-relaxed text-ink-muted">
                            {app.callSummary}
                          </p>
                        )}
                      </div>
                    </button>

                    <div className="flex shrink-0 items-center gap-2 lg:flex-col lg:items-stretch xl:flex-row">
                      <Button
                        size="sm"
                        variant="primary"
                        loading={busy}
                        onClick={() => decide(app, "approved")}
                      >
                        <Check size={14} />
                        Aprovar
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        disabled={busy}
                        onClick={() => decide(app, "rejected")}
                      >
                        <X size={14} />
                        Reprovar
                      </Button>
                      <Link
                        href={
                          job
                            ? `/admin/carreiras/${job.id}/candidatos`
                            : "/admin/pipeline"
                        }
                        className="inline-flex h-9 items-center justify-center gap-1.5 rounded-[10px] border border-line bg-white px-3 text-[13px] font-medium text-ink-muted hover:bg-surface-soft hover:text-ink"
                      >
                        Ver vaga
                      </Link>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>

      <CandidateDetailsModal
        application={selected}
        job={selected ? jobsById.get(selected.jobId) ?? null : null}
        onClose={() => setSelected(null)}
        onUpdated={(updated) => {
          setApplications((prev) =>
            prev ? prev.map((a) => (a.id === updated.id ? updated : a)) : prev,
          );
          setSelected(updated);
        }}
      />
    </>
  );
}

function StatCard({
  icon,
  label,
  value,
  tone,
}: {
  icon: React.ReactNode;
  label: string;
  value: number;
  tone?: "brand" | "warn";
}) {
  return (
    <div className="rounded-lg border border-line bg-white p-4">
      <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-ink-subtle">
        <span
          className={cn(
            "inline-flex h-7 w-7 items-center justify-center rounded-md",
            tone === "brand" && "bg-brand-tint text-brand-primary",
            tone === "warn" && "bg-amber-50 text-amber-700",
            !tone && "bg-surface-soft text-ink-muted",
          )}
        >
          {icon}
        </span>
        {label}
      </div>
      <p className="mt-2 font-display text-[26px] font-semibold tracking-tight">
        {value}
      </p>
    </div>
  );
}
