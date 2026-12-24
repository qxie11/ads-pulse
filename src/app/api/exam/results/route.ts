import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { getAllSubmissions } from "@/lib/exam-store";
import { getAllContactLeads } from "@/lib/contact-store";

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const [submissions, leads] = await Promise.all([
    getAllSubmissions(),
    getAllContactLeads(),
  ]);

  return NextResponse.json({ submissions, leads });
}
