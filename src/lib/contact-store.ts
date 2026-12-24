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

export async function saveContactLead(data: {
  name: string;
  email: string;
  vertical: string;
  geos: string;
  brief: string;
  emailSent: boolean;
}): Promise<ContactLeadItem> {
  if (process.env.DATABASE_URL) {
    const created = await prisma.contactLead.create({ data });
    return {
      ...created,
      createdAt: created.createdAt.toISOString(),
    };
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
  if (process.env.DATABASE_URL) {
    const rows = await prisma.contactLead.findMany({
      orderBy: { createdAt: "desc" },
    });
    return rows.map((r) => ({
      ...r,
      createdAt: r.createdAt.toISOString(),
    }));
  }
  return getMemoryStore();
}
