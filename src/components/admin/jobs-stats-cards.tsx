import { CheckCircle2, FileEdit, PauseCircle, UserSquare2 } from "lucide-react";

interface Stats {
  published: number;
  drafts: number;
  applications: number;
  paused: number;
}

export function JobsStatsCards({ stats }: { stats: Stats }) {
  const cards = [
    {
      label: "Vagas publicadas",
      value: stats.published,
      icon: <CheckCircle2 size={20} />,
      tone: "bg-emerald-50 text-emerald-600",
    },
    {
      label: "Em rascunho",
      value: stats.drafts,
      icon: <FileEdit size={20} />,
      tone: "bg-blue-50 text-blue-600",
    },
    {
      label: "Candidaturas",
      value: stats.applications,
      icon: <UserSquare2 size={20} />,
      tone: "bg-purple-50 text-purple-600",
    },
    {
      label: "Pausadas",
      value: stats.paused,
      icon: <PauseCircle size={20} />,
      tone: "bg-orange-50 text-orange-600",
    },
  ];

  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
      {cards.map((c) => (
        <div
          key={c.label}
          className="rounded-2xl border border-border bg-white shadow-sm p-6"
        >
          <div className="flex items-start justify-between">
            <p className="text-sm font-medium text-slate-500">{c.label}</p>
            <span
              className={`flex h-12 w-12 items-center justify-center rounded-xl ${c.tone}`}
              aria-hidden
            >
              {c.icon}
            </span>
          </div>
          <p className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-800">
            {c.value}
          </p>
        </div>
      ))}
    </div>
  );
}
