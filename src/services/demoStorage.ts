import type { ComplaintRecord, DemoUser } from '../types';
import { deriveNameFromEmail } from '../utils/validation';

const STORAGE_KEYS = {
  SESSION: 'cyber_shield_demo_session',
  COMPLAINTS: 'cyber_shield_demo_complaints',
} as const;

/**
 * Demonstration-only local storage service.
 * Phase 2 migration point: Replace with authenticated backend API calls.
 */
export const demoStorage = {
  getSession(): DemoUser | null {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.SESSION);
      if (!raw) return null;
      const parsed = JSON.parse(raw) as DemoUser;
      if (!parsed || typeof parsed.email !== 'string' || typeof parsed.name !== 'string') {
        return null;
      }
      return parsed;
    } catch {
      return null;
    }
  },

  loginDemoUser(email: string, name?: string): DemoUser {
    const cleanEmail = email.trim().toLowerCase();
    const cleanName = name?.trim() || deriveNameFromEmail(cleanEmail);
    const user: DemoUser = {
      id: `demo_${Date.now()}`,
      name: cleanName,
      email: cleanEmail,
      createdAt: new Date().toISOString(),
    };
    localStorage.setItem(STORAGE_KEYS.SESSION, JSON.stringify(user));
    return user;
  },

  updateDemoUserName(name: string): DemoUser | null {
    const current = this.getSession();
    if (!current) return null;
    const updated: DemoUser = {
      ...current,
      name: name.trim(),
    };
    localStorage.setItem(STORAGE_KEYS.SESSION, JSON.stringify(updated));
    return updated;
  },

  clearSession(): void {
    localStorage.removeItem(STORAGE_KEYS.SESSION);
  },

  getComplaints(): ComplaintRecord[] {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.COMPLAINTS);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? (parsed as ComplaintRecord[]) : [];
    } catch {
      return [];
    }
  },

  saveComplaint(record: ComplaintRecord): ComplaintRecord[] {
    const existing = this.getComplaints();
    // Avoid exceeding localStorage quota by capping stored image preview size if needed
    const safeRecord: ComplaintRecord = {
      ...record,
      evidencePreviewUrl:
        record.evidencePreviewUrl && record.evidencePreviewUrl.length > 350_000
          ? null
          : record.evidencePreviewUrl,
    };
    const next = [safeRecord, ...existing];
    try {
      localStorage.setItem(STORAGE_KEYS.COMPLAINTS, JSON.stringify(next));
    } catch {
      // Retry without preview data URL if localStorage quota is tight
      const stripped: ComplaintRecord = { ...safeRecord, evidencePreviewUrl: null };
      const fallback = [stripped, ...existing];
      localStorage.setItem(STORAGE_KEYS.COMPLAINTS, JSON.stringify(fallback));
      return fallback;
    }
    return next;
  },

  deleteComplaint(referenceId: string): ComplaintRecord[] {
    const next = this.getComplaints().filter((item) => item.referenceId !== referenceId);
    localStorage.setItem(STORAGE_KEYS.COMPLAINTS, JSON.stringify(next));
    return next;
  },

  clearAllComplaints(): void {
    localStorage.removeItem(STORAGE_KEYS.COMPLAINTS);
  },
};
