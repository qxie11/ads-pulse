import { prisma } from "@/lib/prisma";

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
  disqualified?: boolean;
  submittedAt?: string;
}

const globalStore = globalThis as unknown as {
  __adsPulseExamStore?: ExamSubmission[];
};

function getMemoryStore(): ExamSubmission[] {
  if (!globalStore.__adsPulseExamStore) {
    globalStore.__adsPulseExamStore = [];
  }
  return globalStore.__adsPulseExamStore;
}

function hasValidDb(): boolean {
  const url = process.env.DATABASE_URL ?? "";
  return Boolean(url && !url.includes("[YOUR-PASSWORD]") && !url.includes("[PASSWORD]"));
}

export async function registerCandidate(
  name: string,
  email: string,
  emailSent: boolean
): Promise<ExamSubmission> {
  if (hasValidDb()) {
    try {
      const created = await prisma.examSubmission.create({
        data: { name, email, emailSent },
      });
      return {
        id: created.id,
        name: created.name,
        email: created.email,
        emailSent: created.emailSent,
        registeredAt: created.registeredAt.toISOString(),
      };
    } catch (err) {
      console.error("Prisma registerCandidate fallback:", err);
    }
  }

  const entry: ExamSubmission = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    name,
    email,
    registeredAt: new Date().toISOString(),
    emailSent,
  };
  getMemoryStore().unshift(entry);
  return entry;
}

export async function saveExamResult(
  candidateId: string,
  score: number,
  total: number,
  disqualified = false
): Promise<ExamSubmission | null> {
  const percentage = Math.round((score / total) * 100);
  const passed = !disqualified && percentage >= 80;

  if (hasValidDb()) {
    try {
      const updated = await prisma.examSubmission.update({
        where: { id: candidateId },
        data: {
          score,
          total,
          percentage,
          passed,
          disqualified,
          submittedAt: new Date(),
        },
      });
      return {
        id: updated.id,
        name: updated.name,
        email: updated.email,
        emailSent: updated.emailSent,
        registeredAt: updated.registeredAt.toISOString(),
        score: updated.score ?? undefined,
        total: updated.total ?? undefined,
        percentage: updated.percentage ?? undefined,
        passed: updated.passed ?? undefined,
        disqualified: updated.disqualified,
        submittedAt: updated.submittedAt?.toISOString(),
      };
    } catch (err) {
      console.error("Prisma saveExamResult fallback:", err);
    }
  }

  const target = getMemoryStore().find((i) => i.id === candidateId);
  if (!target) return null;
  target.score = score;
  target.total = total;
  target.percentage = percentage;
  target.passed = passed;
  target.disqualified = disqualified;
  target.submittedAt = new Date().toISOString();
  return target;
}

export async function getAllSubmissions(): Promise<ExamSubmission[]> {
  if (hasValidDb()) {
    try {
      const rows = await prisma.examSubmission.findMany({
        orderBy: { registeredAt: "desc" },
      });
      return rows.map((r) => ({
        id: r.id,
        name: r.name,
        email: r.email,
        emailSent: r.emailSent,
        registeredAt: r.registeredAt.toISOString(),
        score: r.score ?? undefined,
        total: r.total ?? undefined,
        percentage: r.percentage ?? undefined,
        passed: r.passed ?? undefined,
        disqualified: r.disqualified,
        submittedAt: r.submittedAt?.toISOString(),
      }));
    } catch (err) {
      console.error("Prisma getAllSubmissions fallback:", err);
    }
  }

  return getMemoryStore();
}
