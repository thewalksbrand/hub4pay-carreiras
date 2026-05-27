import { db } from "@/lib/db";
import type {
  Application,
  ApplicationInput,
  ApplicationNote,
  ApplicationTag,
  CandidateStatus,
} from "@/types";

const FAKE_LATENCY = 250;

function delay<T>(value: T): Promise<T> {
  return new Promise((resolve) => setTimeout(() => resolve(value), FAKE_LATENCY));
}

function persist(updated: Application) {
  const apps = db.getApplications();
  db.setApplications(apps.map((a) => (a.id === updated.id ? updated : a)));
}

export const applicationsService = {
  async create(jobId: string, payload: ApplicationInput): Promise<Application> {
    const now = new Date().toISOString();
    const application: Application = {
      ...payload,
      id: `app_${Date.now().toString(36)}`,
      jobId,
      status: "new",
      createdAt: now,
      stageChangedAt: now,
      tags: [],
      notes: [],
    };
    db.setApplications([application, ...db.getApplications()]);
    return delay(application);
  },

  async getAll(): Promise<Application[]> {
    return delay(
      [...db.getApplications()].sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
      ),
    );
  },

  async getByJob(jobId: string): Promise<Application[]> {
    const apps = db
      .getApplications()
      .filter((a) => a.jobId === jobId)
      .sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
      );
    return delay(apps);
  },

  async updateStatus(id: string, status: CandidateStatus): Promise<Application> {
    const apps = db.getApplications();
    const existing = apps.find((a) => a.id === id);
    if (!existing) throw new Error("Candidatura não encontrada");
    const updated: Application =
      existing.status === status
        ? existing
        : {
            ...existing,
            status,
            stageChangedAt: new Date().toISOString(),
          };
    persist(updated);
    return delay(updated);
  },

  async addNote(id: string, content: string, author?: string): Promise<Application> {
    const apps = db.getApplications();
    const existing = apps.find((a) => a.id === id);
    if (!existing) throw new Error("Candidatura não encontrada");
    const note: ApplicationNote = {
      id: `n_${Date.now().toString(36)}`,
      content,
      author,
      createdAt: new Date().toISOString(),
    };
    const updated: Application = { ...existing, notes: [note, ...existing.notes] };
    persist(updated);
    return delay(updated);
  },

  async removeNote(id: string, noteId: string): Promise<Application> {
    const apps = db.getApplications();
    const existing = apps.find((a) => a.id === id);
    if (!existing) throw new Error("Candidatura não encontrada");
    const updated: Application = {
      ...existing,
      notes: existing.notes.filter((n) => n.id !== noteId),
    };
    persist(updated);
    return delay(updated);
  },

  async updateTags(id: string, tags: ApplicationTag[]): Promise<Application> {
    const apps = db.getApplications();
    const existing = apps.find((a) => a.id === id);
    if (!existing) throw new Error("Candidatura não encontrada");
    const updated: Application = { ...existing, tags };
    persist(updated);
    return delay(updated);
  },

  async updateCallSummary(id: string, callSummary: string): Promise<Application> {
    const apps = db.getApplications();
    const existing = apps.find((a) => a.id === id);
    if (!existing) throw new Error("Candidatura não encontrada");
    const trimmed = callSummary.trim();
    const updated: Application = {
      ...existing,
      callSummary: trimmed ? trimmed : undefined,
    };
    persist(updated);
    return delay(updated);
  },
};
