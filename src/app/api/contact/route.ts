import { NextResponse } from "next/server";
import {
  buildMailtoHref,
  validateContactSubmission,
  type ContactSubmission,
} from "@/lib/contact";
import { portfolioContent } from "@/data/portfolio";

export async function POST(request: Request) {
  let body: Partial<ContactSubmission>;
  try {
    body = (await request.json()) as Partial<ContactSubmission>;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  const validation = validateContactSubmission(body);
  if (validation.isSpam) {
    return NextResponse.json({ ok: true, delivery: "ignored" });
  }

  if (!validation.valid || !validation.sanitized) {
    return NextResponse.json(
      { ok: false, errors: validation.errors },
      { status: 400 }
    );
  }

  const submission = validation.sanitized;
  const toEmail =
    process.env.CONTACT_TO_EMAIL || portfolioContent.profile.email;
  const resendApiKey = process.env.RESEND_API_KEY;

  if (resendApiKey) {
    try {
      const fromEmail =
        process.env.CONTACT_FROM_EMAIL || "portfolio@jamilzarei.dev";
      const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [toEmail],
          reply_to: submission.email,
          subject:
            submission.subject ||
            `Portfolio Inquiry from ${submission.name}`,
          text: `Name: ${submission.name}\nEmail: ${submission.email}\n\n${submission.message}`,
        }),
      });

      if (response.ok) {
        return NextResponse.json({ ok: true, delivery: "resend" });
      }
    } catch {
      // Fall through cleanly to mailto fallback
    }
  }

  const mailtoHref = buildMailtoHref(toEmail, submission);
  return NextResponse.json({
    ok: true,
    delivery: "mailto-fallback",
    mailtoHref,
  });
}
