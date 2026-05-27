"use client";

import { useState } from "react";
import {
  ArrowDown,
  ArrowUp,
  GripVertical,
  Pencil,
  Plus,
  Sparkles,
  Trash2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { CustomFieldEditor } from "@/components/admin/custom-field-editor";
import { Badge } from "@/components/ui/badge";
import { customFieldTypeLabels } from "@/lib/labels";
import type { CustomField } from "@/types";

interface Props {
  fields: CustomField[];
  onChange: (fields: CustomField[]) => void;
}

export function CustomFieldBuilder({ fields, onChange }: Props) {
  const [editing, setEditing] = useState<CustomField | null | undefined>(
    undefined,
  );

  function reorder(arr: CustomField[]) {
    return arr.map((f, i) => ({ ...f, order: i + 1 }));
  }

  function move(idx: number, dir: -1 | 1) {
    const next = [...fields];
    const target = idx + dir;
    if (target < 0 || target >= next.length) return;
    [next[idx], next[target]] = [next[target], next[idx]];
    onChange(reorder(next));
  }

  function remove(id: string) {
    onChange(reorder(fields.filter((f) => f.id !== id)));
  }

  function handleSave(payload: Omit<CustomField, "order" | "id"> & { id?: string }) {
    if (payload.id) {
      onChange(
        reorder(
          fields.map((f) =>
            f.id === payload.id
              ? ({ ...f, ...payload, id: payload.id! } as CustomField)
              : f,
          ),
        ),
      );
    } else {
      const newField: CustomField = {
        id: `field_${Date.now().toString(36)}`,
        order: fields.length + 1,
        label: payload.label,
        type: payload.type,
        required: payload.required,
        placeholder: payload.placeholder,
        options: payload.options,
      };
      onChange([...fields, newField]);
    }
    setEditing(undefined);
  }

  const sorted = [...fields].sort((a, b) => a.order - b.order);

  return (
    <div className="rounded-lg border border-line bg-white p-6 md:p-7">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="font-display text-lg font-semibold tracking-tight">
            Campos personalizados
          </h3>
          <p className="mt-1 text-[13px] text-ink-muted">
            Perguntas adicionais que aparecerão no formulário de candidatura.
          </p>
        </div>
        <Button
          type="button"
          onClick={() => setEditing(null)}
          variant="secondary"
          size="sm"
        >
          <Plus size={14} />
          Novo campo
        </Button>
      </div>

      {sorted.length === 0 ? (
        <div className="mt-5 flex flex-col items-center justify-center rounded-md border border-dashed border-line bg-surface-soft/60 px-4 py-10 text-center">
          <span className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-md bg-brand-tint text-brand-primary">
            <Sparkles size={16} />
          </span>
          <p className="text-sm font-medium">Nenhum campo personalizado</p>
          <p className="mt-1 max-w-sm text-[13px] text-ink-muted">
            Você pode adicionar perguntas específicas para entender melhor o
            perfil dos candidatos antes de avançar no processo.
          </p>
          <Button
            type="button"
            onClick={() => setEditing(null)}
            variant="secondary"
            size="sm"
            className="mt-4"
          >
            <Plus size={14} />
            Adicionar primeiro campo
          </Button>
        </div>
      ) : (
        <ul className="mt-5 space-y-2">
          {sorted.map((f, idx) => (
            <li
              key={f.id}
              className="group flex items-start gap-3 rounded-md border border-line bg-surface-soft/40 px-3 py-3 hover:border-brand-accent/40"
            >
              <span className="mt-1 text-ink-subtle">
                <GripVertical size={16} />
              </span>
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="font-medium text-ink truncate">{f.label}</p>
                  <Badge tone="brand" size="sm">
                    {customFieldTypeLabels[f.type]}
                  </Badge>
                  {f.required && (
                    <Badge tone="warning" size="sm">
                      Obrigatório
                    </Badge>
                  )}
                </div>
                {f.placeholder && (
                  <p className="mt-0.5 text-[12px] text-ink-subtle">
                    Placeholder: {f.placeholder}
                  </p>
                )}
                {f.options && f.options.length > 0 && (
                  <p className="mt-0.5 text-[12px] text-ink-subtle">
                    Opções: {f.options.join(", ")}
                  </p>
                )}
              </div>
              <div className="flex items-center gap-0.5">
                <button
                  type="button"
                  onClick={() => move(idx, -1)}
                  disabled={idx === 0}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-md text-ink-subtle hover:bg-white hover:text-ink disabled:opacity-30"
                  aria-label="Mover para cima"
                >
                  <ArrowUp size={14} />
                </button>
                <button
                  type="button"
                  onClick={() => move(idx, 1)}
                  disabled={idx === sorted.length - 1}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-md text-ink-subtle hover:bg-white hover:text-ink disabled:opacity-30"
                  aria-label="Mover para baixo"
                >
                  <ArrowDown size={14} />
                </button>
                <button
                  type="button"
                  onClick={() => setEditing(f)}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-md text-ink-subtle hover:bg-white hover:text-ink"
                  aria-label="Editar"
                >
                  <Pencil size={14} />
                </button>
                <button
                  type="button"
                  onClick={() => remove(f.id)}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-md text-ink-subtle hover:bg-white hover:text-danger"
                  aria-label="Remover"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}

      <CustomFieldEditor
        open={editing !== undefined}
        field={editing ?? null}
        onClose={() => setEditing(undefined)}
        onSave={handleSave}
      />
    </div>
  );
}
