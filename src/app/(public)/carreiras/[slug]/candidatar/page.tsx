"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, CheckCircle2, Sparkles } from "lucide-react";
import { ApplicationForm } from "@/components/public/application-form";
import { LoadingState } from "@/components/ui/loading-state";
import { EmptyState } from "@/components/ui/empty-state";
import { Button } from "@/components/ui/button";
import { applicationsService } from "@/lib/services/applicationsService";
import { jobsService } from "@/lib/services/jobsService";
import { useToast } from "@/components/ui/toast";
import type { Job } from "@/types";

export default function ApplyPage() {
  const params = useParams<{ slug: string }>();
  const [job, setJob] = useState<Job | null | undefined>(undefined);
  const [success, setSuccess] = useState(false);
  const toast = useToast();

  useEffect(() => {
    let mounted = true;
    jobsService.getBySlug(params.slug).then((data) => {
      if (mounted) setJob(data);
    });
    return () => {
      mounted = false;
    };
  }, [params.slug]);

  if (job === undefined) return <LoadingState label="Carregando vaga..." />;

  if (!job || job.status !== "published") {
    return (
      <div className="container-page py-20">
        <EmptyState
          title="Candidaturas indisponíveis"
          description="Essa vaga não está mais aceitando candidaturas."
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

  if (success) {
    return (
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-2xl px-5 md:px-8 lg:px-10">
          <div className="rounded-lg border border-line bg-white p-8 md:p-10 text-center shadow-soft">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
              <CheckCircle2 size={28} />
            </div>
            <h1 className="mt-5 font-display text-3xl font-semibold tracking-tight">
              Candidatura enviada!
            </h1>
            <p className="mt-3 text-[15px] text-ink-muted">
              Obrigado pelo interesse na vaga de{" "}
              <strong className="text-ink">{job.title}</strong>. Nosso time de
              RH vai analisar seu perfil e, caso faça match com o que estamos
              buscando, entraremos em contato pelo e-mail informado.
            </p>
            <div className="mt-7 flex flex-col items-stretch gap-2 sm:flex-row sm:justify-center">
              <Link
                href="/carreiras"
                className="inline-flex items-center justify-center gap-2 rounded-md bg-brand-primary px-5 py-3 text-[15px] font-medium text-white hover:bg-brand-strong transition-colors"
              >
                Ver outras vagas
              </Link>
              <Link
                href="https://hub4pay.io"
                className="inline-flex items-center justify-center gap-2 rounded-sm px-5 py-3 text-[15px] font-medium text-ink hover:bg-surface-soft transition-colors"
              >
                Conhecer a Hub4Pay
              </Link>
            </div>
            <p className="mt-6 inline-flex items-center gap-1.5 text-[12px] text-ink-subtle">
              <Sparkles size={12} className="text-brand-accent" />
              Acompanhamos cada candidatura com carinho.
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-10 md:py-14">
      <div className="mx-auto max-w-3xl px-5 md:px-8 lg:px-10">
        <Link
          href={`/carreiras/${job.slug}`}
          className="inline-flex items-center gap-1.5 text-sm text-ink-muted hover:text-ink"
        >
          <ArrowLeft size={14} />
          Voltar para a vaga
        </Link>
        <h1 className="mt-4 font-display text-3xl md:text-4xl font-semibold tracking-tight">
          Candidatar-se a{" "}
          <span className="text-brand-accent">{job.title}</span>
        </h1>
        <p className="mt-2 text-[15px] text-ink-muted">
          Preencha o formulário abaixo. O processo leva no máximo 5 minutos.
        </p>

        <div className="mt-8">
          <ApplicationForm
            job={job}
            onSubmitted={async (input) => {
              try {
                await applicationsService.create(job.id, input);
                toast.success("Candidatura enviada", "Recebemos suas informações com sucesso.");
                setSuccess(true);
                if (typeof window !== "undefined")
                  window.scrollTo({ top: 0, behavior: "smooth" });
              } catch {
                toast.error(
                  "Erro ao enviar",
                  "Tente novamente em alguns instantes.",
                );
              }
            }}
          />
        </div>
      </div>
    </section>
  );
}
