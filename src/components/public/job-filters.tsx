"use client";

import { Search, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { workModelOptions } from "@/lib/labels";

export interface JobFiltersValue {
  query: string;
  department: string;
  workModel: string;
  location: string;
}

export function JobFilters({
  value,
  onChange,
  departments,
  locations,
}: {
  value: JobFiltersValue;
  onChange: (next: JobFiltersValue) => void;
  departments: string[];
  locations: string[];
}) {
  const active =
    value.query !== "" ||
    value.department !== "" ||
    value.workModel !== "" ||
    value.location !== "";

  return (
    <div className="rounded-2xl border border-border bg-white p-5 shadow-sm">
      <div className="grid grid-cols-1 gap-3 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div className="relative">
          <Search
            size={16}
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
            aria-hidden
          />
          <Input
            type="search"
            placeholder="Buscar por título da vaga"
            value={value.query}
            onChange={(e) => onChange({ ...value, query: e.target.value })}
            className="pl-10"
            aria-label="Buscar vagas"
          />
        </div>
        <Select
          value={value.department}
          onChange={(e) => onChange({ ...value, department: e.target.value })}
          aria-label="Filtrar por área"
        >
          <option value="">Todas as áreas</option>
          {departments.map((d) => (
            <option key={d} value={d}>
              {d}
            </option>
          ))}
        </Select>
        <Select
          value={value.workModel}
          onChange={(e) => onChange({ ...value, workModel: e.target.value })}
          aria-label="Filtrar por modelo"
        >
          <option value="">Todos os modelos</option>
          {workModelOptions.map((m) => (
            <option key={m.value} value={m.value}>
              {m.label}
            </option>
          ))}
        </Select>
        <Select
          value={value.location}
          onChange={(e) => onChange({ ...value, location: e.target.value })}
          aria-label="Filtrar por localização"
        >
          <option value="">Todas as localizações</option>
          {locations.map((l) => (
            <option key={l} value={l}>
              {l}
            </option>
          ))}
        </Select>
      </div>
      {active && (
        <div className="mt-3 flex justify-end">
          <button
            type="button"
            onClick={() =>
              onChange({ query: "", department: "", workModel: "", location: "" })
            }
            className="inline-flex h-9 items-center gap-1.5 rounded-xl px-3 text-sm font-semibold text-slate-500 hover:bg-slate-100 hover:text-slate-800 transition-colors"
          >
            <X size={14} aria-hidden />
            Limpar filtros
          </button>
        </div>
      )}
    </div>
  );
}
