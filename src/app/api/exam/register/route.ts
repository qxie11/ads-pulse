import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { registerCandidate } from "@/lib/exam-store";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const name = String(body?.name ?? "").trim();
    const email = String(body?.email ?? "").trim();
    const locale = String(body?.locale ?? "ru").trim() || "ru";

    if (name.length < 2) {
      return NextResponse.json({ error: "Invalid name" }, { status: 400 });
    }
    if (!EMAIL_REGEX.test(email)) {
      return NextResponse.json({ error: "Invalid email" }, { status: 400 });
    }

    const candidate = await registerCandidate(name, email, false);
    const origin =
      request.headers.get("origin") ||
      (process.env.VERCEL_PROJECT_PRODUCTION_URL
        ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
        : "https://ads-pulse-green.vercel.app");
    const examUrl = `${origin}/${locale}/exam?token=${candidate.id}`;

    let emailSent = false;
    const apiKey = process.env.RESEND_API_KEY;
    if (apiKey) {
      try {
        const resend = new Resend(apiKey);
        await resend.emails.send({
          from: process.env.RESEND_FROM_EMAIL || "Ads Pulse <onboarding@resend.dev>",
          to: email,
          subject: "Ads Pulse — Ваша ссылка на экзамен",
          html: `
            <div style="font-family: sans-serif; max-width: 560px; margin: 0 auto; padding: 24px; color: #0A1628;">
              <h2 style="margin-bottom: 12px;">Регистрация подтверждена</h2>
              <p>Здравствуйте, <strong>${name}</strong>!</p>
              <p>Перейдите по вашей персональной ссылке, чтобы начать экзамен (30 вопросов):</p>
              <p style="margin: 24px 0;">
                <a href="${examUrl}" style="display: inline-block; background: #0A1628; color: #ffffff; padding: 12px 24px; border-radius: 10px; text-decoration: none; font-weight: 600;">
                  Начать экзамен
                </a>
              </p>
              <p style="font-size: 12px; color: #64748b;">Или скопируйте ссылку: ${examUrl}</p>
            </div>
          `,
        });
        emailSent = true;
      } catch (err) {
        console.error("Resend email error:", err);
      }
    }

    return NextResponse.json({
      registered: true,
      email: candidate.email,
      emailSent,
    });
  } catch {
    return NextResponse.json({ error: "Bad request" }, { status: 400 });
  }
}
