export type JobStatus = "draft" | "published" | "paused" | "closed";
export type WorkModel = "remote" | "hybrid" | "onsite";
export type ContractType =
  | "CLT"
  | "PJ"
  | "internship"
  | "temporary"
  | "freelancer";
export type CandidateStatus =
  | "new"
  | "reviewing"
  | "interview"
  | "leadership_approval"
  | "approved"
  | "rejected";

export type CustomFieldType =
  | "short_text"
  | "long_text"
  | "email"
  | "phone"
  | "number"
  | "date"
  | "url"
  | "select"
  | "multi_select"
  | "checkbox"
  | "file";

export interface CustomField {
  id: string;
  label: string;
  type: CustomFieldType;
  required: boolean;
  placeholder?: string;
  options?: string[];
  order: number;
}

export interface Job {
  id: string;
  title: string;
  slug: string;
  department: string;
  location: string;
  workModel: WorkModel;
  contractType: ContractType;
  salaryRange?: string;
  status: JobStatus;
  description: string;
  responsibilities: string[];
  requirements: string[];
  niceToHave?: string[];
  benefits: string[];
  customFields: CustomField[];
  createdAt: string;
  updatedAt: string;
}

export type CustomFieldAnswer = string | string[] | boolean;

export interface ApplicationCustomAnswer {
  fieldId: string;
  label: string;
  value: CustomFieldAnswer;
}

export type TagColor =
  | "blue"
  | "violet"
  | "emerald"
  | "amber"
  | "rose"
  | "slate";

export interface ApplicationTag {
  id: string;
  label: string;
  color: TagColor;
}

export interface ApplicationNote {
  id: string;
  content: string;
  author?: string;
  createdAt: string;
}

export interface Application {
  id: string;
  jobId: string;
  fullName: string;
  email: string;
  phone: string;
  linkedin?: string;
  portfolio?: string;
  message?: string;
  resumeFileName?: string;
  customAnswers: ApplicationCustomAnswer[];
  status: CandidateStatus;
  createdAt: string;
  stageChangedAt: string;
  tags: ApplicationTag[];
  notes: ApplicationNote[];
  callSummary?: string;
}

export type Candidate = Application;

export interface JobInput {
  title: string;
  slug: string;
  department: string;
  location: string;
  workModel: WorkModel;
  contractType: ContractType;
  salaryRange?: string;
  status: JobStatus;
  description: string;
  responsibilities: string[];
  requirements: string[];
  niceToHave?: string[];
  benefits: string[];
  customFields: CustomField[];
}

export interface ApplicationInput {
  fullName: string;
  email: string;
  phone: string;
  linkedin?: string;
  portfolio?: string;
  message?: string;
  resumeFileName?: string;
  customAnswers: ApplicationCustomAnswer[];
}

export const TAG_COLORS: TagColor[] = [
  "blue",
  "violet",
  "emerald",
  "amber",
  "rose",
  "slate",
];
