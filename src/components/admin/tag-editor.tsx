"use client";

import { useEffect, useRef, useState } from "react";
import { Plus, Tags } from "lucide-react";
import { cn } from "@/lib/cn";
import { TAG_COLORS, type ApplicationTag, type TagColor } from "@/types";
import { TagPill, dotStyles } from "@/components/ui/tag-pill";

const SUGGESTIONS: ApplicationTag[] = [
  { id: "sug_top", label: "Top performer", color: "violet" },
  { id: "sug_match", label: "Match cultural", color: "emerald" },
  { id: "sug_recontatar", label: "Recontatar em 6m", color: "slate" },
  { id: "sug_indicacao", label: "Indicação", color: "blue" },
  { id: "sug_oferta", label: "Oferta enviada", color: "emerald" },
  { id: "sug_atencao", label: "Atenção", color: "amber" },
];

export function TagEditor({
  value,
  onChange,
}: {
  value: ApplicationTag[];
  onChange: (next: ApplicationTag[]) => void;
}) {
  const [open, setOpen] = useState(false);
  const [label, setLabel] = useState("");
  const [color, setColor] = useState<TagColor>("blue");
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    function onClick(e: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, [open]);

  function add(tag: Omit<ApplicationTag, "id">) {
    const exists = value.some(
      (t) => t.label.toLowerCase() === tag.label.toLowerCase(),
    );
    if (exists) return;
    onChange([
      ...value,
      { ...tag, id: `t_${Date.now().toString(36)}` },
    ]);
  }

  function remove(id: string) {
    onChange(value.filter((t) => t.id !== id));
  }

  return (
    <div ref={containerRef} className="relative">
      <div className="flex flex-wrap items-center gap-1.5">
        {value.map((tag) => (
          <TagPill key={tag.id} tag={tag} onRemove={() => remove(tag.id)} />
        ))}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="inline-flex items-center gap-1.5 rounded-pill border border-dashed border-line bg-white px-2.5 py-1 text-[12px] font-medium text-ink-muted hover:border-brand-accent hover:text-brand-primary"
        >
          <Tags size={12} />
          {value.length === 0 ? "Adicionar tags" : "Adicionar"}
        </button>
      </div>

      {open && (
        <div className="absolute left-0 top-[calc(100%+6px)] z-20 w-[300px] rounded-lg border border-line bg-white p-3 shadow-card animate-fade-up">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-ink-subtle">
            Sugestões
          </p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {SUGGESTIONS.filter(
              (s) =>
                !value.some(
                  (v) => v.label.toLowerCase() === s.label.toLowerCase(),
                ),
            ).map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() =>
                  add({ label: s.label, color: s.color })
                }
                className="hover:opacity-90"
              >
                <TagPill tag={s} size="sm" />
              </button>
            ))}
          </div>

          <div className="my-3 border-t border-line" />

          <p className="text-[11px] font-semibold uppercase tracking-wider text-ink-subtle">
            Tag personalizada
          </p>
          <div className="mt-2 flex items-center gap-2">
            <input
              value={label}
              onChange={(e) => setLabel(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  if (label.trim()) {
                    add({ label: label.trim(), color });
                    setLabel("");
                  }
                }
              }}
              placeholder="Ex: 'Indicação Júlia'"
              className="flex-1 rounded-sm border border-line bg-surface-soft px-2.5 py-1.5 text-[13px] focus:border-brand-accent focus:bg-white focus:outline-none"
            />
            <button
              type="button"
              onClick={() => {
                if (label.trim()) {
                  add({ label: label.trim(), color });
                  setLabel("");
                }
              }}
              className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-brand-primary text-white hover:bg-brand-strong"
              aria-label="Adicionar tag"
            >
              <Plus size={14} />
            </button>
          </div>
          <div className="mt-2 flex items-center gap-1.5">
            {TAG_COLORS.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setColor(c)}
                className={cn(
                  "h-5 w-5 rounded-full ring-offset-1 transition",
                  dotStyles[c],
                  c === color
                    ? "ring-2 ring-ink/30"
                    : "ring-0 hover:ring-2 hover:ring-line",
                )}
                aria-label={`Cor ${c}`}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
