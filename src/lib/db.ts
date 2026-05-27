import { mockApplications } from "@/lib/mocks/applications";
import { mockJobs } from "@/lib/mocks/jobs";
import { STORAGE_KEYS, storage } from "@/lib/storage";
import type { Application, Job } from "@/types";

/**
 * Camada de persistência local simulada.
 * Funciona como um "banco" em memória, sincronizado com localStorage no client.
 * Em SSR, retorna sempre os mocks iniciais.
 */

let jobsCache: Job[] | null = null;
let applicationsCache: Application[] | null = null;
const subscribers = new Set<() => void>();

function isBrowser() {
  return typeof window !== "undefined";
}

function loadJobs(): Job[] {
  if (jobsCache) return jobsCache;
  if (!isBrowser()) {
    jobsCache = [...mockJobs];
    return jobsCache;
  }
  jobsCache = storage.get<Job[]>(STORAGE_KEYS.jobs, mockJobs);
  return jobsCache;
}

function migrateApplication(raw: Application): Application {
  return {
    ...raw,
    stageChangedAt: raw.stageChangedAt ?? raw.createdAt,
    tags: Array.isArray(raw.tags) ? raw.tags : [],
    notes: Array.isArray(raw.notes) ? raw.notes : [],
  };
}

function loadApplications(): Application[] {
  if (applicationsCache) return applicationsCache;
  if (!isBrowser()) {
    applicationsCache = [...mockApplications];
    return applicationsCache;
  }
  const raw = storage.get<Application[]>(
    STORAGE_KEYS.applications,
    mockApplications,
  );
  applicationsCache = raw.map(migrateApplication);
  return applicationsCache;
}

function persistJobs(jobs: Job[]) {
  jobsCache = jobs;
  storage.set(STORAGE_KEYS.jobs, jobs);
  notify();
}

function persistApplications(applications: Application[]) {
  applicationsCache = applications;
  storage.set(STORAGE_KEYS.applications, applications);
  notify();
}

function notify() {
  subscribers.forEach((cb) => cb());
}

export const db = {
  getJobs(): Job[] {
    return loadJobs();
  },
  setJobs(jobs: Job[]) {
    persistJobs(jobs);
  },
  getApplications(): Application[] {
    return loadApplications();
  },
  setApplications(applications: Application[]) {
    persistApplications(applications);
  },
  subscribe(callback: () => void) {
    subscribers.add(callback);
    return () => {
      subscribers.delete(callback);
    };
  },
  reset() {
    persistJobs([...mockJobs]);
    persistApplications([...mockApplications]);
  },
};
