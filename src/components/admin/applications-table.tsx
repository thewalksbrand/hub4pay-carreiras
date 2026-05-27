"use client";

import { Eye, FileText, Mail, Phone } from "lucide-react";
import { CandidateStatusBadge } from "@/components/ui/status-badge";
import type { Application } from "@/types";

function formatDate(iso: string) {
  try {
    return new Date(iso).toLocaleDateString("pt-BR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });
  } catch {
    return iso;
  }
}

export function ApplicationsTable({
  applications,
  onOpen,
}: {
  applications: Application[];
  onOpen: (a: Application) => void;
}) {
  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-white shadow-sm">
      <div className="overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead className="bg-slate-50 text-left text-xs uppercase tracking-wider text-slate-500 border-b border-border">
            <tr>
              <th className="px-6 py-3.5 font-semibold">Candidato</th>
              <th className="px-6 py-3.5 font-semibold">Contato</th>
              <th className="px-6 py-3.5 font-semibold">Status</th>
              <th className="px-6 py-3.5 font-semibold">Recebida em</th>
              <th className="px-6 py-3.5 font-semibold text-right">Ações</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {applications.map((a) => (
              <tr
                key={a.id}
                tabIndex={0}
                role="button"
                aria-label={`Abrir detalhes de ${a.fullName}`}
                className="group cursor-pointer transition-colors hover:bg-slate-50 focus-visible:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset"
                onClick={() => onOpen(a)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    onOpen(a);
                  }
                }}
              >
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-50 text-xs font-semibold text-blue-700">
                      {a.fullName
                        .split(" ")
                        .slice(0, 2)
                        .map((s) => s[0])
                        .join("")
                        .toUpperCase()}
                    </span>
                    <div>
                      <p className="font-semibold text-slate-800">
                        {a.fullName}
                      </p>
                      {a.resumeFileName && (
                        <p className="mt-0.5 inline-flex items-center gap-1 text-xs text-slate-500">
                          <FileText size={12} aria-hidden /> {a.resumeFileName}
                        </p>
                      )}
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 text-sm text-slate-600">
                  <div className="flex flex-col gap-1">
                    <span className="inline-flex items-center gap-1.5">
                      <Mail size={12} aria-hidden /> {a.email}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Phone size={12} aria-hidden /> {a.phone}
                    </span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <CandidateStatusBadge status={a.status} />
                </td>
                <td className="px-6 py-4 text-sm text-slate-600">
                  {formatDate(a.createdAt)}
                </td>
                <td className="px-6 py-4">
                  <div className="flex justify-end">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onOpen(a);
                      }}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-white px-3 py-1.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
                    >
                      <Eye size={14} aria-hidden />
                      Ver detalhes
                    </button>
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
