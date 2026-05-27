import { db } from "@/lib/db";
import { slugify } from "@/lib/slug";
import type { Application, Job, JobInput, JobStatus } from "@/types";

/**
 * Serviço simulado para vagas. A interface foi pensada para ser
 * substituída por chamadas HTTP reais sem alterar os componentes.
 *
 * Endpoints futuros sugeridos (ver api-contract.md):
 *  GET    /jobs
 *  GET    /jobs/:slug
 *  GET    /admin/jobs
 *  GET    /admin/jobs/:id
 *  POST   /admin/jobs
 *  PUT    /admin/jobs/:id
 *  PATCH  /admin/jobs/:id/status
 */

const FAKE_LATENCY = 250;

function delay<T>(value: T): Promise<T> {
  return new Promise((resolve) => setTimeout(() => resolve(value), FAKE_LATENCY));
}

function ensureUniqueSlug(jobs: Job[], slug: string, ignoreId?: string): string {
  let candidate = slug || "vaga";
  let counter = 2;
  while (jobs.some((j) => j.slug === candidate && j.id !== ignoreId)) {
    candidate = `${slug}-${counter}`;
    counter += 1;
  }
  return candidate;
}

export const jobsService = {
  /** Lista pública de vagas (apenas publicadas). */
  async getAll(): Promise<Job[]> {
    const jobs = db.getJobs().filter((j) => j.status === "published");
    return delay(
      [...jobs].sort(
        (a, b) =>
          new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime(),
      ),
    );
  },

  /** Lista administrativa de vagas (todos os status). */
  async getAllAdmin(): Promise<Job[]> {
    const jobs = db.getJobs();
    return delay(
      [...jobs].sort(
        (a, b) =>
          new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime(),
      ),
    );
  },

  async getBySlug(slug: string): Promise<Job | null> {
    const job = db.getJobs().find((j) => j.slug === slug) ?? null;
    return delay(job);
  },

  async getById(id: string): Promise<Job | null> {
    const job = db.getJobs().find((j) => j.id === id) ?? null;
    return delay(job);
  },

  async create(payload: JobInput): Promise<Job> {
    const jobs = db.getJobs();
    const slug = ensureUniqueSlug(
      jobs,
      payload.slug || slugify(payload.title),
    );
    const now = new Date().toISOString();
    const job: Job = {
      ...payload,
      slug,
      id: `job_${Date.now().toString(36)}`,
      createdAt: now,
      updatedAt: now,
    };
    db.setJobs([job, ...jobs]);
    return delay(job);
  },

  async update(id: string, payload: JobInput): Promise<Job> {
    const jobs = db.getJobs();
    const existing = jobs.find((j) => j.id === id);
    if (!existing) throw new Error("Vaga não encontrada");
    const slug = ensureUniqueSlug(
      jobs,
      payload.slug || slugify(payload.title),
      id,
    );
    const updated: Job = {
      ...existing,
      ...payload,
      slug,
      updatedAt: new Date().toISOString(),
    };
    db.setJobs(jobs.map((j) => (j.id === id ? updated : j)));
    return delay(updated);
  },

  async updateStatus(id: string, status: JobStatus): Promise<Job> {
    const jobs = db.getJobs();
    const existing = jobs.find((j) => j.id === id);
    if (!existing) throw new Error("Vaga não encontrada");
    const updated: Job = {
      ...existing,
      status,
      updatedAt: new Date().toISOString(),
    };
    db.setJobs(jobs.map((j) => (j.id === id ? updated : j)));
    return delay(updated);
  },

  async remove(id: string): Promise<void> {
    const jobs = db.getJobs().filter((j) => j.id !== id);
    db.setJobs(jobs);
    return delay(undefined);
  },

  async getApplications(jobId: string): Promise<Application[]> {
    const apps = db
      .getApplications()
      .filter((a) => a.jobId === jobId)
      .sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
      );
    return delay(apps);
  },
};
