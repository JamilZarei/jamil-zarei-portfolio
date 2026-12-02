import type { Locale } from "./locale";

export interface ContactSubmission {
  name: string;
  email: string;
  subject?: string;
  message: string;
  locale?: Locale;
}

export interface ContactValidationResult {
  valid: boolean;
  errors: Partial<Record<"name" | "email" | "message", string>>;
  sanitized?: ContactSubmission;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateContactSubmission(
  input: Partial<ContactSubmission>
): ContactValidationResult {
  const errors: Partial<Record<"name" | "email" | "message", string>> = {};

  const name = (input.name ?? "").trim();
  const email = (input.email ?? "").trim();
  const subject = (input.subject ?? "").trim();
  const message = (input.message ?? "").trim();

  if (name.length < 2) {
    errors.name = "Name must be at least 2 characters.";
  } else if (name.length > 100) {
    errors.name = "Name must be 100 characters or fewer.";
  }

  if (!EMAIL_PATTERN.test(email)) {
    errors.email = "Please enter a valid email address.";
  }

  if (message.length < 10) {
    errors.message = "Message must be at least 10 characters.";
  } else if (message.length > 2000) {
    errors.message = "Message must be 2000 characters or fewer.";
  }

  if (Object.keys(errors).length > 0) {
    return { valid: false, errors };
  }

  return {
    valid: true,
    errors: {},
    sanitized: {
      name,
      email,
      subject: subject || undefined,
      message,
      locale: input.locale,
    },
  };
}

export function buildMailtoHref(
  toEmail: string,
  submission: ContactSubmission
): string {
  const subject =
    submission.subject || `Portfolio inquiry from ${submission.name}`;
  const body = `From: ${submission.name} (${submission.email})\n\n${submission.message}`;
  const params = new URLSearchParams({ subject, body });
  return `mailto:${toEmail}?${params.toString()}`;
}
