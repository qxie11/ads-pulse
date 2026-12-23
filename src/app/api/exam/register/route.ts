import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { registerCandidate } from "@/lib/exam-store";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const name = String(body?.name ?? "").trim();
    const email = String(body?.email ?? "").trim();

    if (name.length < 2) {
      return NextResponse.json({ error: "Invalid name" }, { status: 400 });
    }
    if (!EMAIL_REGEX.test(email)) {
      return NextResponse.json({ error: "Invalid email" }, { status: 400 });
    }

    let emailSent = false;
    const apiKey = process.env.RESEND_API_KEY;
    if (apiKey) {
      try {
        const resend = new Resend(apiKey);
        await resend.emails.send({
          from: process.env.RESEND_FROM_EMAIL || "Ads Pulse <onboarding@resend.dev>",
          to: email,
          subject: "Ads Pulse — Подтверждение регистрации на экзамен",
          html: `
            <div style="font-family: sans-serif; max-width: 560px; margin: 0 auto; padding: 24px; color: #0A1628;">
              <h2 style="margin-bottom: 12px;">Регистрация подтверждена</h2>
              <p>Здравствуйте, <strong>${name}</strong>!</p>
              <p>Вы успешно зарегистрированы на экзамен по performance-маркетингу и media buying в <strong>Ads Pulse</strong> (30 вопросов).</p>
              <p style="margin-top: 20px; color: #475569; font-size: 13px;">Команда Ads Pulse</p>
            </div>
          `,
        });
        emailSent = true;
      } catch (err) {
        console.error("Resend email error:", err);
      }
    }

    const candidate = await registerCandidate(name, email, emailSent);
    return NextResponse.json({
      candidateId: candidate.id,
      name: candidate.name,
      email: candidate.email,
      emailSent,
    });
  } catch {
    return NextResponse.json({ error: "Bad request" }, { status: 400 });
  }
}
