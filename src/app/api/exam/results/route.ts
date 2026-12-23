import { NextRequest, NextResponse } from "next/server";
import { getAllSubmissions } from "@/lib/exam-store";

export async function GET(request: NextRequest) {
  const login = request.headers.get("x-admin-login") ?? "";
  const password = request.headers.get("x-admin-password") ?? "";

  const expectedLogin = process.env.ADMIN_LOGIN || "admin";
  const expectedPassword = process.env.ADMIN_PASSWORD || "123456";

  if (login !== expectedLogin || password !== expectedPassword) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  return NextResponse.json({ submissions: await getAllSubmissions() });
}
