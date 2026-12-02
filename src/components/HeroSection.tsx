"use client";

import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, MapPin } from "lucide-react";
import type { Locale } from "@/lib/locale";
import { portfolioContent } from "@/data/portfolio";
import { uiCopy } from "@/data/ui-copy";

export function HeroSection({ locale }: { locale: Locale }) {
  const { profile } = portfolioContent;
  const copy = uiCopy[locale];

  return (
    <section
      id="hero"
      className="relative flex min-h-[100svh] items-center pt-24 pb-12 sm:pb-16"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="glass-surface max-w-2xl rounded-3xl p-5 sm:p-10"
        >
          <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-[11px] font-medium text-cyan-200 sm:text-xs">
            <span className="leading-snug">{profile.availability[locale]}</span>
          </div>

          <h1 className="mt-5 text-3xl font-bold tracking-tight text-white sm:text-5xl lg:text-[3.25rem] lg:leading-[1.18]">
            <span className="mb-1.5 block text-base font-medium text-slate-300 sm:mb-2 sm:text-lg">
              {profile.name[locale]}
            </span>
            <span className="bg-gradient-to-r from-white via-cyan-100 to-cyan-300 bg-clip-text text-transparent">
              {profile.headline[locale]}
            </span>
          </h1>

          <p className="mt-4 text-sm leading-relaxed text-slate-100/95 sm:mt-5 sm:text-lg md:text-justify">
            {profile.subheadline[locale]}
          </p>

          <div className="mt-4 flex items-center gap-2 text-xs text-slate-300 sm:mt-5 sm:text-sm">
            <MapPin className="h-4 w-4 shrink-0 text-amber-400" />
            <span>{profile.location[locale]}</span>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-3 sm:mt-8 sm:flex sm:flex-wrap sm:items-center">
            <a
              href="#projects"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-cyan-400 px-6 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/20 transition hover:bg-cyan-300"
            >
              <span>{copy.hero.viewProjects}</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-slate-100 transition hover:border-cyan-400/50 hover:bg-white/10 hover:text-cyan-200"
            >
              <span>{copy.hero.contactMe}</span>
            </a>
          </div>
        </motion.div>

        <div className="mt-12 inline-flex items-center gap-2 rounded-full border border-white/10 bg-slate-950/40 px-4 py-1.5 text-xs text-slate-300 backdrop-blur-md">
          <ArrowDown className="h-3.5 w-3.5 text-cyan-400" />
          <span>{copy.hero.scrollHint}</span>
        </div>
      </div>
    </section>
  );
}
