import { prisma } from "@/lib/prisma";

export interface ContactLeadItem {
  id: string;
  name: string;
  email: string;
  vertical: string;
  geos: string;
  brief: string;
  emailSent: boolean;
  createdAt: string;
}

const globalStore = globalThis as unknown as {
  __adsPulseContactStore?: ContactLeadItem[];
};

function getMemoryStore(): ContactLeadItem[] {
  if (!globalStore.__adsPulseContactStore) {
    globalStore.__adsPulseContactStore = [];
  }
  return globalStore.__adsPulseContactStore;
}

function hasValidDb(): boolean {
  const url = process.env.DATABASE_URL ?? "";
  return Boolean(url && !url.includes("[YOUR-PASSWORD]") && !url.includes("[PASSWORD]"));
}

export async function saveContactLead(data: {
  name: string;
  email: string;
  vertical: string;
  geos: string;
  brief: string;
  emailSent: boolean;
}): Promise<ContactLeadItem> {
  if (hasValidDb()) {
    try {
      const created = await prisma.contactLead.create({ data });
      return {
        ...created,
        createdAt: created.createdAt.toISOString(),
      };
    } catch (err) {
      console.error("Prisma saveContactLead fallback:", err);
    }
  }

  const entry: ContactLeadItem = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    ...data,
    createdAt: new Date().toISOString(),
  };
  getMemoryStore().unshift(entry);
  return entry;
}

export async function getAllContactLeads(): Promise<ContactLeadItem[]> {
  if (hasValidDb()) {
    try {
      const rows = await prisma.contactLead.findMany({
        orderBy: { createdAt: "desc" },
      });
      return rows.map((r) => ({
        ...r,
        createdAt: r.createdAt.toISOString(),
      }));
    } catch (err) {
      console.error("Prisma getAllContactLeads fallback:", err);
    }
  }
  return getMemoryStore();
}
