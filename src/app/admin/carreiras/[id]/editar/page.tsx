"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { AdminHeader } from "@/components/admin/admin-header";
import { JobForm } from "@/components/admin/job-form";
import { LoadingState } from "@/components/ui/loading-state";
import { EmptyState } from "@/components/ui/empty-state";
import { jobsService } from "@/lib/services/jobsService";
import type { Job } from "@/types";

export default function EditarVagaPage() {
  const params = useParams<{ id: string }>();
  const [job, setJob] = useState<Job | null | undefined>(undefined);

  useEffect(() => {
    jobsService.getById(params.id).then((data) => setJob(data));
  }, [params.id]);

  return (
    <>
      <AdminHeader
        title={job?.title ? `Editar: ${job.title}` : "Editar vaga"}
        description="Atualize informações, status ou os campos personalizados da vaga."
        breadcrumbs={[
          { label: "Vagas", href: "/admin/carreiras" },
          { label: "Editar" },
        ]}
      />
      <div className="flex-1 px-5 md:px-8 py-6">
        {job === undefined ? (
          <LoadingState />
        ) : job === null ? (
          <EmptyState
            title="Vaga não encontrada"
            description="A vaga pode ter sido removida."
            action={
              <Link
                href="/admin/carreiras"
                className="inline-flex items-center gap-2 rounded-md bg-brand-primary px-5 py-2.5 text-sm font-medium text-white hover:bg-brand-strong"
              >
                Voltar para vagas
              </Link>
            }
          />
        ) : (
          <JobForm job={job} />
        )}
      </div>
    </>
  );
}
