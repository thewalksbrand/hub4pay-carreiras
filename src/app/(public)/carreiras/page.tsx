"use client";

import { useEffect, useMemo, useState } from "react";
import { Inbox } from "lucide-react";
import { CareersHero } from "@/components/public/careers-hero";
import { JobCard } from "@/components/public/job-card";
import { JobFilters, type JobFiltersValue } from "@/components/public/job-filters";
import { EmptyState } from "@/components/ui/empty-state";
import { LoadingState } from "@/components/ui/loading-state";
import { jobsService } from "@/lib/services/jobsService";
import { useDbVersion } from "@/lib/hooks/useDbSync";
import type { Job } from "@/types";

export default function CareersPage() {
  const [jobs, setJobs] = useState<Job[] | null>(null);
  const [filters, setFilters] = useState<JobFiltersValue>({
    query: "",
    department: "",
    workModel: "",
    location: "",
  });
  const dbVersion = useDbVersion();

  useEffect(() => {
    let mounted = true;
    setJobs(null);
    jobsService.getAll().then((data) => {
      if (mounted) setJobs(data);
    });
    return () => {
      mounted = false;
    };
  }, [dbVersion]);

  const departments = useMemo(
    () => Array.from(new Set(jobs?.map((j) => j.department) ?? [])).sort(),
    [jobs],
  );
  const locations = useMemo(
    () => Array.from(new Set(jobs?.map((j) => j.location) ?? [])).sort(),
    [jobs],
  );

  const filtered = useMemo(() => {
    if (!jobs) return [];
    const q = filters.query.trim().toLowerCase();
    return jobs.filter((j) => {
      if (q && !j.title.toLowerCase().includes(q)) return false;
      if (filters.department && j.department !== filters.department) return false;
      if (filters.workModel && j.workModel !== filters.workModel) return false;
      if (filters.location && j.location !== filters.location) return false;
      return true;
    });
  }, [jobs, filters]);

  return (
    <>
      <CareersHero openCount={jobs?.length ?? 0} />

      <section id="vagas" className="py-14 md:py-20">
        <div className="mx-auto max-w-[1100px] px-5 md:px-8 lg:px-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-2 rounded-pill border border-line bg-white px-3 py-1 text-xs font-medium text-ink-muted">
                Vagas abertas
              </span>
              <h2 className="mt-3 font-display text-3xl md:text-4xl font-semibold tracking-tight">
                Encontre seu próximo desafio
              </h2>
              <p className="mt-2 max-w-xl text-[15px] text-ink-muted">
                Cargos remotos, híbridos e presenciais — em times pequenos,
                autônomos e com bastante impacto no produto.
              </p>
            </div>
          </div>

          <div className="mt-8">
            <JobFilters
              value={filters}
              onChange={setFilters}
              departments={departments}
              locations={locations}
            />
          </div>

          <div className="mt-8">
            {!jobs ? (
              <LoadingState label="Carregando vagas..." />
            ) : filtered.length === 0 ? (
              <EmptyState
                icon={<Inbox size={20} />}
                title="Nenhuma vaga encontrada"
                description="Tente ajustar os filtros ou volte em breve — sempre temos novas oportunidades."
              />
            ) : (
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {filtered.map((job) => (
                  <JobCard key={job.id} job={job} />
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

    </>
  );
}
