"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  Briefcase,
  Calendar,
  Check,
  Clock,
  Copy,
  ExternalLink,
  FileText,
  Linkedin,
  Mail,
  MessageSquare,
  Phone,
  PhoneCall,
  Save,
  Send,
  Trash2,
  X,
} from "lucide-react";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { CandidateStatusBadge } from "@/components/ui/status-badge";
import { TagEditor } from "@/components/admin/tag-editor";
import { candidateStatusOptions } from "@/lib/labels";
import { applicationsService } from "@/lib/services/applicationsService";
import { stageStaleness, timeAgo } from "@/lib/format";
import { cn } from "@/lib/cn";
import type {
  Application,
  ApplicationTag,
  CandidateStatus,
  Job,
} from "@/types";

const stalenessStyles = {
  fresh: "bg-slate-100 text-slate-600",
  watch: "bg-orange-50 text-orange-700",
  stale: "bg-red-50 text-red-700",
};

export function CandidateDetailsModal({
  application,
  job,
  onClose,
  onUpdated,
}: {
  application: Application | null;
  job?: Job | null;
  onClose: () => void;
  onUpdated: (a: Application) => void;
}) {
  const [noteDraft, setNoteDraft] = useState("");
  const [submittingNote, setSubmittingNote] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);
  const [callSummaryDraft, setCallSummaryDraft] = useState("");
  const [savingCallSummary, setSavingCallSummary] = useState(false);
  const [callSummarySaved, setCallSummarySaved] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const previouslyFocused = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!application) return;
    setNoteDraft("");
    setEmailCopied(false);
    setCallSummaryDraft(application.callSummary ?? "");
    setCallSummarySaved(false);
    previouslyFocused.current = document.activeElement as HTMLElement;
    closeRef.current?.focus();

    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      previouslyFocused.current?.focus?.();
    };
  }, [application, onClose]);

  if (!application) return null;

  const appliedAt = new Date(application.createdAt).toLocaleString("pt-BR", {
    dateStyle: "medium",
    timeStyle: "short",
  });
  const initials = application.fullName
    .split(" ")
    .slice(0, 2)
    .map((s) => s[0])
    .join("")
    .toUpperCase();
  const staleness = stageStaleness(application.stageChangedAt);

  async function changeStatus(status: CandidateStatus) {
    if (!application) return;
    const updated = await applicationsService.updateStatus(application.id, status);
    onUpdated(updated);
  }

  async function changeTags(tags: ApplicationTag[]) {
    if (!application) return;
    const updated = await applicationsService.updateTags(application.id, tags);
    onUpdated(updated);
  }

  async function submitNote() {
    if (!application || !noteDraft.trim()) return;
    setSubmittingNote(true);
    try {
      const updated = await applicationsService.addNote(
        application.id,
        noteDraft.trim(),
        "Você (RH)",
      );
      onUpdated(updated);
      setNoteDraft("");
    } finally {
      setSubmittingNote(false);
    }
  }

  async function removeNote(noteId: string) {
    if (!application) return;
    const updated = await applicationsService.removeNote(application.id, noteId);
    onUpdated(updated);
  }

  async function saveCallSummary() {
    if (!application) return;
    setSavingCallSummary(true);
    try {
      const updated = await applicationsService.updateCallSummary(
        application.id,
        callSummaryDraft,
      );
      onUpdated(updated);
      setCallSummarySaved(true);
      setTimeout(() => setCallSummarySaved(false), 2000);
    } finally {
      setSavingCallSummary(false);
    }
  }

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(application?.email ?? "");
      setEmailCopied(true);
      setTimeout(() => setEmailCopied(false), 1800);
    } catch {
      // ignore
    }
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="candidate-modal-title"
      className="fixed inset-0 z-50 flex items-stretch justify-center md:items-center md:p-6 animate-fade-in"
    >
      <div
        className="absolute inset-0 bg-ink/55 backdrop-blur-[3px]"
        onClick={onClose}
        aria-hidden
      />

      <div
        className={cn(
          "relative z-10 flex w-full flex-col overflow-hidden bg-white shadow-card animate-fade-up",
          "h-full md:h-[min(720px,90vh)]",
          "md:max-w-[1080px] md:rounded-xl md:border md:border-line",
        )}
      >
        {/* HEADER */}
        <header className="flex items-start gap-4 border-b border-line bg-white px-5 md:px-7 py-4">
          <div className="flex min-w-0 flex-1 items-start gap-3.5">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-tint text-[14px] font-semibold text-brand-primary ring-4 ring-white">
              {initials}
            </span>
            <div className="min-w-0 flex-1">
              <h2
                id="candidate-modal-title"
                className="truncate font-display text-xl md:text-[22px] font-semibold tracking-tight"
              >
                {application.fullName}
              </h2>
              <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] text-ink-muted">
                {job && (
                  <Link
                    href={`/admin/carreiras/${job.id}/candidatos`}
                    className="inline-flex items-center gap-1.5 hover:text-ink"
                  >
                    <Briefcase size={13} />
                    <span className="truncate max-w-[260px]">{job.title}</span>
                  </Link>
                )}
                <span className="inline-flex items-center gap-1.5">
                  <Calendar size={13} />
                  Recebida em {appliedAt}
                </span>
              </div>
              <div className="mt-2 flex flex-wrap items-center gap-1.5">
                <CandidateStatusBadge status={application.status} />
                <span
                  className={cn(
                    "inline-flex items-center gap-1 rounded-pill px-2 py-0.5 text-[11px] font-medium",
                    stalenessStyles[staleness],
                  )}
                  title={`Mudou de etapa ${timeAgo(application.stageChangedAt)}`}
                >
                  <Clock size={11} />
                  Nessa etapa {timeAgo(application.stageChangedAt)}
                </span>
              </div>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-1">
            <a
              href={`mailto:${application.email}`}
              className="hidden md:inline-flex h-9 items-center gap-1.5 rounded-md border border-line bg-white px-3 text-[13px] font-medium text-ink hover:bg-surface-soft"
              title="Enviar e-mail"
            >
              <Mail size={14} />
              E-mail
            </a>
            <button
              type="button"
              onClick={copyEmail}
              className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-line bg-white text-ink-muted hover:bg-surface-soft hover:text-ink"
              title={emailCopied ? "E-mail copiado" : "Copiar e-mail"}
              aria-label="Copiar e-mail"
            >
              {emailCopied ? (
                <Check size={15} className="text-emerald-600" />
              ) : (
                <Copy size={15} />
              )}
            </button>
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-line bg-white text-ink-muted hover:bg-surface-soft hover:text-ink"
              aria-label="Fechar detalhes do candidato"
            >
              <X size={18} />
            </button>
          </div>
        </header>

        {/* BODY */}
        <div className="flex-1 overflow-y-auto bg-surface-soft/40">
          <div className="grid gap-5 px-5 py-5 md:px-7 md:py-6 lg:grid-cols-12 lg:gap-6">
            {/* MAIN — Call summary + Notes */}
            <section className="order-2 space-y-4 lg:order-1 lg:col-span-7">
              <SectionTitle icon={<PhoneCall size={14} />}>
                Resumo da call
              </SectionTitle>

              <div className="rounded-lg border border-line bg-white p-4">
                <Textarea
                  rows={5}
                  placeholder="Cole aqui o resumo da call de contratação — pode ser anotações próprias ou um resumo gerado por IA. Fica visível para o time de RH e para a gestão."
                  value={callSummaryDraft}
                  onChange={(e) => {
                    setCallSummaryDraft(e.target.value);
                    if (callSummarySaved) setCallSummarySaved(false);
                  }}
                  onKeyDown={(e) => {
                    if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
                      e.preventDefault();
                      saveCallSummary();
                    }
                  }}
                />
                <div className="mt-2 flex items-center justify-between gap-3">
                  <span className="text-[12px] text-ink-subtle">
                    {callSummarySaved ? (
                      <span className="inline-flex items-center gap-1 text-emerald-700">
                        <Check size={12} />
                        Resumo salvo
                      </span>
                    ) : (
                      <>
                        <kbd className="rounded border border-line bg-white px-1.5 py-0.5 font-mono text-[10px]">
                          ⌘
                        </kbd>{" "}
                        +{" "}
                        <kbd className="rounded border border-line bg-white px-1.5 py-0.5 font-mono text-[10px]">
                          Enter
                        </kbd>{" "}
                        para salvar
                      </>
                    )}
                  </span>
                  <Button
                    size="sm"
                    onClick={saveCallSummary}
                    loading={savingCallSummary}
                    disabled={
                      callSummaryDraft.trim() ===
                      (application.callSummary ?? "").trim()
                    }
                  >
                    <Save size={13} />
                    Salvar resumo
                  </Button>
                </div>
              </div>

              <SectionTitle
                icon={<MessageSquare size={14} />}
                count={application.notes.length}
              >
                Notas internas
              </SectionTitle>

              <div className="rounded-lg border border-line bg-white p-4">
                <Textarea
                  rows={3}
                  placeholder="Registre uma nota — visível apenas para o time de RH..."
                  value={noteDraft}
                  onChange={(e) => setNoteDraft(e.target.value)}
                  onKeyDown={(e) => {
                    if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
                      e.preventDefault();
                      submitNote();
                    }
                  }}
                />
                <div className="mt-2 flex items-center justify-between gap-3">
                  <span className="text-[12px] text-ink-subtle">
                    <kbd className="rounded border border-line bg-white px-1.5 py-0.5 font-mono text-[10px]">
                      ⌘
                    </kbd>{" "}
                    +{" "}
                    <kbd className="rounded border border-line bg-white px-1.5 py-0.5 font-mono text-[10px]">
                      Enter
                    </kbd>{" "}
                    para enviar
                  </span>
                  <Button
                    size="sm"
                    onClick={submitNote}
                    loading={submittingNote}
                    disabled={!noteDraft.trim()}
                  >
                    <Send size={13} />
                    Adicionar nota
                  </Button>
                </div>
              </div>

              {application.notes.length === 0 ? (
                <div className="flex items-center gap-3 rounded-lg border border-dashed border-line bg-white px-4 py-6 text-[13px] text-ink-muted">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-md bg-brand-tint text-brand-primary">
                    <MessageSquare size={15} />
                  </span>
                  <div>
                    <p className="font-medium text-ink">Nenhuma nota ainda</p>
                    <p className="text-[12px]">
                      Registre o feedback de entrevistas, decisões e contexto
                      importante sobre esse candidato.
                    </p>
                  </div>
                </div>
              ) : (
                <ol className="space-y-2.5">
                  {application.notes.map((n) => (
                    <li
                      key={n.id}
                      className="group rounded-lg border border-line bg-white p-4 transition-colors hover:border-brand-accent/40"
                    >
                      <p className="whitespace-pre-wrap text-[14px] leading-relaxed text-ink">
                        {n.content}
                      </p>
                      <div className="mt-2.5 flex items-center justify-between text-[12px] text-ink-subtle">
                        <span className="inline-flex items-center gap-1.5">
                          <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-surface-soft text-[10px] font-semibold uppercase text-ink-muted">
                            {(n.author ?? "?")
                              .split(" ")
                              .slice(0, 1)
                              .map((s) => s[0])
                              .join("")}
                          </span>
                          {n.author ?? "Anônimo"} · {timeAgo(n.createdAt)}
                        </span>
                        <button
                          type="button"
                          onClick={() => removeNote(n.id)}
                          className="opacity-0 group-hover:opacity-100 focus-visible:opacity-100 rounded-md p-1 text-ink-subtle hover:bg-surface-soft hover:text-danger transition-opacity"
                          aria-label="Remover nota"
                        >
                          <Trash2 size={12} />
                        </button>
                      </div>
                    </li>
                  ))}
                </ol>
              )}

              {application.message && (
                <>
                  <SectionTitle>Apresentação do candidato</SectionTitle>
                  <blockquote className="rounded-lg border border-line bg-white p-4 text-[14px] leading-relaxed text-ink-muted">
                    “{application.message}”
                  </blockquote>
                </>
              )}

              {application.customAnswers.length > 0 && (
                <>
                  <SectionTitle count={application.customAnswers.length}>
                    Respostas personalizadas
                  </SectionTitle>
                  <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {application.customAnswers.map((ans) => (
                      <li
                        key={ans.fieldId}
                        className="rounded-lg border border-line bg-white p-3.5"
                      >
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-ink-subtle">
                          {ans.label}
                        </p>
                        <p className="mt-1 break-words text-[14px] text-ink">
                          {Array.isArray(ans.value)
                            ? ans.value.join(", ")
                            : typeof ans.value === "boolean"
                              ? ans.value
                                ? "Sim"
                                : "Não"
                              : ans.value || "—"}
                        </p>
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </section>

            {/* SIDEBAR — Status, Tags, Contato, Currículo */}
            <aside className="order-1 space-y-4 lg:order-2 lg:col-span-5">
              <div className="rounded-lg border border-line bg-white p-4">
                <SectionTitle>Etapa do processo</SectionTitle>
                <div className="mt-2.5">
                  <Select
                    value={application.status}
                    onChange={(e) =>
                      changeStatus(e.target.value as CandidateStatus)
                    }
                  >
                    {candidateStatusOptions.map((o) => (
                      <option key={o.value} value={o.value}>
                        {o.label}
                      </option>
                    ))}
                  </Select>
                </div>
              </div>

              <div className="rounded-lg border border-line bg-white p-4">
                <SectionTitle>Tags</SectionTitle>
                <div className="mt-3">
                  <TagEditor value={application.tags} onChange={changeTags} />
                </div>
              </div>

              <div className="rounded-lg border border-line bg-white p-4">
                <SectionTitle>Contato</SectionTitle>
                <ul className="mt-3 space-y-2.5 text-[13.5px]">
                  <ContactRow icon={<Mail size={14} />} label="E-mail">
                    <a
                      href={`mailto:${application.email}`}
                      className="text-brand-primary hover:underline break-all"
                    >
                      {application.email}
                    </a>
                  </ContactRow>
                  <ContactRow icon={<Phone size={14} />} label="Telefone">
                    <a
                      href={`tel:${application.phone.replace(/\D/g, "")}`}
                      className="text-ink hover:text-brand-primary"
                    >
                      {application.phone}
                    </a>
                  </ContactRow>
                  {application.linkedin && (
                    <ContactRow
                      icon={<Linkedin size={14} />}
                      label="LinkedIn"
                    >
                      <a
                        href={application.linkedin}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-brand-primary hover:underline"
                      >
                        Abrir perfil
                        <ExternalLink size={11} />
                      </a>
                    </ContactRow>
                  )}
                  {application.portfolio && (
                    <ContactRow
                      icon={<ExternalLink size={14} />}
                      label="Portfólio"
                    >
                      <a
                        href={application.portfolio}
                        target="_blank"
                        rel="noreferrer"
                        className="text-brand-primary hover:underline break-all"
                      >
                        {application.portfolio}
                      </a>
                    </ContactRow>
                  )}
                </ul>
              </div>

              {application.resumeFileName && (
                <div className="rounded-lg border border-line bg-white p-4">
                  <SectionTitle>Currículo</SectionTitle>
                  <button
                    type="button"
                    onClick={() =>
                      alert(
                        "Download simulado. No back-end real, esse botão entregaria o arquivo do candidato.",
                      )
                    }
                    className="mt-3 flex w-full items-center gap-3 rounded-md border border-line bg-surface-soft p-3 text-left transition-colors hover:bg-white hover:border-brand-accent/40"
                  >
                    <span className="flex h-9 w-9 items-center justify-center rounded-md bg-brand-tint text-brand-primary">
                      <FileText size={16} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-[13px] font-medium text-ink">
                        {application.resumeFileName}
                      </span>
                      <span className="block text-[11px] text-ink-subtle">
                        Baixar (simulado)
                      </span>
                    </span>
                  </button>
                </div>
              )}
            </aside>
          </div>
        </div>
      </div>
    </div>
  );
}

function SectionTitle({
  children,
  icon,
  count,
}: {
  children: React.ReactNode;
  icon?: React.ReactNode;
  count?: number;
}) {
  return (
    <div className="flex items-center justify-between gap-2">
      <h3 className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-ink-subtle">
        {icon}
        {children}
      </h3>
      {typeof count === "number" && count > 0 && (
        <span className="inline-flex items-center rounded-pill bg-surface-soft px-2 py-0.5 text-[11px] font-medium text-ink-muted">
          {count}
        </span>
      )}
    </div>
  );
}

function ContactRow({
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
      <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-surface-soft text-ink-muted">
        {icon}
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-[11px] font-medium uppercase tracking-wider text-ink-subtle">
          {label}
        </p>
        <div className="text-ink">{children}</div>
      </div>
    </li>
  );
}
