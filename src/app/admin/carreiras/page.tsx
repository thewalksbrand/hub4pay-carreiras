"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Plus, Search, Briefcase } from "lucide-react";
import { AdminHeader } from "@/components/admin/admin-header";
import { JobsStatsCards } from "@/components/admin/jobs-stats-cards";
import { JobsTable } from "@/components/admin/jobs-table";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { EmptyState } from "@/components/ui/empty-state";
import { LoadingState } from "@/components/ui/loading-state";
import { Button } from "@/components/ui/button";
import { jobStatusOptions } from "@/lib/labels";
import { jobsService } from "@/lib/services/jobsService";
import { db } from "@/lib/db";
import { useDbVersion } from "@/lib/hooks/useDbSync";
import { useToast } from "@/components/ui/toast";
import type { Application, Job, JobStatus } from "@/types";

export default function AdminCarreirasPage() {
  const [jobs, setJobs] = useState<Job[] | null>(null);
  const [applications, setApplications] = useState<Application[]>([]);
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"" | JobStatus>("");
  const dbVersion = useDbVersion();
  const toast = useToast();

  useEffect(() => {
    let mounted = true;
    setJobs(null);
    jobsService.getAllAdmin().then((data) => {
      if (mounted) {
        setJobs(data);
        setApplications(db.getApplications());
      }
    });
    return () => {
      mounted = false;
    };
  }, [dbVersion]);

  const stats = useMemo(() => {
    const list = jobs ?? [];
    return {
      published: list.filter((j) => j.status === "published").length,
      drafts: list.filter((j) => j.status === "draft").length,
      paused: list.filter((j) => j.status === "paused").length,
      applications: applications.length,
    };
  }, [jobs, applications]);

  const filtered = useMemo(() => {
    if (!jobs) return [];
    const q = query.trim().toLowerCase();
    return jobs.filter((j) => {
      if (q && !j.title.toLowerCase().includes(q)) return false;
      if (statusFilter && j.status !== statusFilter) return false;
      return true;
    });
  }, [jobs, query, statusFilter]);

  async function handleTogglePublish(job: Job) {
    const next: JobStatus = job.status === "published" ? "paused" : "published";
    await jobsService.updateStatus(job.id, next);
    toast.success(
      next === "published" ? "Vaga publicada" : "Vaga pausada",
      next === "published"
        ? "A vaga já está visível na página pública."
        : "A vaga foi pausada e não recebe novas candidaturas.",
    );
  }

  return (
    <>
      <AdminHeader
        title="Vagas"
        description="Gerencie publicações, candidaturas e campos personalizados."
        breadcrumbs={[{ label: "Vagas" }]}
        action={
          <Link href="/admin/carreiras/nova">
            <Button>
              <Plus size={16} />
              Nova vaga
            </Button>
          </Link>
        }
      />
      <div className="flex-1 px-5 md:px-8 py-6 space-y-6">
        <JobsStatsCards stats={stats} />

        <div className="flex flex-wrap items-center gap-3">
          <div className="relative flex-1 min-w-[220px]">
            <Search
              size={16}
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink-subtle"
            />
            <Input
              className="pl-9"
              placeholder="Buscar por título da vaga..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          <div className="w-[200px]">
            <Select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as "" | JobStatus)}
            >
              <option value="">Todos os status</option>
              {jobStatusOptions.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </Select>
          </div>
        </div>

        {!jobs ? (
          <LoadingState />
        ) : filtered.length === 0 ? (
          <EmptyState
            icon={<Briefcase size={20} />}
            title="Nenhuma vaga encontrada"
            description="Ajuste a busca ou crie uma nova vaga para começar a receber candidaturas."
            action={
              <Link href="/admin/carreiras/nova">
                <Button>
                  <Plus size={16} />
                  Criar nova vaga
                </Button>
              </Link>
            }
          />
        ) : (
          <JobsTable
            jobs={filtered}
            applications={applications}
            onTogglePublish={handleTogglePublish}
          />
        )}
      </div>
    </>
  );
}
