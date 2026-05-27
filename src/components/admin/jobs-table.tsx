"use client";

import Link from "next/link";
import { Eye, Pause, Pencil, Play, Users } from "lucide-react";
import { JobStatusBadge } from "@/components/ui/status-badge";
import { contractTypeLabels, workModelLabels } from "@/lib/labels";
import type { Application, Job } from "@/types";

interface Props {
  jobs: Job[];
  applications: Application[];
  onTogglePublish: (job: Job) => void;
}

export function JobsTable({ jobs, applications, onTogglePublish }: Props) {
  function countFor(jobId: string) {
    return applications.filter((a) => a.jobId === jobId).length;
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-white shadow-sm">
      <div className="overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead className="bg-slate-50 text-left text-xs uppercase tracking-wider text-slate-500 border-b border-border">
            <tr>
              <th className="px-6 py-3.5 font-semibold">Vaga</th>
              <th className="px-6 py-3.5 font-semibold">Departamento</th>
              <th className="px-6 py-3.5 font-semibold">Modelo</th>
              <th className="px-6 py-3.5 font-semibold">Status</th>
              <th className="px-6 py-3.5 font-semibold">Candidaturas</th>
              <th className="px-6 py-3.5 font-semibold text-right">Ações</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {jobs.map((job) => (
              <tr
                key={job.id}
                className="group transition-colors hover:bg-slate-50"
              >
                <td className="px-6 py-4 align-top">
                  <Link
                    href={`/admin/carreiras/${job.id}/editar`}
                    className="font-semibold text-slate-800 hover:text-primary transition-colors"
                  >
                    {job.title}
                  </Link>
                  <p className="mt-0.5 text-xs text-slate-500">
                    {job.location} · {contractTypeLabels[job.contractType]}
                  </p>
                </td>
                <td className="px-6 py-4 align-top text-sm text-slate-600">
                  {job.department}
                </td>
                <td className="px-6 py-4 align-top text-sm text-slate-600">
                  {workModelLabels[job.workModel]}
                </td>
                <td className="px-6 py-4 align-top">
                  <JobStatusBadge status={job.status} />
                </td>
                <td className="px-6 py-4 align-top">
                  <span className="font-semibold text-slate-800">
                    {countFor(job.id)}
                  </span>
                </td>
                <td className="px-6 py-4 align-top">
                  <div className="flex items-center justify-end gap-1">
                    <Link
                      href={`/carreiras/${job.slug}`}
                      target="_blank"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100 hover:text-slate-800 transition-colors"
                      title="Visualizar página pública"
                      aria-label={`Visualizar página pública de ${job.title}`}
                    >
                      <Eye size={16} aria-hidden />
                    </Link>
                    <Link
                      href={`/admin/carreiras/${job.id}/editar`}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100 hover:text-slate-800 transition-colors"
                      title="Editar"
                      aria-label={`Editar vaga ${job.title}`}
                    >
                      <Pencil size={16} aria-hidden />
                    </Link>
                    <Link
                      href={`/admin/carreiras/${job.id}/candidatos`}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100 hover:text-slate-800 transition-colors"
                      title="Ver candidatos"
                      aria-label={`Ver candidatos de ${job.title}`}
                    >
                      <Users size={16} aria-hidden />
                    </Link>
                    {(job.status === "published" ||
                      job.status === "paused") && (
                      <button
                        type="button"
                        onClick={() => onTogglePublish(job)}
                        className="inline-flex h-9 w-9 items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100 hover:text-slate-800 transition-colors"
                        title={
                          job.status === "published"
                            ? "Pausar vaga"
                            : "Publicar vaga"
                        }
                        aria-label={
                          job.status === "published"
                            ? `Pausar vaga ${job.title}`
                            : `Publicar vaga ${job.title}`
                        }
                      >
                        {job.status === "published" ? (
                          <Pause size={16} aria-hidden />
                        ) : (
                          <Play size={16} aria-hidden />
                        )}
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
