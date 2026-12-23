import { NextRequest, NextResponse } from "next/server";
import { getAllSubmissions } from "@/lib/exam-store";

export async function GET(request: NextRequest) {
  const password = request.headers.get("x-admin-password") ?? "";
  const expected = process.env.ADMIN_PASSWORD || "adspulse-admin";

  if (password !== expected) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  return NextResponse.json({ submissions: await getAllSubmissions() });
}
