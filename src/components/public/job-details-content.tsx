import Link from "next/link";
import {
  ArrowUpRight,
  Briefcase,
  Building2,
  Calendar,
  CheckCircle2,
  MapPin,
  Wallet,
} from "lucide-react";
import { contractTypeLabels, workModelLabels } from "@/lib/labels";
import type { Job } from "@/types";

export function JobDetailsContent({ job }: { job: Job }) {
  return (
    <section className="py-12 md:py-16">
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-10 px-5 md:px-8 lg:grid-cols-[1fr_320px] lg:px-10">
        <article className="space-y-10">
          <Block title="Sobre a vaga">
            <p className="text-base leading-relaxed text-slate-600">
              {job.description}
            </p>
          </Block>

          <Block title="O que você vai fazer">
            <BulletList items={job.responsibilities} />
          </Block>

          <Block title="O que esperamos de você">
            <BulletList items={job.requirements} />
          </Block>

          {job.niceToHave && job.niceToHave.length > 0 && (
            <Block title="Diferenciais">
              <BulletList items={job.niceToHave} />
            </Block>
          )}

          <Block title="Benefícios">
            <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {job.benefits.map((b) => (
                <li
                  key={b}
                  className="flex items-start gap-2 rounded-xl border border-border bg-white p-3 text-sm text-slate-700 shadow-sm"
                >
                  <CheckCircle2
                    size={16}
                    className="mt-0.5 shrink-0 text-emerald-500"
                    aria-hidden
                  />
                  {b}
                </li>
              ))}
            </ul>
          </Block>

          <div className="rounded-2xl border border-border bg-white p-6 shadow-sm">
            <h3 className="font-display text-xl font-bold tracking-tight text-slate-800">
              Pronto para se candidatar?
            </h3>
            <p className="mt-2 text-base text-slate-600">
              O processo é rápido — leva no máximo 5 minutos para preencher.
            </p>
            <Link
              href={`/carreiras/${job.slug}/candidatar`}
              className="mt-5 inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground hover:bg-blue-700 transition-colors shadow-sm"
            >
              Candidatar-se agora
              <ArrowUpRight size={16} aria-hidden />
            </Link>
          </div>
        </article>

        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-2xl border border-border bg-white p-6 shadow-sm">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Resumo da vaga
            </h4>
            <ul className="mt-4 space-y-4 text-sm">
              <SummaryRow icon={<Building2 size={15} />} label="Departamento">
                {job.department}
              </SummaryRow>
              <SummaryRow icon={<MapPin size={15} />} label="Localização">
                {job.location}
              </SummaryRow>
              <SummaryRow icon={<Briefcase size={15} />} label="Tipo de contrato">
                {contractTypeLabels[job.contractType]}
              </SummaryRow>
              <SummaryRow icon={<Calendar size={15} />} label="Modelo">
                {workModelLabels[job.workModel]}
              </SummaryRow>
              {job.salaryRange && (
                <SummaryRow icon={<Wallet size={15} />} label="Faixa salarial">
                  {job.salaryRange}
                </SummaryRow>
              )}
            </ul>
            <Link
              href={`/carreiras/${job.slug}/candidatar`}
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground hover:bg-blue-700 transition-colors shadow-sm"
            >
              Candidatar-se
              <ArrowUpRight size={16} aria-hidden />
            </Link>
          </div>
        </aside>
      </div>
    </section>
  );
}

function Block({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <h2 className="font-display text-2xl font-bold tracking-tight text-slate-800">
        {title}
      </h2>
      <div className="mt-4">{children}</div>
    </div>
  );
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2.5">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2.5 text-base">
          <span
            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
            aria-hidden
          />
          <span className="text-slate-600">{item}</span>
        </li>
      ))}
    </ul>
  );
}

function SummaryRow({
  icon,
  label,
  children,
}: {
  icon: React.ReactNode;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <li className="flex items-start gap-3">
      <span
        className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-primary"
        aria-hidden
      >
        {icon}
      </span>
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
          {label}
        </p>
        <p className="text-sm text-slate-700 font-medium">{children}</p>
      </div>
    </li>
  );
}
