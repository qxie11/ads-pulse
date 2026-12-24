import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { saveContactLead } from "@/lib/contact-store";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const name = String(body?.name ?? "").trim();
    const email = String(body?.email ?? "").trim();
    const vertical = String(body?.vertical ?? "").trim();
    const geos = String(body?.geos ?? "").trim();
    const brief = String(body?.brief ?? "").trim();

    if (name.length < 2 || !EMAIL_REGEX.test(email) || geos.length < 2 || brief.length < 15) {
      return NextResponse.json({ error: "Invalid form fields" }, { status: 400 });
    }

    let emailSent = false;
    let emailError: string | undefined;
    const apiKey = process.env.RESEND_API_KEY;
    if (apiKey) {
      try {
        const resend = new Resend(apiKey);
        const { error } = await resend.emails.send({
          from: process.env.RESEND_FROM_EMAIL || "Ads Pulse <onboarding@resend.dev>",
          to: email,
          subject: "Ads Pulse — We received your campaign brief",
          html: `
            <div style="background:#F8FAFC;padding:40px 16px;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#0A1628;">
              <div style="max-width:580px;margin:0 auto;background:#FFFFFF;border-radius:20px;overflow:hidden;border:1px solid #E2E8F0;">
                <div style="background:linear-gradient(135deg,#0A1628 0%,#1E3A8A 100%);padding:32px 36px;color:#FFFFFF;">
                  <div style="font-size:11px;letter-spacing:0.16em;text-transform:uppercase;color:#93C5FD;font-weight:700;">ADS PULSE</div>
                  <h1 style="margin:10px 0 0;font-size:24px;font-weight:800;">Campaign Brief Received</h1>
                </div>
                <div style="padding:32px 36px;">
                  <p style="margin:0 0 16px;font-size:15px;line-height:1.6;color:#334155;">
                    Hi <strong>${name}</strong>, thank you for reaching out. Our European media buying team will review your brief and respond within 24 hours.
                  </p>
                  <div style="background:#F8FAFC;border:1px solid #E2E8F0;border-radius:14px;padding:18px 20px;font-size:14px;color:#0A1628;">
                    <div><strong>Vertical:</strong> ${vertical}</div>
                    <div style="margin-top:6px;"><strong>Target Geos:</strong> ${geos}</div>
                  </div>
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
          console.error("Resend contact API error:", error);
          // Fallback in Resend sandbox mode: notify owner email
          const ownerEmail =
            process.env.ADMIN_NOTIFY_EMAIL || "genia1103200111032001@gmail.com";
          const fallback = await resend.emails.send({
            from: "Ads Pulse <onboarding@resend.dev>",
            to: ownerEmail,
            subject: `New Lead: ${name} (${vertical})`,
            html: `<p><strong>Name:</strong> ${name}</p><p><strong>Email:</strong> ${email}</p><p><strong>Vertical:</strong> ${vertical}</p><p><strong>Geos:</strong> ${geos}</p><p><strong>Brief:</strong> ${brief}</p>`,
          });
          if (!fallback.error) emailSent = true;
        } else {
          emailSent = true;
        }
      } catch (err) {
        emailError = err instanceof Error ? err.message : "Unknown email error";
        console.error("Resend contact error:", err);
      }
    }

    const lead = await saveContactLead({
      name,
      email,
      vertical,
      geos,
      brief,
      emailSent,
    });

    return NextResponse.json({ ok: true, id: lead.id, emailSent, emailError });
  } catch {
    return NextResponse.json({ error: "Bad request" }, { status: 400 });
  }
}
