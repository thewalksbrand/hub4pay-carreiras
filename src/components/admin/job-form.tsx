"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ArrowLeft, ArrowUpRight, Save } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select } from "@/components/ui/select";
import { Label, FieldHint } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { CustomFieldBuilder } from "@/components/admin/custom-field-builder";
import {
  contractTypeOptions,
  jobStatusOptions,
  workModelOptions,
} from "@/lib/labels";
import { slugify } from "@/lib/slug";
import { jobsService } from "@/lib/services/jobsService";
import { useToast } from "@/components/ui/toast";
import type {
  ContractType,
  CustomField,
  Job,
  JobInput,
  JobStatus,
  WorkModel,
} from "@/types";

const schema = z.object({
  title: z.string().min(3, "Título obrigatório"),
  slug: z.string().min(2, "Slug obrigatório"),
  department: z.string().min(2, "Departamento obrigatório"),
  location: z.string().min(2, "Localização obrigatória"),
  workModel: z.enum(["remote", "hybrid", "onsite"]),
  contractType: z.enum(["CLT", "PJ", "internship", "temporary", "freelancer"]),
  salaryRange: z.string().optional().or(z.literal("")),
  status: z.enum(["draft", "published", "paused", "closed"]),
  description: z.string().min(10, "Descrição obrigatória (mín. 10 caracteres)"),
  responsibilities: z.string().min(1, "Liste pelo menos uma responsabilidade"),
  requirements: z.string().min(1, "Liste pelo menos um requisito"),
  niceToHave: z.string().optional().or(z.literal("")),
  benefits: z.string().optional().or(z.literal("")),
});

type FormValues = z.infer<typeof schema>;

function listToString(arr?: string[]) {
  return (arr ?? []).join("\n");
}
function stringToList(value?: string) {
  return (value ?? "")
    .split("\n")
    .map((s) => s.trim())
    .filter(Boolean);
}

export function JobForm({ job }: { job?: Job }) {
  const router = useRouter();
  const toast = useToast();
  const [customFields, setCustomFields] = useState<CustomField[]>(
    job?.customFields ?? [],
  );
  const [submitting, setSubmitting] = useState(false);
  const [slugTouched, setSlugTouched] = useState(!!job);

  const defaults: FormValues = useMemo(
    () => ({
      title: job?.title ?? "",
      slug: job?.slug ?? "",
      department: job?.department ?? "",
      location: job?.location ?? "",
      workModel: (job?.workModel ?? "hybrid") as WorkModel,
      contractType: (job?.contractType ?? "CLT") as ContractType,
      salaryRange: job?.salaryRange ?? "",
      status: (job?.status ?? "draft") as JobStatus,
      description: job?.description ?? "",
      responsibilities: listToString(job?.responsibilities),
      requirements: listToString(job?.requirements),
      niceToHave: listToString(job?.niceToHave),
      benefits: listToString(job?.benefits),
    }),
    [job],
  );

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    control,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: defaults,
  });

  const titleValue = watch("title");
  useEffect(() => {
    if (!slugTouched) {
      setValue("slug", slugify(titleValue ?? ""), { shouldValidate: false });
    }
  }, [titleValue, slugTouched, setValue]);

  async function onSubmit(values: FormValues) {
    setSubmitting(true);
    try {
      const payload: JobInput = {
        title: values.title,
        slug: values.slug || slugify(values.title),
        department: values.department,
        location: values.location,
        workModel: values.workModel,
        contractType: values.contractType,
        salaryRange: values.salaryRange || undefined,
        status: values.status,
        description: values.description,
        responsibilities: stringToList(values.responsibilities),
        requirements: stringToList(values.requirements),
        niceToHave: stringToList(values.niceToHave),
        benefits: stringToList(values.benefits),
        customFields,
      };
      if (job) {
        await jobsService.update(job.id, payload);
        toast.success("Vaga atualizada", `A vaga "${payload.title}" foi atualizada.`);
      } else {
        await jobsService.create(payload);
        toast.success("Vaga criada", `A vaga "${payload.title}" foi criada com sucesso.`);
      }
      router.push("/admin/carreiras");
    } catch (e) {
      toast.error("Erro ao salvar", "Tente novamente.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/admin/carreiras"
          className="inline-flex items-center gap-1.5 text-sm text-ink-muted hover:text-ink"
        >
          <ArrowLeft size={14} />
          Voltar para vagas
        </Link>
        <div className="flex items-center gap-2">
          {job && (
            <Link
              href={`/carreiras/${job.slug}`}
              target="_blank"
              className="inline-flex items-center gap-1.5 rounded-md border border-line bg-white px-3 py-2 text-[13px] font-medium hover:bg-surface-soft"
            >
              Ver página pública
              <ArrowUpRight size={14} />
            </Link>
          )}
          <Button type="submit" loading={submitting}>
            <Save size={16} />
            {job ? "Salvar alterações" : "Criar vaga"}
          </Button>
        </div>
      </div>

      <Section
        title="Informações principais"
        description="Dados da vaga que aparecem na listagem pública e administrativa."
      >
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="md:col-span-2">
            <Label required>Título da vaga</Label>
            <Input
              placeholder="Ex: Engenheiro(a) de Software Backend"
              invalid={!!errors.title}
              {...register("title")}
            />
            {errors.title && <FieldHint tone="error">{errors.title.message}</FieldHint>}
          </div>
          <div className="md:col-span-2">
            <Label required>Slug público</Label>
            <Input
              placeholder="engenheiro-de-software-backend"
              invalid={!!errors.slug}
              {...register("slug", {
                onChange: () => setSlugTouched(true),
              })}
            />
            <FieldHint>
              URL: /carreiras/<strong>{watch("slug") || "..."}</strong>
            </FieldHint>
          </div>
          <div>
            <Label required>Departamento</Label>
            <Input
              placeholder="Ex: Engenharia"
              invalid={!!errors.department}
              {...register("department")}
            />
            {errors.department && (
              <FieldHint tone="error">{errors.department.message}</FieldHint>
            )}
          </div>
          <div>
            <Label required>Localização</Label>
            <Input
              placeholder="Ex: Belo Horizonte, MG"
              invalid={!!errors.location}
              {...register("location")}
            />
            {errors.location && (
              <FieldHint tone="error">{errors.location.message}</FieldHint>
            )}
          </div>
          <div>
            <Label required>Modelo de trabalho</Label>
            <Controller
              control={control}
              name="workModel"
              render={({ field }) => (
                <Select {...field}>
                  {workModelOptions.map((o) => (
                    <option key={o.value} value={o.value}>
                      {o.label}
                    </option>
                  ))}
                </Select>
              )}
            />
          </div>
          <div>
            <Label required>Tipo de contrato</Label>
            <Controller
              control={control}
              name="contractType"
              render={({ field }) => (
                <Select {...field}>
                  {contractTypeOptions.map((o) => (
                    <option key={o.value} value={o.value}>
                      {o.label}
                    </option>
                  ))}
                </Select>
              )}
            />
          </div>
          <div>
            <Label>Faixa salarial (opcional)</Label>
            <Input
              placeholder="Ex: R$ 8.000 — R$ 12.000"
              {...register("salaryRange")}
            />
          </div>
          <div>
            <Label required>Status</Label>
            <Controller
              control={control}
              name="status"
              render={({ field }) => (
                <Select {...field}>
                  {jobStatusOptions.map((o) => (
                    <option key={o.value} value={o.value}>
                      {o.label}
                    </option>
                  ))}
                </Select>
              )}
            />
          </div>
        </div>
      </Section>

      <Section
        title="Descrição da vaga"
        description="Conteúdo que aparece na página pública. Use uma frase por linha nas listas."
      >
        <div className="space-y-4">
          <div>
            <Label required>Sobre a vaga</Label>
            <Textarea
              placeholder="Conte sobre o time, o problema e o que torna essa vaga especial..."
              invalid={!!errors.description}
              {...register("description")}
            />
            {errors.description && (
              <FieldHint tone="error">{errors.description.message}</FieldHint>
            )}
          </div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div>
              <Label required>Responsabilidades (uma por linha)</Label>
              <Textarea
                rows={6}
                placeholder={"Conduzir...\nAcompanhar...\nApoiar..."}
                invalid={!!errors.responsibilities}
                {...register("responsibilities")}
              />
              {errors.responsibilities && (
                <FieldHint tone="error">
                  {errors.responsibilities.message}
                </FieldHint>
              )}
            </div>
            <div>
              <Label required>Requisitos (um por linha)</Label>
              <Textarea
                rows={6}
                placeholder={"Experiência com...\nConhecimento de...\nVivência em..."}
                invalid={!!errors.requirements}
                {...register("requirements")}
              />
              {errors.requirements && (
                <FieldHint tone="error">{errors.requirements.message}</FieldHint>
              )}
            </div>
            <div>
              <Label>Diferenciais (um por linha)</Label>
              <Textarea
                rows={5}
                placeholder={"Inglês fluente\nExperiência prévia com..."}
                {...register("niceToHave")}
              />
            </div>
            <div>
              <Label>Benefícios (um por linha)</Label>
              <Textarea
                rows={5}
                placeholder={"Vale alimentação\nPlano de saúde\nDay off de aniversário"}
                {...register("benefits")}
              />
            </div>
          </div>
        </div>
      </Section>

      <CustomFieldBuilder fields={customFields} onChange={setCustomFields} />

      <div className="flex flex-wrap items-center justify-end gap-2 border-t border-line pt-5">
        <Link
          href="/admin/carreiras"
          className="inline-flex items-center gap-1.5 rounded-md border border-line bg-white px-4 py-2.5 text-[14px] font-medium text-ink hover:bg-surface-soft"
        >
          Cancelar
        </Link>
        <Button type="submit" loading={submitting}>
          <Save size={16} />
          {job ? "Salvar alterações" : "Criar vaga"}
        </Button>
      </div>
    </form>
  );
}

function Section({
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
          <p className="mt-1 text-[13px] text-ink-muted">{description}</p>
        )}
      </div>
      {children}
    </section>
  );
}
