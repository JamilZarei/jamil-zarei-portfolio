"use client";

import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, MapPin } from "lucide-react";
import type { Locale } from "@/lib/locale";
import { portfolioContent } from "@/data/portfolio";
import { uiCopy } from "@/data/ui-copy";
import { HeroInteractiveCard } from "./HeroInteractiveCard";

export function HeroSection({ locale }: { locale: Locale }) {
  const { profile } = portfolioContent;
  const copy = uiCopy[locale];

  return (
    <section
      id="hero"
      className="relative flex min-h-[100svh] flex-col justify-center pt-24 pb-20 sm:pb-24"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-stretch gap-7 lg:grid-cols-12 lg:gap-8">
          {/* Primary Identity Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="glass-surface flex h-full min-w-0 flex-col justify-between rounded-3xl p-6 sm:p-10 lg:col-span-7"
          >
            <div>
              <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-[3.4rem] lg:leading-[1.16]">
                <span className="bg-gradient-to-l from-white via-slate-100 to-cyan-200 bg-clip-text text-transparent">
                  {profile.name[locale]}
                </span>
              </h1>

              <p className="mt-3 flex flex-wrap items-center gap-2 text-base font-medium text-cyan-300 sm:text-lg">
                <span>{profile.headline[locale]}</span>
                <span className="text-slate-500">·</span>
                <span
                  dir="ltr"
                  style={{ fontFamily: "var(--font-sans-en)" }}
                  className="text-sm font-medium text-amber-200/95 sm:text-base"
                >
                  AI Software Engineering
                </span>
              </p>

              <p className="mt-5 text-sm leading-7 text-slate-200 sm:text-base sm:leading-8 md:text-justify">
                {profile.subheadline[locale]}
              </p>

              <div className="mt-5 flex items-center gap-2 text-xs text-slate-300 sm:text-sm">
                <MapPin className="h-4 w-4 shrink-0 text-amber-400" />
                <span>{profile.location[locale]}</span>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-3 sm:flex sm:flex-wrap sm:items-center">
              <a
                href="#projects"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-cyan-400 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300"
              >
                <span>{copy.hero.viewProjects}</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-6 py-3 text-sm font-semibold text-slate-100 transition hover:border-cyan-400/50 hover:bg-white/[0.08] hover:text-cyan-200"
              >
                <span>{copy.hero.contactMe}</span>
              </a>
            </div>
          </motion.div>

          {/* Interactive 3D Tilting Telemetry & Code Card */}
          <div className="h-full min-w-0 lg:col-span-5">
            <HeroInteractiveCard locale={locale} />
          </div>
        </div>
      </div>

      {/* Centered bottom scroll cue */}
      <div className="pointer-events-none absolute inset-x-0 bottom-6 flex justify-center">
        <a
          href="#about"
          className="pointer-events-auto inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#050811]/70 px-4 py-1.5 text-xs text-slate-300 backdrop-blur-md transition hover:border-cyan-400/40 hover:text-cyan-200"
        >
          <ArrowDown className="h-3.5 w-3.5 text-cyan-400" />
          <span>{copy.hero.scrollHint}</span>
        </a>
      </div>
    </section>
  );
}
