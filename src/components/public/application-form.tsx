"use client";

import { useRef, useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { AlertCircle, ArrowUpRight, ShieldCheck } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label, FieldHint } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { FileUploadMock } from "@/components/ui/file-upload-mock";
import { DynamicCustomField } from "@/components/public/dynamic-custom-field";
import type {
  ApplicationCustomAnswer,
  ApplicationInput,
  CustomField,
  Job,
} from "@/types";

const baseSchema = z.object({
  fullName: z
    .string()
    .min(3, "Informe seu nome completo (mínimo 3 caracteres)"),
  email: z.string().email("Informe um e-mail válido"),
  phone: z.string().min(8, "Informe um telefone válido"),
  linkedin: z
    .string()
    .url("Informe uma URL válida")
    .optional()
    .or(z.literal("")),
  portfolio: z
    .string()
    .url("Informe uma URL válida")
    .optional()
    .or(z.literal("")),
  message: z.string().optional(),
  resumeFileName: z
    .string({ required_error: "Anexe seu currículo" })
    .min(1, "Anexe seu currículo"),
  consent: z.literal(true, {
    errorMap: () => ({ message: "Você precisa aceitar a política de privacidade" }),
  }),
});

type FormData = z.infer<typeof baseSchema>;

export function ApplicationForm({
  job,
  onSubmitted,
}: {
  job: Job;
  onSubmitted: (input: ApplicationInput) => Promise<void> | void;
}) {
  const sortedFields = [...job.customFields].sort((a, b) => a.order - b.order);
  const [customValues, setCustomValues] = useState<
    Record<string, unknown>
  >({});
  const [customErrors, setCustomErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  const {
    register,
    handleSubmit,
    control,
    setFocus,
    formState: { errors, isSubmitted },
  } = useForm<FormData>({
    resolver: zodResolver(baseSchema),
    mode: "onTouched",
    reValidateMode: "onChange",
    defaultValues: { fullName: "", email: "", phone: "" },
  });

  function validateCustom(fields: CustomField[]) {
    const next: Record<string, string> = {};
    fields.forEach((f) => {
      const v = customValues[f.id];
      if (!f.required) return;
      if (f.type === "checkbox") {
        if (!v) next[f.id] = "Esse campo é obrigatório";
        return;
      }
      if (f.type === "multi_select") {
        if (!Array.isArray(v) || v.length === 0)
          next[f.id] = "Selecione ao menos uma opção";
        return;
      }
      if (v == null || v === "") next[f.id] = "Esse campo é obrigatório";
    });
    setCustomErrors(next);
    return Object.keys(next).length === 0;
  }

  async function onSubmit(data: FormData) {
    if (!validateCustom(sortedFields)) {
      // foca o primeiro custom field inválido
      const first = sortedFields.find((f) => customErrors[f.id]);
      const el =
        first && (document.getElementById(`cf-${first.id}`) as HTMLElement | null);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "center" });
        setTimeout(() => el.focus?.(), 250);
      }
      return;
    }
    setSubmitting(true);
    try {
      const customAnswers: ApplicationCustomAnswer[] = sortedFields.map((f) => ({
        fieldId: f.id,
        label: f.label,
        value: (customValues[f.id] ?? (f.type === "multi_select" ? [] : "")) as
          | string
          | string[]
          | boolean,
      }));
      await onSubmitted({
        fullName: data.fullName,
        email: data.email,
        phone: data.phone,
        linkedin: data.linkedin || undefined,
        portfolio: data.portfolio || undefined,
        message: data.message || undefined,
        resumeFileName: data.resumeFileName,
        customAnswers,
      });
    } finally {
      setSubmitting(false);
    }
  }

  const hasErrors = Object.keys(errors).length > 0;
  const showErrorSummary = isSubmitted && hasErrors;

  return (
    <form
      ref={formRef}
      noValidate
      onSubmit={handleSubmit(onSubmit, (errs) => {
        const order: (keyof FormData)[] = [
          "fullName",
          "email",
          "phone",
          "linkedin",
          "portfolio",
          "resumeFileName",
          "consent",
        ];
        const firstInvalid = order.find((k) => errs[k]);
        if (firstInvalid) {
          try {
            setFocus(firstInvalid);
          } catch {
            // setFocus pode falhar em campos controlados; ignora
          }
        }
      })}
      className="space-y-10"
    >
      {showErrorSummary && (
        <div
          role="alert"
          aria-live="assertive"
          className="flex items-start gap-3 rounded-lg border border-rose-200 bg-rose-50 p-4"
        >
          <AlertCircle
            size={18}
            className="mt-0.5 shrink-0 text-rose-600"
            aria-hidden
          />
          <div className="text-[13.5px] text-rose-900">
            <p className="font-semibold text-rose-700">
              Há campos que precisam de atenção
            </p>
            <p className="mt-0.5 text-rose-800">
              Revise os campos marcados em vermelho abaixo antes de enviar.
            </p>
          </div>
        </div>
      )}
      <FormSection
        title="Sobre você"
        description="Informações básicas para a gente te conhecer."
      >
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="md:col-span-2">
            <Label htmlFor="fullName" required>
              Nome completo
            </Label>
            <Input
              id="fullName"
              autoComplete="name"
              placeholder="Ex: Maria Silva"
              invalid={!!errors.fullName}
              aria-describedby={errors.fullName ? "err-fullName" : undefined}
              {...register("fullName")}
            />
            {errors.fullName && (
              <FieldHint id="err-fullName" tone="error">
                {errors.fullName.message}
              </FieldHint>
            )}
          </div>
          <div>
            <Label htmlFor="email" required>
              E-mail
            </Label>
            <Input
              id="email"
              type="email"
              inputMode="email"
              autoComplete="email"
              placeholder="seu@email.com"
              invalid={!!errors.email}
              aria-describedby={errors.email ? "err-email" : undefined}
              {...register("email")}
            />
            {errors.email && (
              <FieldHint id="err-email" tone="error">
                {errors.email.message}
              </FieldHint>
            )}
          </div>
          <div>
            <Label htmlFor="phone" required>
              Telefone / WhatsApp
            </Label>
            <Input
              id="phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              placeholder="(11) 99999-9999"
              invalid={!!errors.phone}
              aria-describedby={errors.phone ? "err-phone" : undefined}
              {...register("phone")}
            />
            {errors.phone && (
              <FieldHint id="err-phone" tone="error">
                {errors.phone.message}
              </FieldHint>
            )}
          </div>
          <div>
            <Label htmlFor="linkedin">LinkedIn</Label>
            <Input
              id="linkedin"
              type="url"
              inputMode="url"
              autoComplete="url"
              placeholder="https://linkedin.com/in/..."
              invalid={!!errors.linkedin}
              aria-describedby={errors.linkedin ? "err-linkedin" : undefined}
              {...register("linkedin")}
            />
            {errors.linkedin && (
              <FieldHint id="err-linkedin" tone="error">
                {errors.linkedin.message}
              </FieldHint>
            )}
          </div>
          <div>
            <Label htmlFor="portfolio">Portfólio / site (opcional)</Label>
            <Input
              id="portfolio"
              type="url"
              inputMode="url"
              autoComplete="url"
              placeholder="https://..."
              invalid={!!errors.portfolio}
              aria-describedby={errors.portfolio ? "err-portfolio" : undefined}
              {...register("portfolio")}
            />
            {errors.portfolio && (
              <FieldHint id="err-portfolio" tone="error">
                {errors.portfolio.message}
              </FieldHint>
            )}
          </div>
        </div>
      </FormSection>

      <FormSection
        title="Currículo"
        description="Anexe seu CV em PDF, DOC ou DOCX. (Upload simulado para demonstração.)"
      >
        <Controller
          control={control}
          name="resumeFileName"
          render={({ field, fieldState }) => (
            <>
              <FileUploadMock
                value={field.value}
                onChange={(v) => field.onChange(v ?? "")}
                invalid={!!fieldState.error}
              />
              {fieldState.error && (
                <FieldHint tone="error">{fieldState.error.message}</FieldHint>
              )}
            </>
          )}
        />
      </FormSection>

      <FormSection
        title="Apresentação"
        description="Conte rapidamente o que te motiva nessa vaga (opcional)."
      >
        <Textarea
          placeholder="Conte um pouco sobre você, sua experiência e o que te motiva nessa vaga..."
          {...register("message")}
        />
      </FormSection>

      {sortedFields.length > 0 && (
        <FormSection
          title="Perguntas específicas"
          description="O time de RH preparou algumas perguntas para essa vaga."
        >
          <div className="space-y-5">
            {sortedFields.map((f) => (
              <DynamicCustomField
                key={f.id}
                field={f}
                value={customValues[f.id] as never}
                onChange={(value) =>
                  setCustomValues((prev) => ({ ...prev, [f.id]: value }))
                }
                error={customErrors[f.id]}
              />
            ))}
          </div>
        </FormSection>
      )}

      <FormSection
        title="LGPD"
        description="Consentimento obrigatório para tratamento dos dados pessoais."
      >
        <div className="rounded-md border border-line bg-surface-soft p-4">
          <Controller
            control={control}
            name="consent"
            render={({ field, fieldState }) => (
              <>
                <Checkbox
                  checked={!!field.value}
                  onChange={(e) => field.onChange(e.target.checked)}
                  label={
                    <span>
                      Declaro que li e aceito a{" "}
                      <a href="#" className="text-brand-primary underline">
                        Política de Privacidade
                      </a>{" "}
                      e autorizo o uso dos meus dados pessoais para participação
                      neste processo seletivo.
                    </span>
                  }
                  description={
                    <span className="inline-flex items-center gap-1">
                      <ShieldCheck size={12} /> Tratamento de acordo com a Lei nº
                      13.709/2018 (LGPD).
                    </span>
                  }
                />
                {fieldState.error && (
                  <FieldHint tone="error">{fieldState.error.message}</FieldHint>
                )}
              </>
            )}
          />
        </div>
      </FormSection>

      <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:justify-end">
        <Button type="submit" loading={submitting} size="lg">
          Enviar candidatura
          <ArrowUpRight size={16} />
        </Button>
      </div>
    </form>
  );
}

function FormSection({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-lg border border-line bg-white p-6 md:p-7">
      <div className="mb-5">
        <h3 className="font-display text-lg font-semibold tracking-tight">
          {title}
        </h3>
        {description && (
          <p className="mt-1 text-[14px] text-ink-muted">{description}</p>
        )}
      </div>
      {children}
    </section>
  );
}
