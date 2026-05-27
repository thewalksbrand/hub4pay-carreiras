"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  Check,
  ChevronDown,
  Inbox,
  Search,
  Tag as TagIcon,
  X,
} from "lucide-react";
import { AdminHeader } from "@/components/admin/admin-header";
import { PipelineColumn } from "@/components/admin/pipeline-column";
import { PipelineCard } from "@/components/admin/pipeline-card";
import { CandidateDetailsModal } from "@/components/admin/candidate-details-modal";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { LoadingState } from "@/components/ui/loading-state";
import { TagPill } from "@/components/ui/tag-pill";
import { cn } from "@/lib/cn";
import { applicationsService } from "@/lib/services/applicationsService";
import { jobsService } from "@/lib/services/jobsService";
import { useToast } from "@/components/ui/toast";
import { useDbVersion } from "@/lib/hooks/useDbSync";
import { candidateStatusLabels } from "@/lib/labels";
import type {
  Application,
  ApplicationTag,
  CandidateStatus,
  Job,
} from "@/types";

const STAGES: CandidateStatus[] = [
  "new",
  "reviewing",
  "interview",
  "leadership_approval",
  "approved",
  "rejected",
];

export default function PipelinePage() {
  const [applications, setApplications] = useState<Application[] | null>(null);
  const [jobs, setJobs] = useState<Job[]>([]);
  const [query, setQuery] = useState("");
  const [jobFilter, setJobFilter] = useState<string>("");
  const [tagFilters, setTagFilters] = useState<string[]>([]);
  const [untaggedOnly, setUntaggedOnly] = useState(false);
  const [tagsOpen, setTagsOpen] = useState(false);
  const [tagSearch, setTagSearch] = useState("");
  const tagPopoverRef = useRef<HTMLDivElement>(null);
  const [selected, setSelected] = useState<Application | null>(null);
  const [draggingId, setDraggingId] = useState<string | null>(null);

  useEffect(() => {
    if (!tagsOpen) return;
    function onClick(e: MouseEvent) {
      if (
        tagPopoverRef.current &&
        !tagPopoverRef.current.contains(e.target as Node)
      ) {
        setTagsOpen(false);
      }
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setTagsOpen(false);
    }
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [tagsOpen]);
  const dbVersion = useDbVersion();
  const toast = useToast();

  useEffect(() => {
    let mounted = true;
    setApplications(null);
    Promise.all([
      applicationsService.getAll(),
      jobsService.getAllAdmin(),
    ]).then(([apps, js]) => {
      if (!mounted) return;
      setApplications(apps);
      setJobs(js);
    });
    return () => {
      mounted = false;
    };
  }, [dbVersion]);

  const jobsById = useMemo(() => {
    const map = new Map<string, Job>();
    jobs.forEach((j) => map.set(j.id, j));
    return map;
  }, [jobs]);

  const tagOptions = useMemo(() => {
    const map = new Map<string, { tag: ApplicationTag; count: number }>();
    (applications ?? []).forEach((a) => {
      a.tags.forEach((t) => {
        const key = t.label.toLowerCase();
        const existing = map.get(key);
        if (existing) existing.count += 1;
        else map.set(key, { tag: t, count: 1 });
      });
    });
    return Array.from(map.values()).sort((a, b) => b.count - a.count);
  }, [applications]);

  const untaggedCount = useMemo(
    () => (applications ?? []).filter((a) => a.tags.length === 0).length,
    [applications],
  );

  const filtered = useMemo(() => {
    if (!applications) return [];
    const q = query.trim().toLowerCase();
    const tagSet = new Set(tagFilters);
    return applications.filter((a) => {
      if (jobFilter && a.jobId !== jobFilter) return false;
      if (untaggedOnly && a.tags.length !== 0) return false;
      if (tagSet.size > 0 && !untaggedOnly) {
        const labels = a.tags.map((t) => t.label.toLowerCase());
        if (!labels.some((l) => tagSet.has(l))) return false;
      }
      if (q) {
        const job = jobsById.get(a.jobId);
        const haystack = [
          a.fullName,
          a.email,
          job?.title ?? "",
          ...a.tags.map((t) => t.label),
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [applications, query, jobFilter, tagFilters, untaggedOnly, jobsById]);

  const filtersActive =
    query.length > 0 ||
    jobFilter !== "" ||
    tagFilters.length > 0 ||
    untaggedOnly;

  function toggleTag(label: string) {
    const key = label.toLowerCase();
    setUntaggedOnly(false);
    setTagFilters((prev) =>
      prev.includes(key) ? prev.filter((t) => t !== key) : [...prev, key],
    );
  }

  function clearFilters() {
    setQuery("");
    setJobFilter("");
    setTagFilters([]);
    setUntaggedOnly(false);
  }

  const totals = useMemo(() => {
    const list = applications ?? [];
    return STAGES.reduce<Record<CandidateStatus, number>>(
      (acc, s) => {
        acc[s] = list.filter((a) => a.status === s).length;
        return acc;
      },
      {
        new: 0,
        reviewing: 0,
        interview: 0,
        leadership_approval: 0,
        approved: 0,
        rejected: 0,
      },
    );
  }, [applications]);

  async function handleDrop(applicationId: string, status: CandidateStatus) {
    if (!applications) return;
    const current = applications.find((a) => a.id === applicationId);
    if (!current || current.status === status) return;

    setApplications((prev) =>
      prev
        ? prev.map((a) =>
            a.id === applicationId
              ? {
                  ...a,
                  status,
                  stageChangedAt: new Date().toISOString(),
                }
              : a,
          )
        : prev,
    );

    try {
      const updated = await applicationsService.updateStatus(
        applicationId,
        status,
      );
      setApplications((prev) =>
        prev ? prev.map((a) => (a.id === updated.id ? updated : a)) : prev,
      );
      toast.success(
        `${current.fullName.split(" ")[0]} → ${candidateStatusLabels[status]}`,
        "Etapa atualizada com sucesso.",
      );
    } catch {
      setApplications((prev) =>
        prev ? prev.map((a) => (a.id === applicationId ? current : a)) : prev,
      );
      toast.error("Não foi possível atualizar a etapa", "Tente novamente.");
    }
  }

  return (
    <>
      <AdminHeader
        title="Pipeline de candidatos"
        description="Visão consolidada de todas as candidaturas, organizadas por etapa do processo."
        breadcrumbs={[
          { label: "Vagas", href: "/admin/carreiras" },
          { label: "Pipeline" },
        ]}
      />
      <div className="flex flex-1 flex-col px-5 md:px-8 py-6 space-y-4 min-w-0 overflow-x-hidden">
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative min-w-[260px] flex-1">
            <Search
              size={16}
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink-subtle"
            />
            <Input
              className="pl-9"
              type="search"
              aria-label="Buscar candidatos"
              placeholder="Buscar por nome, e-mail, vaga ou tag..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          <div className="w-[220px]">
            <Select
              value={jobFilter}
              onChange={(e) => setJobFilter(e.target.value)}
              aria-label="Filtrar por vaga"
            >
              <option value="">Todas as vagas</option>
              {jobs.map((j) => (
                <option key={j.id} value={j.id}>
                  {j.title}
                </option>
              ))}
            </Select>
          </div>

          <div ref={tagPopoverRef} className="relative">
            <button
              type="button"
              onClick={() => setTagsOpen((v) => !v)}
              className={cn(
                "inline-flex h-12 items-center gap-2 rounded-sm border bg-white px-3.5 text-[14px] font-medium transition-colors min-w-[180px]",
                tagsOpen
                  ? "border-brand-accent shadow-focus"
                  : "border-line hover:bg-surface-soft",
                (tagFilters.length > 0 || untaggedOnly) && "text-ink",
              )}
              aria-haspopup="listbox"
              aria-expanded={tagsOpen}
            >
              <TagIcon size={14} className="text-ink-subtle" />
              <span className="flex-1 text-left">
                {untaggedOnly
                  ? "Sem tags"
                  : tagFilters.length === 0
                    ? "Filtrar por tag"
                    : `${tagFilters.length} ${tagFilters.length === 1 ? "tag" : "tags"}`}
              </span>
              {(tagFilters.length > 0 || untaggedOnly) && (
                <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-pill bg-brand-tint px-1.5 text-[11px] font-semibold text-brand-primary">
                  {untaggedOnly ? 1 : tagFilters.length}
                </span>
              )}
              <ChevronDown
                size={14}
                className={cn(
                  "text-ink-subtle transition-transform",
                  tagsOpen && "rotate-180",
                )}
              />
            </button>

            {tagsOpen && (
              <div className="absolute left-0 sm:left-auto sm:right-0 top-[calc(100%+6px)] z-30 w-[min(320px,calc(100vw-2.5rem))] overflow-hidden rounded-lg border border-line bg-white shadow-card animate-fade-up">
                {(tagOptions.length > 5 || untaggedCount > 0) && (
                  <div className="border-b border-line p-2">
                    <div className="relative">
                      <Search
                        size={13}
                        className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-ink-subtle"
                      />
                      <input
                        value={tagSearch}
                        onChange={(e) => setTagSearch(e.target.value)}
                        placeholder="Buscar tag..."
                        className="w-full rounded-sm border border-line bg-surface-soft px-2.5 py-1.5 pl-7 text-[13px] focus:border-brand-accent focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>
                )}

                <div className="max-h-[280px] overflow-y-auto p-1.5">
                  {untaggedCount > 0 && (
                    <button
                      type="button"
                      onClick={() => {
                        setTagFilters([]);
                        setUntaggedOnly((v) => !v);
                      }}
                      className={cn(
                        "flex w-full items-center gap-2.5 rounded-md px-2.5 py-2 text-[13px] transition-colors",
                        untaggedOnly
                          ? "bg-ink/5 text-ink"
                          : "hover:bg-surface-soft",
                      )}
                    >
                      <span
                        className={cn(
                          "flex h-4 w-4 shrink-0 items-center justify-center rounded-[4px] border transition-colors",
                          untaggedOnly
                            ? "border-ink bg-ink text-white"
                            : "border-line bg-white",
                        )}
                      >
                        {untaggedOnly && <Check size={11} strokeWidth={3} />}
                      </span>
                      <span className="flex-1 text-left font-medium">
                        Sem tags
                      </span>
                      <span className="text-[11px] text-ink-subtle">
                        {untaggedCount}
                      </span>
                    </button>
                  )}

                  {untaggedCount > 0 && tagOptions.length > 0 && (
                    <div className="my-1 border-t border-line" />
                  )}

                  {tagOptions
                    .filter(({ tag }) =>
                      tagSearch
                        ? tag.label
                            .toLowerCase()
                            .includes(tagSearch.toLowerCase())
                        : true,
                    )
                    .map(({ tag, count }) => {
                      const key = tag.label.toLowerCase();
                      const active = tagFilters.includes(key);
                      return (
                        <button
                          key={key}
                          type="button"
                          onClick={() => toggleTag(tag.label)}
                          className={cn(
                            "flex w-full items-center gap-2.5 rounded-md px-2.5 py-2 text-[13px] transition-colors",
                            active
                              ? "bg-brand-tint/60"
                              : "hover:bg-surface-soft",
                          )}
                        >
                          <span
                            className={cn(
                              "flex h-4 w-4 shrink-0 items-center justify-center rounded-[4px] border transition-colors",
                              active
                                ? "border-brand-primary bg-brand-primary text-white"
                                : "border-line bg-white",
                            )}
                          >
                            {active && <Check size={11} strokeWidth={3} />}
                          </span>
                          <span className="min-w-0 flex-1 text-left">
                            <TagPill tag={tag} size="sm" />
                          </span>
                          <span className="text-[11px] text-ink-subtle">
                            {count}
                          </span>
                        </button>
                      );
                    })}

                  {tagOptions.length === 0 && untaggedCount === 0 && (
                    <p className="px-2.5 py-6 text-center text-[13px] text-ink-subtle">
                      Nenhuma tag criada ainda.
                    </p>
                  )}

                  {tagSearch &&
                    tagOptions.filter(({ tag }) =>
                      tag.label
                        .toLowerCase()
                        .includes(tagSearch.toLowerCase()),
                    ).length === 0 && (
                      <p className="px-2.5 py-6 text-center text-[13px] text-ink-subtle">
                        Nenhuma tag encontrada para “{tagSearch}”.
                      </p>
                    )}
                </div>

                {(tagFilters.length > 0 || untaggedOnly) && (
                  <div className="border-t border-line bg-surface-soft/50 px-2 py-1.5">
                    <button
                      type="button"
                      onClick={() => {
                        setTagFilters([]);
                        setUntaggedOnly(false);
                      }}
                      className="flex w-full items-center justify-center gap-1.5 rounded-md px-2.5 py-1.5 text-[12px] font-medium text-ink-muted hover:bg-white hover:text-ink"
                    >
                      <X size={12} />
                      Limpar tags selecionadas
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

          {filtersActive && (
            <button
              type="button"
              onClick={clearFilters}
              className="inline-flex h-9 items-center gap-1.5 rounded-sm px-3 text-[13px] font-medium text-ink-muted hover:bg-surface-soft hover:text-ink"
            >
              <X size={13} />
              Limpar filtros
            </button>
          )}
        </div>

        {applications === null ? (
          <LoadingState />
        ) : (
          <div className="flex-1 min-w-0">
            <div className="grid h-full gap-3 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-6">
              {STAGES.map((status) => {
                const items = filtered.filter((a) => a.status === status);
                return (
                  <PipelineColumn
                    key={status}
                    status={status}
                    count={items.length}
                    totalCount={totals[status]}
                    onDrop={(id) => handleDrop(id, status)}
                  >
                    {items.length === 0 ? (
                      <div className="flex flex-1 flex-col items-center justify-center rounded-md border border-dashed border-line/70 px-3 py-8 text-center">
                        <Inbox size={16} className="text-ink-subtle" />
                        <p className="mt-2 text-[12px] text-ink-subtle">
                          Solte um card aqui
                        </p>
                      </div>
                    ) : (
                      items.map((app) => (
                        <PipelineCard
                          key={app.id}
                          application={app}
                          job={jobsById.get(app.jobId)}
                          onOpen={setSelected}
                          onDragStart={() => setDraggingId(app.id)}
                          onDragEnd={() => setDraggingId(null)}
                          isDragging={draggingId === app.id}
                        />
                      ))
                    )}
                  </PipelineColumn>
                );
              })}
            </div>
          </div>
        )}
      </div>

      <CandidateDetailsModal
        application={selected}
        job={selected ? jobsById.get(selected.jobId) ?? null : null}
        onClose={() => setSelected(null)}
        onUpdated={(updated) => {
          setApplications((prev) =>
            prev ? prev.map((a) => (a.id === updated.id ? updated : a)) : prev,
          );
          setSelected(updated);
        }}
      />
    </>
  );
}
