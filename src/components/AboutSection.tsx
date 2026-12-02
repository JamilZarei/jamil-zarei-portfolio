"use client";

import { useState } from "react";
import Image from "next/image";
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

type TimelineFilter = "all" | "experience" | "education";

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
    <section id="about" className="relative py-14 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Top Bio + Portrait Grid (Symmetric Equal Height) */}
        <div className="grid items-stretch gap-5 sm:gap-6 lg:grid-cols-12">
          {/* Portrait Card */}
          <div className="min-w-0 lg:col-span-4">
            <div className="glass-surface h-full overflow-hidden rounded-3xl p-2.5 sm:p-3">
              <div className="relative aspect-[4/4.1] w-full overflow-hidden rounded-2xl bg-slate-900 sm:aspect-auto sm:h-full sm:min-h-[380px]">
                <Image
                  src={profile.portraitPath}
                  alt={profile.name[locale]}
                  fill
                  sizes="(max-width: 1024px) 100vw, 360px"
                  className="object-cover object-[50%_18%]"
                  priority
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060913]/85 via-transparent to-transparent" />
                <div className="absolute inset-x-3 bottom-3 rounded-xl border border-white/10 bg-[#060913]/70 px-3.5 py-2 backdrop-blur-md sm:inset-x-4 sm:bottom-4 sm:px-4 sm:py-2.5">
                  <div className="text-sm font-semibold text-white sm:text-base">
                    {profile.name[locale]}
                  </div>
                  <div className="text-xs text-cyan-300">
                    {profile.headline[locale]}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bio & Programming Card */}
          <div className="min-w-0 lg:col-span-8">
            <div className="glass-surface flex h-full flex-col justify-between rounded-3xl p-5 sm:p-8">
              <div>
                <span className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-400">
                  {about.eyebrow[locale]}
                </span>
                <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                  {about.heading[locale]}
                </h2>

                <div className="mt-4 space-y-3.5 text-sm leading-relaxed text-slate-200 sm:mt-5 sm:space-y-4 sm:text-base md:text-justify">
                  {about.paragraphs[locale].map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                </div>
              </div>

              {/* Learning Path Card */}
              <div className="mt-6 rounded-2xl border border-cyan-400/20 bg-white/[0.03] p-4 sm:p-5">
                <div className="flex items-start gap-2.5 text-sm font-semibold text-cyan-300">
                  <Cpu className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{about.learningPathHeading[locale]}</span>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-200/95 md:text-justify">
                  {about.learningPathBody[locale]}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Experience & Education Timeline */}
        <div className="mt-10 sm:mt-14">
          <div className="glass-surface flex flex-col justify-between gap-3 rounded-2xl px-4 py-4 sm:flex-row sm:items-center sm:px-6">
            <h3 className="text-lg font-bold text-white sm:text-2xl">
              {copy.about.timelineTitle}
            </h3>

            <div className="grid grid-cols-3 rounded-xl border border-white/10 bg-slate-950/60 p-1 sm:inline-flex">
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
                  className={`rounded-lg px-2.5 py-1.5 text-center text-xs font-medium transition sm:px-3.5 ${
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

          <div className="mt-5 grid items-stretch gap-4 sm:mt-6 sm:gap-5 md:grid-cols-2">
            {visibleMilestones.map((item) => {
              const Icon = item.kind === "experience" ? Briefcase : GraduationCap;
              const badgeColor =
                item.kind === "experience"
                  ? "text-cyan-300 border-cyan-400/30 bg-cyan-400/10"
                  : "text-amber-300 border-amber-400/30 bg-amber-400/10";

              return (
                <article
                  key={item.id}
                  className="glass-panel glass-panel-hover flex h-full min-w-0 flex-col rounded-2xl p-5 sm:p-6"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div
                      className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-medium ${badgeColor}`}
                    >
                      <Icon className="h-3.5 w-3.5" />
                      <span>{item.period[locale]}</span>
                    </div>
                    <span className="text-xs text-slate-300/85">
                      {item.location[locale]}
                    </span>
                  </div>

                  <h4 className="mt-4 text-base font-semibold text-white sm:text-lg">
                    {item.title[locale]}
                  </h4>
                  <p className="mt-1 text-sm font-medium text-cyan-300">
                    {item.organization[locale]}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-200/90 md:text-justify">
                    {item.summary[locale]}
                  </p>

                  <ul className="mt-4 space-y-1.5 text-xs leading-relaxed text-slate-300 md:text-justify">
                    {item.highlights[locale].map((line, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400/80" />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto flex flex-wrap gap-1.5 pt-5">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        dir="ltr"
                        className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono text-[11px] text-slate-200"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Honors (2 symmetric cards) */}
        <div className="mt-10 sm:mt-14">
          <div className="glass-surface inline-flex items-center gap-2 rounded-2xl px-4 py-2.5 sm:px-5 sm:py-3">
            <Award className="h-5 w-5 text-amber-300" />
            <h3 className="text-lg font-bold text-white sm:text-xl">
              {copy.about.honorsTitle}
            </h3>
          </div>

          <div className="mt-4 grid items-stretch gap-4 sm:mt-5 sm:gap-5 md:grid-cols-2">
            {honors.map((cred) => (
              <div
                key={cred.id}
                className="glass-panel glass-panel-hover flex h-full min-w-0 flex-col rounded-2xl p-5 sm:p-6"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-400/15 px-3 py-1 text-xs font-medium text-amber-300">
                    <Award className="h-3.5 w-3.5" />
                    {copy.about.honorsLabel}
                  </span>
                  <span className="text-xs text-slate-300/85">
                    {cred.date[locale]}
                  </span>
                </div>

                <h4 className="mt-3.5 text-base font-semibold text-white">
                  {cred.title[locale]}
                </h4>
                <p className="mt-1 text-xs font-medium text-cyan-300">
                  {cred.issuer[locale]}
                </p>
                {cred.detail && (
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-200/90 md:text-justify">
                    {cred.detail[locale]}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Certifications (6 symmetric cards: 2x3 desktop, 3x2 tablet) */}
        <div className="mt-10 sm:mt-12">
          <div className="glass-surface inline-flex items-center gap-2 rounded-2xl px-4 py-2.5 sm:px-5 sm:py-3">
            <ShieldCheck className="h-5 w-5 text-indigo-300" />
            <h3 className="text-lg font-bold text-white sm:text-xl">
              {copy.about.certificationsTitle}
            </h3>
          </div>

          <div className="mt-4 grid items-stretch gap-4 sm:mt-5 sm:grid-cols-2 lg:grid-cols-3">
            {certifications.map((cred) => (
              <div
                key={cred.id}
                className="glass-panel glass-panel-hover flex h-full min-w-0 flex-col rounded-2xl p-5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-400/15 px-2.5 py-0.5 text-[11px] font-medium text-indigo-200">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    {copy.about.certificationsLabel}
                  </span>
                  <span className="text-xs text-slate-300/80">
                    {cred.date[locale]}
                  </span>
                </div>

                <h4 className="mt-3 text-sm font-semibold text-white">
                  {cred.title[locale]}
                </h4>
                <p className="mt-1 text-xs font-medium text-cyan-300">
                  {cred.issuer[locale]}
                </p>
                {cred.detail && (
                  <p className="mt-2 text-xs leading-relaxed text-slate-300 md:text-justify">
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
