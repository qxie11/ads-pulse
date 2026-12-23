import fs from "fs";

export interface ExamSubmission {
  id: string;
  name: string;
  email: string;
  registeredAt: string;
  emailSent: boolean;
  score?: number;
  total?: number;
  percentage?: number;
  passed?: boolean;
  submittedAt?: string;
}

const STORE_PATH = "/tmp/ads-pulse-exam.json";

const globalStore = globalThis as unknown as {
  __adsPulseExamStore?: ExamSubmission[];
};

function loadStore(): ExamSubmission[] {
  if (globalStore.__adsPulseExamStore) {
    return globalStore.__adsPulseExamStore;
  }
  try {
    if (fs.existsSync(STORE_PATH)) {
      const raw = fs.readFileSync(STORE_PATH, "utf-8");
      const parsed = JSON.parse(raw) as ExamSubmission[];
      globalStore.__adsPulseExamStore = parsed;
      return parsed;
    }
  } catch {
    // ignore read errors
  }
  globalStore.__adsPulseExamStore = [];
  return globalStore.__adsPulseExamStore;
}

function saveStore(items: ExamSubmission[]) {
  globalStore.__adsPulseExamStore = items;
  try {
    fs.writeFileSync(STORE_PATH, JSON.stringify(items, null, 2), "utf-8");
  } catch {
    // ignore write errors on read-only fs
  }
}

export function registerCandidate(
  name: string,
  email: string,
  emailSent: boolean
): ExamSubmission {
  const items = loadStore();
  const entry: ExamSubmission = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    name,
    email,
    registeredAt: new Date().toISOString(),
    emailSent,
  };
  items.unshift(entry);
  saveStore(items);
  return entry;
}

export function saveExamResult(
  candidateId: string,
  score: number,
  total: number
): ExamSubmission | null {
  const items = loadStore();
  const target = items.find((i) => i.id === candidateId);
  if (!target) return null;
  target.score = score;
  target.total = total;
  target.percentage = Math.round((score / total) * 100);
  target.passed = target.percentage >= 80;
  target.submittedAt = new Date().toISOString();
  saveStore(items);
  return target;
}

export function getAllSubmissions(): ExamSubmission[] {
  return loadStore();
}
