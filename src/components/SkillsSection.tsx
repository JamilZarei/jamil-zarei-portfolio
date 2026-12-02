"use client";

import { Cpu, Flame, Layers } from "lucide-react";
import type { Locale } from "@/lib/locale";
import { portfolioContent } from "@/data/portfolio";
import { uiCopy } from "@/data/ui-copy";

const ACCENT_STYLES = {
  gold: {
    iconBg: "bg-amber-400/15 text-amber-300 border-amber-400/30",
    pillFeatured: "border-amber-400/40 bg-amber-400/14 text-amber-100",
    Icon: Flame,
  },
  cyan: {
    iconBg: "bg-cyan-400/15 text-cyan-300 border-cyan-400/30",
    pillFeatured: "border-cyan-400/40 bg-cyan-400/14 text-cyan-100",
    Icon: Layers,
  },
  indigo: {
    iconBg: "bg-indigo-400/15 text-indigo-300 border-indigo-400/30",
    pillFeatured: "border-indigo-400/40 bg-indigo-400/14 text-indigo-100",
    Icon: Cpu,
  },
} as const;

export function SkillsSection({ locale }: { locale: Locale }) {
  const copy = uiCopy[locale];

  return (
    <section id="skills" className="relative py-14 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="glass-surface rounded-3xl p-5 sm:p-8">
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-400">
            {copy.skills.eyebrow}
          </span>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
            {copy.skills.heading}
          </h2>
          <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-slate-200 sm:text-base md:text-justify">
            {copy.skills.description}
          </p>
        </div>

        <div className="mt-6 grid items-stretch gap-5 sm:mt-8 sm:gap-6 lg:grid-cols-3">
          {portfolioContent.skillGroups.map((group) => {
            const style = ACCENT_STYLES[group.accent];
            const Icon = style.Icon;

            return (
              <div
                key={group.id}
                className="glass-panel glass-panel-hover flex h-full min-w-0 flex-col rounded-3xl p-5 sm:p-6"
              >
                <div className="flex items-center gap-3 sm:block">
                  <div
                    className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border sm:h-11 sm:w-11 ${style.iconBg}`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>

                  <h3 className="text-base font-bold text-white sm:mt-5 sm:text-lg">
                    {group.title[locale]}
                  </h3>
                </div>

                <p className="mt-2 text-xs leading-relaxed text-slate-300 sm:mt-1.5 md:text-justify">
                  {group.subtitle[locale]}
                </p>

                <div className="mt-5 flex flex-wrap gap-2 sm:mt-6">
                  {group.skills.map((skill) => (
                    <span
                      key={skill.name}
                      dir="ltr"
                      style={{ fontFamily: "var(--font-sans-en)" }}
                      className={`rounded-xl border px-3 py-1.5 text-xs font-medium transition ${
                        skill.featured
                          ? style.pillFeatured
                          : "border-white/10 bg-white/[0.04] text-slate-200"
                      }`}
                    >
                      {skill.name}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
