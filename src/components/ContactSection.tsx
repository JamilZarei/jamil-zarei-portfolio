"use client";

import { useState, type FormEvent } from "react";
import {
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  Phone,
  Send,
  ExternalLink,
} from "lucide-react";
import type { Locale } from "@/lib/locale";
import type { ContactChannel } from "@/data/types";
import { portfolioContent } from "@/data/portfolio";
import { uiCopy } from "@/data/ui-copy";
import { SectionHeader } from "./SectionHeader";

function ChannelIcon({ id }: { id: ContactChannel["id"] }) {
  switch (id) {
    case "email":
      return <Mail className="h-4 w-4 text-cyan-300" />;
    case "phone":
      return <Phone className="h-4 w-4 text-amber-300" />;
    case "linkedin":
      return <Linkedin className="h-4 w-4 text-sky-400" />;
    case "github":
      return <Github className="h-4 w-4 text-indigo-300" />;
  }
}

interface SubmitState {
  status: "idle" | "submitting" | "delivered" | "fallback" | "error";
  mailtoHref?: string;
  fieldErrors?: Partial<Record<"name" | "email" | "message", string>>;
}

export function ContactSection({ locale }: { locale: Locale }) {
  const copy = uiCopy[locale];
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");
  const [submitState, setSubmitState] = useState<SubmitState>({
    status: "idle",
  });

  const handleCopy = async (id: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitState({ status: "submitting" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, subject, message, website, locale }),
      });

      const data = (await response.json()) as {
        ok: boolean;
        delivery?: "resend" | "mailto-fallback";
        mailtoHref?: string;
        errors?: Partial<Record<"name" | "email" | "message", string>>;
      };

      if (!response.ok || !data.ok) {
        setSubmitState({ status: "error", fieldErrors: data.errors });
        return;
      }

      if (data.delivery === "resend") {
        setSubmitState({ status: "delivered" });
        setName("");
        setEmail("");
        setSubject("");
        setMessage("");
      } else {
        setSubmitState({ status: "fallback", mailtoHref: data.mailtoHref });
      }
    } catch {
      setSubmitState({ status: "error" });
    }
  };

  return (
    <section id="contact" className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="04"
          eyebrow={copy.contact.eyebrow}
          heading={copy.contact.heading}
          description={copy.contact.description}
        />

        <div className="grid grid-cols-1 items-stretch gap-5 sm:gap-6 lg:grid-cols-12">
          {/* Direct Contact Channels (Equal height column, strictly constrained width) */}
          <div className="glass-surface flex min-w-0 flex-col justify-between overflow-hidden rounded-3xl p-5 sm:p-6 lg:col-span-5">
            <h3 className="text-base font-bold text-white">
              {copy.contact.directTitle}
            </h3>

            <div className="mt-4 flex flex-1 flex-col justify-between gap-3 sm:mt-5">
              {portfolioContent.contactChannels.map((channel) => {
                const isExternal =
                  channel.id === "linkedin" || channel.id === "github";

                return (
                  <div
                    key={channel.id}
                    className="flex min-w-0 items-center justify-between gap-2.5 rounded-2xl border border-white/10 bg-white/[0.04] p-3.5 transition hover:border-cyan-400/35 sm:gap-3 sm:p-4"
                  >
                    <a
                      href={channel.href}
                      target={isExternal ? "_blank" : undefined}
                      rel={isExternal ? "noopener noreferrer" : undefined}
                      className="flex min-w-0 flex-1 items-center gap-3"
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-slate-950/60 sm:h-10 sm:w-10">
                        <ChannelIcon id={channel.id} />
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="text-xs text-slate-300">
                          {channel.label[locale]}
                        </div>
                        <div
                          dir="ltr"
                          className="truncate text-left font-mono text-xs font-medium text-white sm:text-sm"
                        >
                          {channel.value}
                        </div>
                      </div>
                    </a>

                    {channel.copyable ? (
                      <button
                        type="button"
                        onClick={() => handleCopy(channel.id, channel.value)}
                        className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-white/15 bg-white/[0.04] px-2.5 py-1.5 text-xs font-medium text-slate-200 transition hover:border-cyan-400/50 hover:text-cyan-200"
                      >
                        {copiedId === channel.id ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-emerald-400" />
                            <span>{copy.contact.copied}</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" />
                            <span>{copy.contact.copy}</span>
                          </>
                        )}
                      </button>
                    ) : (
                      <a
                        href={channel.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={channel.label[locale]}
                        className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/15 text-slate-300 transition hover:border-cyan-400/50 hover:text-cyan-200"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Interactive Contact Form */}
          <div className="min-w-0 lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="glass-surface flex h-full min-w-0 flex-col justify-between rounded-3xl p-5 sm:p-8"
              noValidate
            >
              <div>
                <h3 className="text-base font-bold text-white">
                  {copy.contact.formTitle}
                </h3>

                {/* Hidden anti-spam honeypot field */}
                <input
                  type="text"
                  name="website"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  className="pointer-events-none absolute -z-10 h-0 w-0 opacity-0"
                />

                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-medium text-slate-200"
                    >
                      {copy.contact.nameLabel}
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={copy.contact.namePlaceholder}
                      className="mt-1.5 w-full rounded-xl border border-white/12 bg-[#070d1c]/90 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-400 focus:border-cyan-400 focus:outline-none"
                    />
                    {submitState.fieldErrors?.name && (
                      <p className="mt-1 text-xs text-rose-400">
                        {submitState.fieldErrors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-medium text-slate-200"
                    >
                      {copy.contact.emailLabel}
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      dir="ltr"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={copy.contact.emailPlaceholder}
                      className="mt-1.5 w-full rounded-xl border border-white/12 bg-[#070d1c]/90 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-400 focus:border-cyan-400 focus:outline-none"
                    />
                    {submitState.fieldErrors?.email && (
                      <p className="mt-1 text-xs text-rose-400">
                        {submitState.fieldErrors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="mt-4">
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-medium text-slate-200"
                  >
                    {copy.contact.subjectLabel}
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder={copy.contact.subjectPlaceholder}
                    className="mt-1.5 w-full rounded-xl border border-white/12 bg-[#070d1c]/90 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-400 focus:border-cyan-400 focus:outline-none"
                  />
                </div>

                <div className="mt-4">
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-medium text-slate-200"
                  >
                    {copy.contact.messageLabel}
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={copy.contact.messagePlaceholder}
                    className="mt-1.5 w-full rounded-xl border border-white/12 bg-[#070d1c]/90 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-400 focus:border-cyan-400 focus:outline-none"
                  />
                  {submitState.fieldErrors?.message && (
                    <p className="mt-1 text-xs text-rose-400">
                      {submitState.fieldErrors.message}
                    </p>
                  )}
                </div>

                {submitState.status === "delivered" && (
                  <div className="mt-4 rounded-xl border border-emerald-400/35 bg-emerald-950/40 px-4 py-3 text-xs text-emerald-200">
                    {copy.contact.successDelivered}
                  </div>
                )}

                {submitState.status === "fallback" && submitState.mailtoHref && (
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-cyan-400/35 bg-cyan-950/40 px-4 py-3 text-xs text-cyan-100">
                    <span>{copy.contact.successFallback}</span>
                    <a
                      href={submitState.mailtoHref}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-cyan-400 px-3 py-1.5 font-semibold text-slate-950 hover:bg-cyan-300"
                    >
                      <Mail className="h-3.5 w-3.5" />
                      <span>{copy.contact.openEmailClient}</span>
                    </a>
                  </div>
                )}

                {submitState.status === "error" && !submitState.fieldErrors && (
                  <div className="mt-4 rounded-xl border border-rose-400/35 bg-rose-950/40 px-4 py-3 text-xs text-rose-200">
                    {copy.contact.errorGeneric}
                  </div>
                )}
              </div>

              <div className="mt-6">
                <button
                  type="submit"
                  disabled={submitState.status === "submitting"}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-cyan-400 px-6 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/20 transition hover:bg-cyan-300 disabled:opacity-60 sm:w-auto"
                >
                  <Send className="h-4 w-4" />
                  <span>
                    {submitState.status === "submitting"
                      ? copy.contact.sending
                      : copy.contact.submit}
                  </span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
