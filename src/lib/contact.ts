import type { Locale } from "./locale";

export interface ContactSubmission {
  name: string;
  email: string;
  subject?: string;
  message: string;
  locale?: Locale;
  /** Hidden anti-spam honeypot field; legitimate visitors leave this empty. */
  website?: string;
}

export interface ContactValidationResult {
  valid: boolean;
  isSpam?: boolean;
  errors: Partial<Record<"name" | "email" | "message", string>>;
  sanitized?: ContactSubmission;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const VALIDATION_MESSAGES: Record<
  Locale,
  {
    nameShort: string;
    nameLong: string;
    emailInvalid: string;
    messageShort: string;
    messageLong: string;
  }
> = {
  en: {
    nameShort: "Name must be at least 2 characters.",
    nameLong: "Name must be 100 characters or fewer.",
    emailInvalid: "Please enter a valid email address.",
    messageShort: "Message must be at least 10 characters.",
    messageLong: "Message must be 2000 characters or fewer.",
  },
  fa: {
    nameShort: "نام باید حداقل ۲ کاراکتر باشد.",
    nameLong: "نام نباید بیشتر از ۱۰۰ کاراکتر باشد.",
    emailInvalid: "لطفاً یک آدرس ایمیل معتبر وارد کنید.",
    messageShort: "پیام باید حداقل ۱۰ کاراکتر باشد.",
    messageLong: "پیام نباید بیشتر از ۲۰۰۰ کاراکتر باشد.",
  },
};

export function validateContactSubmission(
  input: Partial<ContactSubmission>
): ContactValidationResult {
  if ((input.website ?? "").trim().length > 0) {
    return { valid: true, isSpam: true, errors: {} };
  }

  const locale: Locale = input.locale === "fa" ? "fa" : "en";
  const msg = VALIDATION_MESSAGES[locale];
  const errors: Partial<Record<"name" | "email" | "message", string>> = {};

  const name = (input.name ?? "").trim();
  const email = (input.email ?? "").trim();
  const subject = (input.subject ?? "").trim();
  const message = (input.message ?? "").trim();

  if (name.length < 2) {
    errors.name = msg.nameShort;
  } else if (name.length > 100) {
    errors.name = msg.nameLong;
  }

  if (!EMAIL_PATTERN.test(email)) {
    errors.email = msg.emailInvalid;
  }

  if (message.length < 10) {
    errors.message = msg.messageShort;
  } else if (message.length > 2000) {
    errors.message = msg.messageLong;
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
      locale,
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
