"use client";

import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Label, FieldHint } from "@/components/ui/label";
import { FileUploadMock } from "@/components/ui/file-upload-mock";
import type { CustomField, CustomFieldAnswer } from "@/types";

interface Props {
  field: CustomField;
  value: CustomFieldAnswer | undefined;
  onChange: (value: CustomFieldAnswer | undefined) => void;
  error?: string;
}

export function DynamicCustomField({ field, value, onChange, error }: Props) {
  const id = `cf-${field.id}`;

  function renderControl() {
    switch (field.type) {
      case "long_text":
        return (
          <Textarea
            id={id}
            placeholder={field.placeholder}
            value={(value as string) ?? ""}
            invalid={!!error}
            onChange={(e) => onChange(e.target.value)}
          />
        );
      case "email":
      case "phone":
      case "number":
      case "url":
      case "date":
      case "short_text":
        return (
          <Input
            id={id}
            type={
              field.type === "email"
                ? "email"
                : field.type === "phone"
                  ? "tel"
                  : field.type === "number"
                    ? "number"
                    : field.type === "url"
                      ? "url"
                      : field.type === "date"
                        ? "date"
                        : "text"
            }
            placeholder={field.placeholder}
            value={(value as string) ?? ""}
            invalid={!!error}
            onChange={(e) => onChange(e.target.value)}
          />
        );
      case "select":
        return (
          <Select
            id={id}
            value={(value as string) ?? ""}
            invalid={!!error}
            onChange={(e) => onChange(e.target.value)}
          >
            <option value="">Selecione uma opção</option>
            {field.options?.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </Select>
        );
      case "multi_select": {
        const arr = (value as string[]) ?? [];
        return (
          <fieldset
            className="space-y-2"
            aria-describedby={error ? `${id}-error` : undefined}
            aria-invalid={!!error || undefined}
          >
            <legend className="sr-only">{field.label}</legend>
            {field.options?.map((opt) => {
              const checked = arr.includes(opt);
              return (
                <Checkbox
                  key={opt}
                  label={opt}
                  checked={checked}
                  onChange={(e) => {
                    const next = e.target.checked
                      ? [...arr, opt]
                      : arr.filter((v) => v !== opt);
                    onChange(next);
                  }}
                />
              );
            })}
          </fieldset>
        );
      }
      case "checkbox":
        return (
          <Checkbox
            label={field.placeholder ?? "Confirmar"}
            checked={!!value}
            onChange={(e) => onChange(e.target.checked)}
          />
        );
      case "file":
        return (
          <FileUploadMock
            value={value as string | undefined}
            onChange={onChange}
            invalid={!!error}
          />
        );
    }
  }

  return (
    <div>
      {field.type !== "checkbox" && (
        <Label htmlFor={id} required={field.required}>
          {field.label}
        </Label>
      )}
      {renderControl()}
      {error && (
        <FieldHint id={`${id}-error`} tone="error">
          {error}
        </FieldHint>
      )}
    </div>
  );
}
