"use client";

import { useEffect, useMemo, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { Inbox, Search } from "lucide-react";
import { AdminHeader } from "@/components/admin/admin-header";
import { ApplicationsTable } from "@/components/admin/applications-table";
import { CandidateDetailsModal } from "@/components/admin/candidate-details-modal";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { LoadingState } from "@/components/ui/loading-state";
import { EmptyState } from "@/components/ui/empty-state";
import { candidateStatusOptions } from "@/lib/labels";
import { jobsService } from "@/lib/services/jobsService";
import { useDbVersion } from "@/lib/hooks/useDbSync";
import type { Application, CandidateStatus, Job } from "@/types";

export default function CandidatosPage() {
  const params = useParams<{ id: string }>();
  const [job, setJob] = useState<Job | null | undefined>(undefined);
  const [applications, setApplications] = useState<Application[] | null>(null);
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"" | CandidateStatus>("");
  const [selected, setSelected] = useState<Application | null>(null);
  const dbVersion = useDbVersion();

  useEffect(() => {
    let mounted = true;
    setApplications(null);
    Promise.all([
      jobsService.getById(params.id),
      jobsService.getApplications(params.id),
    ]).then(([j, apps]) => {
      if (!mounted) return;
      setJob(j);
      setApplications(apps);
    });
    return () => {
      mounted = false;
    };
  }, [params.id, dbVersion]);

  const counts = useMemo(() => {
    const list = applications ?? [];
    return {
      total: list.length,
      new: list.filter((a) => a.status === "new").length,
      reviewing: list.filter((a) => a.status === "reviewing").length,
      interview: list.filter((a) => a.status === "interview").length,
      approved: list.filter((a) => a.status === "approved").length,
    };
  }, [applications]);

  const filtered = useMemo(() => {
    if (!applications) return [];
    const q = query.trim().toLowerCase();
    return applications.filter((a) => {
      if (q && !a.fullName.toLowerCase().includes(q) && !a.email.toLowerCase().includes(q))
        return false;
      if (statusFilter && a.status !== statusFilter) return false;
      return true;
    });
  }, [applications, query, statusFilter]);

  return (
    <>
      <AdminHeader
        title={job ? `Candidatos · ${job.title}` : "Candidatos"}
        description="Gerencie as candidaturas recebidas para esta vaga."
        breadcrumbs={[
          { label: "Vagas", href: "/admin/carreiras" },
          { label: job ? job.title : "Vaga", href: job ? `/admin/carreiras/${job.id}/editar` : undefined },
          { label: "Candidatos" },
        ]}
      />
      <div className="flex-1 px-5 md:px-8 py-6 space-y-6">
        <div className="grid grid-cols-2 gap-3 md:grid-cols-5">
          <Stat label="Total" value={counts.total} />
          <Stat label="Novos" value={counts.new} tone="info" />
          <Stat label="Em análise" value={counts.reviewing} />
          <Stat label="Entrevista" value={counts.interview} tone="warning" />
          <Stat label="Aprovados" value={counts.approved} tone="success" />
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="relative flex-1 min-w-[220px]">
            <Search
              size={16}
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink-subtle"
            />
            <Input
              className="pl-9"
              placeholder="Buscar por nome ou e-mail..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          <div className="w-[200px]">
            <Select
              value={statusFilter}
              onChange={(e) =>
                setStatusFilter(e.target.value as "" | CandidateStatus)
              }
            >
              <option value="">Todos os status</option>
              {candidateStatusOptions.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </Select>
          </div>
        </div>

        {applications === null ? (
          <LoadingState />
        ) : filtered.length === 0 ? (
          <EmptyState
            icon={<Inbox size={20} />}
            title={
              applications.length === 0
                ? "Nenhuma candidatura ainda"
                : "Nenhuma candidatura para esses filtros"
            }
            description={
              applications.length === 0
                ? "Assim que candidatos enviarem currículos pela página pública, eles vão aparecer aqui."
                : "Ajuste os filtros para encontrar a candidatura desejada."
            }
            action={
              applications.length === 0 && job ? (
                <Link
                  href={`/carreiras/${job.slug}/candidatar`}
                  target="_blank"
                  className="inline-flex items-center gap-2 rounded-md bg-brand-primary px-5 py-2.5 text-sm font-medium text-white hover:bg-brand-strong"
                >
                  Abrir formulário público
                </Link>
              ) : undefined
            }
          />
        ) : (
          <ApplicationsTable applications={filtered} onOpen={setSelected} />
        )}
      </div>

      <CandidateDetailsModal
        application={selected}
        job={job ?? null}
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

function Stat({
  label,
  value,
  tone = "neutral",
}: {
  label: string;
  value: number;
  tone?: "neutral" | "info" | "warning" | "success";
}) {
  const accent =
    tone === "info"
      ? "text-sky-700"
      : tone === "warning"
        ? "text-amber-700"
        : tone === "success"
          ? "text-emerald-700"
          : "text-ink";
  return (
    <div className="rounded-lg border border-line bg-white p-4">
      <p className="text-[12px] text-ink-muted">{label}</p>
      <p className={`mt-1 font-display text-2xl font-semibold ${accent}`}>
        {value}
      </p>
    </div>
  );
}
