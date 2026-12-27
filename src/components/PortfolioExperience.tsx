"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { MotionConfig } from "framer-motion";
import { ArrowUp, Github, Linkedin, Mail } from "lucide-react";
import type { Locale } from "@/lib/locale";
import type { SectionId } from "@/data/types";
import { portfolioContent } from "@/data/portfolio";
import { uiCopy } from "@/data/ui-copy";
import { Navbar } from "./Navbar";
import { HeroSection } from "./HeroSection";
import { AboutSection } from "./AboutSection";
import { SkillsSection } from "./SkillsSection";
import { ProjectsSection } from "./ProjectsSection";
import { ContactSection } from "./ContactSection";

const StageCanvas = dynamic(
  () => import("./stage/StageCanvas").then((mod) => mod.StageCanvas),
  {
    ssr: false,
    loading: () => (
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#050811]"
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_28%_45%,rgba(34,211,238,0.16),transparent_48%),radial-gradient(ellipse_at_72%_65%,rgba(99,102,241,0.14),transparent_50%),radial-gradient(ellipse_at_45%_32%,rgba(245,158,11,0.08),transparent_42%)]" />
      </div>
    ),
  }
);

const SECTION_IDS: SectionId[] = ["hero", "about", "skills", "projects", "contact"];

export function PortfolioExperience({ locale }: { locale: Locale }) {
  const [activeSection, setActiveSection] = useState<SectionId>("hero");
  const copy = uiCopy[locale];
  const { profile } = portfolioContent;

  // Deterministic scroll-spy that tracks exact section boundaries + bottom-of-page Contact
  useEffect(() => {
    const updateActiveSection = () => {
      const scrollY = window.scrollY;
      const viewportHeight = window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;

      if (scrollY + viewportHeight >= docHeight - 80) {
        setActiveSection("contact");
        return;
      }

      const probeLine = Math.max(160, viewportHeight * 0.45);
      let current: SectionId = "hero";

      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= probeLine) {
          current = id;
        }
      }

      setActiveSection(current);
    };

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen overflow-x-clip">
        <StageCanvas locale={locale} />
        <Navbar locale={locale} activeSection={activeSection} />

      <main className="relative z-10 overflow-x-clip">
        <HeroSection locale={locale} />
        <div className="section-divider mx-auto max-w-6xl" />
        <AboutSection locale={locale} />
        <div className="section-divider mx-auto max-w-6xl" />
        <SkillsSection locale={locale} />
        <div className="section-divider mx-auto max-w-6xl" />
        <ProjectsSection locale={locale} />
        <div className="section-divider mx-auto max-w-6xl" />
        <ContactSection locale={locale} />
      </main>

      <footer className="relative z-10 border-t border-white/10 bg-[#050811]/90 py-8 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-xs text-slate-300 sm:flex-row sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <span className="flex h-7 w-7 items-center justify-center rounded-md border border-cyan-400/30 bg-cyan-400/10 font-mono text-[11px] font-bold text-cyan-300">
              JZ
            </span>
            <span>
              © {new Date().getFullYear()} {copy.footer.rights}
            </span>
          </div>

          <div className="flex items-center gap-4">
            <a
              href={`mailto:${profile.email}`}
              aria-label="Email"
              className="text-slate-300 transition hover:text-cyan-300"
            >
              <Mail className="h-4 w-4" />
            </a>
            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="text-slate-300 transition hover:text-cyan-300"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="text-slate-300 transition hover:text-cyan-300"
            >
              <Github className="h-4 w-4" />
            </a>
            <span className="h-4 w-px bg-white/15" />
            <a
              href="#hero"
              aria-label={copy.nav.hero}
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/12 bg-white/[0.04] text-slate-300 transition hover:border-cyan-400/50 hover:text-cyan-200"
            >
              <ArrowUp className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </footer>
      </div>
    </MotionConfig>
  );
}
