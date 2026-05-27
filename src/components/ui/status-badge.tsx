import { Badge } from "./badge";
import { candidateStatusLabels, jobStatusLabels } from "@/lib/labels";
import type { CandidateStatus, JobStatus } from "@/types";

const jobTone: Record<
  JobStatus,
  "success" | "neutral" | "warning" | "danger"
> = {
  published: "success",
  draft: "neutral",
  paused: "warning",
  closed: "danger",
};

const candidateTone: Record<
  CandidateStatus,
  "info" | "neutral" | "warning" | "success" | "danger" | "brand" | "purple"
> = {
  new: "info",
  reviewing: "neutral",
  interview: "warning",
  leadership_approval: "purple",
  approved: "success",
  rejected: "danger",
};

export function JobStatusBadge({
  status,
  size = "sm",
}: {
  status: JobStatus;
  size?: "sm" | "md";
}) {
  return (
    <Badge tone={jobTone[status]} size={size}>
      <span className="h-1.5 w-1.5 rounded-full bg-current opacity-80" />
      {jobStatusLabels[status]}
    </Badge>
  );
}

export function CandidateStatusBadge({
  status,
  size = "sm",
}: {
  status: CandidateStatus;
  size?: "sm" | "md";
}) {
  return (
    <Badge tone={candidateTone[status]} size={size}>
      {candidateStatusLabels[status]}
    </Badge>
  );
}
