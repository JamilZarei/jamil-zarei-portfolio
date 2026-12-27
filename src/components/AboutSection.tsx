"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  Award,
  Briefcase,
  Cpu,
  ExternalLink,
  GraduationCap,
  ShieldCheck,
} from "lucide-react";
import type { Locale } from "@/lib/locale";
import { portfolioContent } from "@/data/portfolio";
import { uiCopy } from "@/data/ui-copy";
import { SectionHeader } from "./SectionHeader";

type TimelineFilter = "all" | "experience" | "education";

const MILESTONE_MONIKER: Record<string, string> = {
  "supervision-hydrocarbon": "SHR",
  "eogpc-research": "EOGPC",
  "sharif-msc": "SUT",
  "put-bsc": "PUT",
};

export function AboutSection({ locale }: { locale: Locale }) {
  const [filter, setFilter] = useState<TimelineFilter>("all");
  const { about, profile, milestones, credentials } = portfolioContent;
  const copy = uiCopy[locale];

  const visibleMilestones =
    filter === "all"
      ? milestones
      : milestones.filter((item) => item.kind === filter);

  const honors = credentials.filter((c) => c.kind === "honor");
  const certifications = credentials.filter((c) => c.kind === "certification");

  return (
    <section id="about" className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="01"
          eyebrow={about.eyebrow[locale]}
          heading={about.heading[locale]}
        />

        {/* Top Portrait + Editorial Bio Grid */}
        <div className="grid items-stretch gap-6 lg:grid-cols-12">
          {/* Studio Color-Graded & Vignetted Portrait */}
          <div className="min-w-0 lg:col-span-4">
            <div className="glass-surface h-full overflow-hidden rounded-3xl p-2.5">
              <div className="relative aspect-[4/4.2] w-full overflow-hidden rounded-2xl bg-[#050811] sm:aspect-auto sm:h-full sm:min-h-[390px]">
                <Image
                  src={profile.portraitPath}
                  alt={profile.name[locale]}
                  fill
                  sizes="(max-width: 1024px) 100vw, 360px"
                  className="object-cover object-[50%_18%] brightness-[0.92] contrast-[1.08] saturate-[0.84]"
                  priority
                />
                {/* Cool dark-studio color blend + radial vignette to melt indoor background into obsidian */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_38%,transparent_36%,rgba(5,8,17,0.88)_100%)]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050811] via-[#050811]/20 to-[#081b2e]/35"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-cyan-300/20"
                />

                <div className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-2 border-t border-white/15 pt-3">
                  <div>
                    <div className="text-sm font-bold text-white sm:text-base">
                      {profile.name[locale]}
                    </div>
                    <div className="text-xs text-cyan-300">
                      {profile.headline[locale]}
                    </div>
                  </div>
                  <span
                    dir="ltr"
                    className="rounded-md border border-amber-400/30 bg-amber-400/10 px-2 py-0.5 font-mono text-[10px] font-semibold text-amber-200"
                  >
                    MSc · SUT
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Open-Flow Bio & Software Path (Zero Box-in-Box Nesting) */}
          <div className="min-w-0 lg:col-span-8">
            <div className="glass-surface flex h-full flex-col justify-between rounded-3xl p-6 sm:p-8">
              <div className="body-copy space-y-4 text-sm leading-7 text-slate-200 sm:text-base sm:leading-8">
                {about.paragraphs[locale].map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>

              {/* Integrated Accent Block (vertical hairline instead of nested card) */}
              <div className="mt-7 border-s-2 border-cyan-400/70 ps-5 pt-1">
                <div className="flex items-center gap-2 text-sm font-semibold text-cyan-300">
                  <Cpu className="h-4 w-4 shrink-0" />
                  <span>{about.learningPathHeading[locale]}</span>
                </div>
                <p className="body-copy mt-2 text-sm leading-7 text-slate-300">
                  {about.learningPathBody[locale]}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Real Chronological Vertical Timeline */}
        <div className="mt-16 sm:mt-20">
          <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-5 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-semibold tracking-wide text-cyan-400">
                {locale === "fa" ? "خط زمانی" : "Chronology"}
              </span>
              <h3 className="mt-1 text-2xl font-bold text-white sm:text-3xl">
                {copy.about.timelineTitle}
              </h3>
            </div>

            <div className="grid grid-cols-3 rounded-xl border border-white/10 bg-[#080f1f]/80 p-1 sm:inline-flex">
              {(
                [
                  ["all", copy.about.allTab],
                  ["experience", copy.about.experienceTab],
                  ["education", copy.about.educationTab],
                ] as const
              ).map(([value, label]) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => setFilter(value)}
                  className={`rounded-lg px-3 py-1.5 text-center text-xs font-medium transition sm:px-4 ${
                    filter === value
                      ? "bg-cyan-400 text-slate-950"
                      : "text-slate-300 hover:text-white"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="relative mt-8 ps-7 sm:ps-10">
            {/* Continuous vertical timeline axis */}
            <div
              aria-hidden="true"
              className="absolute start-2.5 top-2 bottom-2 w-px bg-gradient-to-b from-cyan-400/70 via-indigo-400/40 to-amber-400/60 sm:start-4"
            />

            <div className="space-y-6">
              {visibleMilestones.map((item, idx) => {
                const isExp = item.kind === "experience";
                const Icon = isExp ? Briefcase : GraduationCap;
                const moniker = MILESTONE_MONIKER[item.id] ?? "PRO";

                return (
                  <motion.article
                    key={item.id}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.4, delay: idx * 0.05 }}
                    className="relative"
                  >
                    {/* Glowing chronological node on the axis */}
                    <span
                      aria-hidden="true"
                      className={`absolute -start-[1.6rem] top-6 flex h-4 w-4 items-center justify-center rounded-full border-2 bg-[#050811] sm:-start-[2.05rem] ${
                        isExp
                          ? "border-cyan-400 shadow-[0_0_12px_rgba(34,211,238,0.65)]"
                          : "border-amber-400 shadow-[0_0_12px_rgba(251,191,36,0.65)]"
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          isExp ? "bg-cyan-300" : "bg-amber-300"
                        }`}
                      />
                    </span>

                    <div className="glass-panel glass-panel-hover rounded-2xl p-5 sm:p-6">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span
                            dir="ltr"
                            className={`inline-flex h-8 min-w-[2.5rem] items-center justify-center rounded-lg border px-2 font-mono text-[11px] font-bold ${
                              isExp
                                ? "border-cyan-400/35 bg-cyan-400/10 text-cyan-200"
                                : "border-amber-400/35 bg-amber-400/10 text-amber-200"
                            }`}
                          >
                            {moniker}
                          </span>
                          <span
                            className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-medium ${
                              isExp
                                ? "border-cyan-400/25 bg-cyan-400/10 text-cyan-200"
                                : "border-amber-400/25 bg-amber-400/10 text-amber-200"
                            }`}
                          >
                            <Icon className="h-3.5 w-3.5" />
                            <span>{item.period[locale]}</span>
                          </span>
                        </div>
                        <span className="text-xs text-slate-400">
                          {item.location[locale]}
                        </span>
                      </div>

                      <h4 className="mt-4 text-base font-bold text-white sm:text-lg">
                        {item.title[locale]}
                      </h4>
                      <p className="mt-1 text-sm font-medium text-cyan-300/95">
                        {item.organization[locale]}
                      </p>
                      <p className="body-copy mt-3 text-sm leading-relaxed text-slate-200/90">
                        {item.summary[locale]}
                      </p>

                      <ul className="body-copy mt-3.5 space-y-1.5 text-xs leading-relaxed text-slate-300">
                        {item.highlights[locale].map((line, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400/80" />
                            <span>{line}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-5 flex flex-wrap gap-1.5">
                        {item.tags.map((tag) => (
                          <span
                            key={tag}
                            dir="ltr"
                            className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[11px] text-slate-200"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </div>

        {/* Prestigious Honors Showcase (Gold Distinction) */}
        <div className="mt-16">
          <div className="flex items-center gap-3">
            <Award className="h-5 w-5 text-amber-400" />
            <h3 className="text-2xl font-bold text-white">
              {copy.about.honorsTitle}
            </h3>
          </div>

          <div className="mt-5 grid items-stretch gap-5 md:grid-cols-2">
            {honors.map((cred) => (
              <div
                key={cred.id}
                className="glass-honor relative flex h-full min-w-0 flex-col overflow-hidden rounded-2xl p-6"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -end-10 -top-10 h-32 w-32 rounded-full bg-amber-400/10 blur-2xl"
                />
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/35 bg-amber-400/15 px-3 py-1 text-xs font-semibold text-amber-200">
                    <Award className="h-3.5 w-3.5" />
                    {copy.about.honorsLabel}
                  </span>
                  <span className="text-xs text-amber-200/80">
                    {cred.date[locale]}
                  </span>
                </div>

                <h4 className="mt-4 text-lg font-bold text-white">
                  {cred.title[locale]}
                </h4>
                <p className="mt-1 text-xs font-medium text-amber-300/90">
                  {cred.issuer[locale]}
                </p>
                {cred.detail && (
                  <p className="body-copy mt-3 text-sm leading-relaxed text-slate-200">
                    {cred.detail[locale]}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Certifications (Clean Compact 2x3 Grid) */}
        <div className="mt-14">
          <div className="flex items-center gap-3">
            <ShieldCheck className="h-5 w-5 text-cyan-400" />
            <h3 className="text-xl font-bold text-white sm:text-2xl">
              {copy.about.certificationsTitle}
            </h3>
          </div>

          <div className="mt-5 grid items-stretch gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {certifications.map((cred) => (
              <div
                key={cred.id}
                className="glass-panel glass-panel-hover flex h-full min-w-0 flex-col rounded-2xl p-5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-indigo-300">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    {copy.about.certificationsLabel}
                  </span>
                  <span className="text-[11px] text-slate-400">
                    {cred.date[locale]}
                  </span>
                </div>

                <h4 className="mt-3 text-sm font-semibold text-white">
                  {cred.title[locale]}
                </h4>
                <p className="mt-1 text-xs font-medium text-cyan-300/90">
                  {cred.issuer[locale]}
                </p>
                {cred.detail && (
                  <p className="body-copy mt-2 text-xs leading-relaxed text-slate-300">
                    {cred.detail[locale]}
                  </p>
                )}

                {cred.url && (
                  <a
                    href={cred.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-auto inline-flex items-center gap-1 pt-4 text-xs font-medium text-cyan-300 hover:text-cyan-200"
                  >
                    <span>{copy.about.verifyCredential}</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
