import { Sparkles } from "lucide-react";

export function CareersHero({ openCount }: { openCount: number }) {
  return (
    <section className="relative overflow-hidden border-b border-border bg-white">
      <div className="absolute inset-0 -z-10">
        <div className="dot-grid absolute right-0 top-12 h-64 w-72 opacity-70" />
        <div className="hatch absolute -left-20 bottom-0 h-40 w-72" />
      </div>
      <div className="mx-auto max-w-[1200px] px-5 md:px-8 lg:px-10 py-16 md:py-24">
        <div className="inline-flex items-center gap-2 rounded-full border border-border bg-white px-4 py-1.5 text-sm font-semibold text-slate-700 shadow-sm">
          <Sparkles size={14} className="text-primary" aria-hidden />
          Estamos contratando · {openCount}{" "}
          {openCount === 1 ? "vaga aberta" : "vagas abertas"}
        </div>
        <h1 className="mt-6 max-w-3xl font-display text-4xl md:text-[56px] leading-[1.05] font-bold tracking-tight text-balance text-slate-900">
          Construa o futuro dos pagamentos das{" "}
          <span className="highlight-accent">agências brasileiras</span> com a
          gente.
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-600">
          A Hub4Pay é a fintech que organiza splits, repasses e cobrança para o
          mercado de marketing. Trabalhamos com autonomia, transparência radical
          e foco em resolver problemas reais — junto com agências de norte a sul
          do país.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a
            href="#vagas"
            className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground hover:bg-blue-700 transition-colors shadow-sm"
          >
            Ver vagas abertas
          </a>
          <a
            href="https://hub4pay.io/agencias-marketing"
            className="inline-flex items-center gap-2 rounded-xl border border-border bg-white px-5 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
          >
            Conhecer a Hub4Pay
          </a>
        </div>
      </div>
    </section>
  );
}
