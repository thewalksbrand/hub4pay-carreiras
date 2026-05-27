"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { JobDetailsHeader } from "@/components/public/job-details-header";
import { JobDetailsContent } from "@/components/public/job-details-content";
import { LoadingState } from "@/components/ui/loading-state";
import { EmptyState } from "@/components/ui/empty-state";
import { jobsService } from "@/lib/services/jobsService";
import { useDbVersion } from "@/lib/hooks/useDbSync";
import type { Job } from "@/types";

export default function JobDetailsPage() {
  const params = useParams<{ slug: string }>();
  const [job, setJob] = useState<Job | null | undefined>(undefined);
  const dbVersion = useDbVersion();

  useEffect(() => {
    let mounted = true;
    setJob(undefined);
    jobsService.getBySlug(params.slug).then((data) => {
      if (mounted) setJob(data);
    });
    return () => {
      mounted = false;
    };
  }, [params.slug, dbVersion]);

  if (job === undefined) {
    return <LoadingState label="Carregando vaga..." />;
  }

  if (!job || job.status !== "published") {
    return (
      <div className="container-page py-20">
        <EmptyState
          title="Vaga não encontrada ou indisponível"
          description="Essa vaga pode ter sido pausada ou encerrada. Veja outras oportunidades abertas."
          action={
            <Link
              href="/carreiras"
              className="inline-flex items-center gap-2 rounded-md bg-brand-primary px-5 py-2.5 text-sm font-medium text-white hover:bg-brand-strong transition-colors"
            >
              Ver vagas abertas
            </Link>
          }
        />
      </div>
    );
  }

  return (
    <>
      <JobDetailsHeader job={job} />
      <JobDetailsContent job={job} />
    </>
  );
}
