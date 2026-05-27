"use client";

import { useRef, useState } from "react";
import { FileText, Upload, X } from "lucide-react";
import { cn } from "@/lib/cn";

interface FileUploadMockProps {
  value?: string;
  onChange: (filename: string | undefined) => void;
  accept?: string;
  invalid?: boolean;
}

export function FileUploadMock({
  value,
  onChange,
  accept = ".pdf,.doc,.docx",
  invalid,
}: FileUploadMockProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [drag, setDrag] = useState(false);

  function pickFile(file: File | undefined) {
    if (!file) return;
    onChange(file.name);
  }

  return (
    <div>
      <div
        role="button"
        tabIndex={0}
        onClick={() => inputRef.current?.click()}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            inputRef.current?.click();
          }
        }}
        onDragOver={(e) => {
          e.preventDefault();
          setDrag(true);
        }}
        onDragLeave={() => setDrag(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDrag(false);
          pickFile(e.dataTransfer.files?.[0]);
        }}
        aria-label={
          value
            ? `Currículo anexado: ${value}. Clique para trocar.`
            : "Anexar currículo"
        }
        className={cn(
          "flex cursor-pointer items-center gap-3 rounded-md border border-dashed border-line bg-surface-soft px-4 py-4 text-sm transition-colors min-h-[64px]",
          "hover:border-brand-accent hover:bg-brand-tint/40",
          "focus-visible:border-brand-accent focus-visible:bg-brand-tint/40 focus-visible:outline-none focus-visible:shadow-focus",
          drag && "border-brand-accent bg-brand-tint/40",
          invalid && "border-danger bg-rose-50/40",
        )}
      >
        <div className="flex h-10 w-10 items-center justify-center rounded-md bg-brand-tint text-brand-primary">
          {value ? <FileText size={18} /> : <Upload size={18} />}
        </div>
        <div className="flex-1">
          {value ? (
            <>
              <p className="font-medium text-ink">{value}</p>
              <p className="text-[13px] text-ink-muted">
                Clique para trocar ou arraste outro arquivo
              </p>
            </>
          ) : (
            <>
              <p className="font-medium text-ink">
                Clique para anexar ou arraste seu currículo
              </p>
              <p className="text-[13px] text-ink-muted">
                PDF, DOC ou DOCX — até 10MB (upload simulado, nada é enviado)
              </p>
            </>
          )}
        </div>
        {value && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onChange(undefined);
            }}
            className="text-ink-subtle hover:text-ink rounded p-1"
            aria-label="Remover arquivo"
          >
            <X size={16} />
          </button>
        )}
      </div>
      <input
        ref={inputRef}
        type="file"
        className="hidden"
        accept={accept}
        onChange={(e) => pickFile(e.target.files?.[0] ?? undefined)}
      />
    </div>
  );
}
