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
    let emailError: string | undefined;
    const apiKey = process.env.RESEND_API_KEY;
    if (apiKey) {
      try {
        const resend = new Resend(apiKey);
        const { error } = await resend.emails.send({
          from: process.env.RESEND_FROM_EMAIL || "Ads Pulse <onboarding@resend.dev>",
          to: email,
          subject: "Ads Pulse — Ваша ссылка на экзамен",
          html: `
            <div style="background:#F8FAFC;padding:40px 16px;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#0A1628;">
              <div style="max-width:580px;margin:0 auto;background:#FFFFFF;border-radius:20px;overflow:hidden;border:1px solid #E2E8F0;box-shadow:0 16px 40px -12px rgba(10,22,40,0.12);">
                <div style="background:linear-gradient(135deg,#0A1628 0%,#1E3A8A 100%);padding:32px 36px;color:#FFFFFF;">
                  <div style="font-size:11px;letter-spacing:0.16em;text-transform:uppercase;color:#93C5FD;font-weight:700;">
                    ADS PULSE ACADEMY
                  </div>
                  <h1 style="margin:10px 0 0;font-size:24px;font-weight:800;letter-spacing:-0.02em;">
                    Доступ к экзамену открыт
                  </h1>
                </div>

                <div style="padding:32px 36px;">
                  <p style="margin:0 0 16px;font-size:15px;line-height:1.6;color:#334155;">
                    Здравствуйте, <strong style="color:#0A1628;">${name}</strong>!
                  </p>
                  <p style="margin:0 0 24px;font-size:15px;line-height:1.6;color:#334155;">
                    Ваша регистрация подтверждена. Ниже — ваша персональная ссылка для прохождения аттестационного теста.
                  </p>

                  <div style="background:#F8FAFC;border:1px solid #E2E8F0;border-radius:14px;padding:18px 20px;margin-bottom:28px;">
                    <div style="font-size:12px;color:#64748B;margin-bottom:6px;">Параметры экзамена:</div>
                    <div style="font-size:14px;color:#0A1628;font-weight:600;">30 вопросов • Пошаговый режим • Анти-чит защита</div>
                  </div>

                  <div style="text-align:center;margin:28px 0;">
                    <a href="${examUrl}" style="display:inline-block;background:#0A1628;color:#FFFFFF;padding:14px 32px;border-radius:12px;text-decoration:none;font-weight:700;font-size:15px;box-shadow:0 5px 0 #040A14;">
                      Начать экзамен →
                    </a>
                  </div>

                  <p style="margin:24px 0 0;font-size:12px;color:#64748B;word-break:break-all;">
                    Если кнопка не работает, скопируйте ссылку:<br/>
                    <a href="${examUrl}" style="color:#1D4ED8;">${examUrl}</a>
                  </p>
                </div>

                <div style="background:#F1F5F9;padding:18px 36px;font-size:12px;color:#64748B;text-align:center;">
                  Ads Pulse • Berlin • Warsaw • Prague • Milan
                </div>
              </div>
            </div>
          `,
        });
        if (error) {
          emailError = error.message;
          console.error("Resend API error:", error);
          // Fallback in Resend sandbox mode: notify owner email with exam link
          const ownerEmail =
            process.env.ADMIN_NOTIFY_EMAIL || "genia1103200111032001@gmail.com";
          const fallback = await resend.emails.send({
            from: "Ads Pulse <onboarding@resend.dev>",
            to: ownerEmail,
            subject: `Exam Registration: ${name} (${email})`,
            html: `<p><strong>Candidate:</strong> ${name} (${email})</p><p><strong>Exam Link:</strong> <a href="${examUrl}">${examUrl}</a></p>`,
          });
          if (!fallback.error) emailSent = true;
        } else {
          emailSent = true;
        }
      } catch (err) {
        emailError = err instanceof Error ? err.message : "Unknown email error";
        console.error("Resend email error:", err);
      }
    }

    return NextResponse.json({
      registered: true,
      email: candidate.email,
      emailSent,
      emailError,
    });
  } catch {
    return NextResponse.json({ error: "Bad request" }, { status: 400 });
  }
}
