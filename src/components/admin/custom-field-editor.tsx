"use client";

import { useEffect, useState } from "react";
import { Plus, X } from "lucide-react";
import { Dialog } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Label, FieldHint } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { customFieldTypeOptions } from "@/lib/labels";
import type { CustomField, CustomFieldType } from "@/types";

type FieldDraft = Omit<CustomField, "order" | "id"> & { id?: string };

const blankDraft: FieldDraft = {
  label: "",
  type: "short_text",
  required: false,
  placeholder: "",
  options: [],
};

export function CustomFieldEditor({
  open,
  field,
  onClose,
  onSave,
}: {
  open: boolean;
  field?: CustomField | null;
  onClose: () => void;
  onSave: (field: FieldDraft) => void;
}) {
  const [draft, setDraft] = useState<FieldDraft>(blankDraft);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (open) {
      setError(null);
      if (field) {
        const { order: _order, ...rest } = field;
        void _order;
        setDraft({ ...rest });
      } else {
        setDraft(blankDraft);
      }
    }
  }, [open, field]);

  const needsOptions =
    draft.type === "select" || draft.type === "multi_select";

  function updateOption(idx: number, value: string) {
    const next = [...(draft.options ?? [])];
    next[idx] = value;
    setDraft({ ...draft, options: next });
  }

  function addOption() {
    setDraft({ ...draft, options: [...(draft.options ?? []), ""] });
  }

  function removeOption(idx: number) {
    const next = [...(draft.options ?? [])];
    next.splice(idx, 1);
    setDraft({ ...draft, options: next });
  }

  function handleSave() {
    if (!draft.label.trim()) {
      setError("Informe a pergunta/label do campo.");
      return;
    }
    if (needsOptions) {
      const opts = (draft.options ?? []).map((o) => o.trim()).filter(Boolean);
      if (opts.length < 2) {
        setError("Inclua ao menos duas opções.");
        return;
      }
      onSave({ ...draft, options: opts });
    } else {
      onSave({ ...draft, options: undefined });
    }
  }

  return (
    <Dialog
      open={open}
      onClose={onClose}
      title={field ? "Editar campo personalizado" : "Novo campo personalizado"}
      description="Adicione uma pergunta que aparecerá no formulário de candidatura."
      size="md"
      footer={
        <>
          <Button variant="ghost" onClick={onClose}>
            Cancelar
          </Button>
          <Button onClick={handleSave}>
            {field ? "Salvar alterações" : "Adicionar campo"}
          </Button>
        </>
      }
    >
      <div className="space-y-5">
        <div>
          <Label required>Pergunta / label</Label>
          <Input
            placeholder="Ex: Qual sua pretensão salarial?"
            value={draft.label}
            onChange={(e) => setDraft({ ...draft, label: e.target.value })}
          />
        </div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div>
            <Label required>Tipo de campo</Label>
            <Select
              value={draft.type}
              onChange={(e) =>
                setDraft({
                  ...draft,
                  type: e.target.value as CustomFieldType,
                  options:
                    e.target.value === "select" ||
                    e.target.value === "multi_select"
                      ? draft.options?.length
                        ? draft.options
                        : [""]
                      : [],
                })
              }
            >
              {customFieldTypeOptions.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </Select>
          </div>
          <div>
            <Label>Placeholder (opcional)</Label>
            <Input
              placeholder="Ex: Ex: R$ 4.500"
              value={draft.placeholder ?? ""}
              onChange={(e) =>
                setDraft({ ...draft, placeholder: e.target.value })
              }
            />
          </div>
        </div>
        {needsOptions && (
          <div>
            <Label required>Opções</Label>
            <div className="space-y-2">
              {(draft.options ?? [""]).map((opt, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <Input
                    value={opt}
                    placeholder={`Opção ${idx + 1}`}
                    onChange={(e) => updateOption(idx, e.target.value)}
                  />
                  <button
                    type="button"
                    onClick={() => removeOption(idx)}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-line text-ink-muted hover:text-danger hover:border-danger"
                    aria-label="Remover opção"
                  >
                    <X size={14} />
                  </button>
                </div>
              ))}
              <button
                type="button"
                onClick={addOption}
                className="inline-flex items-center gap-1.5 rounded-md border border-dashed border-line px-3 py-2 text-sm text-ink-muted hover:border-brand-accent hover:text-brand-primary"
              >
                <Plus size={14} />
                Adicionar opção
              </button>
            </div>
          </div>
        )}
        <Checkbox
          label="Campo obrigatório"
          description="Candidatos precisarão preencher para enviar a candidatura."
          checked={draft.required}
          onChange={(e) => setDraft({ ...draft, required: e.target.checked })}
        />
        {error && <FieldHint tone="error">{error}</FieldHint>}
      </div>
    </Dialog>
  );
}
