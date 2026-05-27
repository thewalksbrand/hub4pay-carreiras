import type {
  CandidateStatus,
  ContractType,
  CustomFieldType,
  JobStatus,
  WorkModel,
} from "@/types";

export const jobStatusLabels: Record<JobStatus, string> = {
  draft: "Rascunho",
  published: "Publicada",
  paused: "Pausada",
  closed: "Encerrada",
};

export const workModelLabels: Record<WorkModel, string> = {
  remote: "Remoto",
  hybrid: "Híbrido",
  onsite: "Presencial",
};

export const contractTypeLabels: Record<ContractType, string> = {
  CLT: "CLT",
  PJ: "PJ",
  internship: "Estágio",
  temporary: "Temporário",
  freelancer: "Freelancer",
};

export const candidateStatusLabels: Record<CandidateStatus, string> = {
  new: "Novo",
  reviewing: "Em análise",
  interview: "Entrevista",
  leadership_approval: "Aprovação Gestão",
  approved: "Aprovado",
  rejected: "Reprovado",
};

export const customFieldTypeLabels: Record<CustomFieldType, string> = {
  short_text: "Texto curto",
  long_text: "Texto longo",
  email: "E-mail",
  phone: "Telefone",
  number: "Número",
  date: "Data",
  url: "URL",
  select: "Seleção única",
  multi_select: "Múltipla escolha",
  checkbox: "Checkbox",
  file: "Upload de arquivo",
};

export const jobStatusOptions = (Object.keys(jobStatusLabels) as JobStatus[]).map(
  (value) => ({ value, label: jobStatusLabels[value] }),
);

export const workModelOptions = (
  Object.keys(workModelLabels) as WorkModel[]
).map((value) => ({ value, label: workModelLabels[value] }));

export const contractTypeOptions = (
  Object.keys(contractTypeLabels) as ContractType[]
).map((value) => ({ value, label: contractTypeLabels[value] }));

export const customFieldTypeOptions = (
  Object.keys(customFieldTypeLabels) as CustomFieldType[]
).map((value) => ({ value, label: customFieldTypeLabels[value] }));

export const candidateStatusOptions = (
  Object.keys(candidateStatusLabels) as CandidateStatus[]
).map((value) => ({ value, label: candidateStatusLabels[value] }));
