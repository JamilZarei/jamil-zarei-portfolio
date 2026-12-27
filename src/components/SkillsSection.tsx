"use client";

import { motion } from "framer-motion";
import { Cpu, Flame, Layers } from "lucide-react";
import type { Locale } from "@/lib/locale";
import { portfolioContent } from "@/data/portfolio";
import { uiCopy } from "@/data/ui-copy";
import { SectionHeader } from "./SectionHeader";

const ACCENT_STYLES = {
  gold: {
    iconBg: "bg-amber-400/15 text-amber-300 border-amber-400/35",
    pillFeatured: "border-amber-400/50 bg-amber-400/15 text-amber-100",
    dot: "bg-amber-400",
    Icon: Flame,
  },
  cyan: {
    iconBg: "bg-cyan-400/15 text-cyan-300 border-cyan-400/35",
    pillFeatured: "border-cyan-400/50 bg-cyan-400/15 text-cyan-100",
    dot: "bg-cyan-400",
    Icon: Layers,
  },
  indigo: {
    iconBg: "bg-violet-400/15 text-violet-300 border-violet-400/35",
    pillFeatured: "border-violet-400/55 bg-violet-500/20 text-violet-100",
    dot: "bg-violet-400",
    Icon: Cpu,
  },
} as const;

export function SkillsSection({ locale }: { locale: Locale }) {
  const copy = uiCopy[locale];

  return (
    <section id="skills" className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="02"
          eyebrow={copy.skills.eyebrow}
          heading={copy.skills.heading}
          description={copy.skills.description}
          action={
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#080f1f]/80 px-3.5 py-1.5 text-xs text-slate-300">
              <span className="flex items-center gap-1">
                <span className="h-2 w-2 rounded-full bg-amber-400" />
                <span className="h-2 w-2 rounded-full bg-cyan-400" />
                <span className="h-2 w-2 rounded-full bg-violet-400" />
              </span>
              <span>
                {locale === "fa" ? "مهارت‌های محوری" : "Core focus areas"}
              </span>
            </div>
          }
        />

        <div className="grid items-stretch gap-5 sm:gap-6 lg:grid-cols-3">
          {portfolioContent.skillGroups.map((group, idx) => {
            const style = ACCENT_STYLES[group.accent];
            const Icon = style.Icon;

            return (
              <motion.div
                key={group.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.42, delay: idx * 0.08 }}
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

                <p className="body-copy mt-2 text-xs leading-relaxed text-slate-300 sm:mt-1.5">
                  {group.subtitle[locale]}
                </p>

                <div className="mt-5 flex flex-wrap gap-2 sm:mt-6">
                  {group.skills.map((skill) => (
                    <span
                      key={skill.name}
                      dir="ltr"
                      style={{ fontFamily: "var(--font-sans-en)" }}
                      className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-medium transition ${
                        skill.featured
                          ? style.pillFeatured
                          : "border-white/10 bg-white/[0.04] text-slate-300"
                      }`}
                    >
                      {skill.featured && (
                        <span className={`h-1.5 w-1.5 rounded-full ${style.dot}`} />
                      )}
                      <span>{skill.name}</span>
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
