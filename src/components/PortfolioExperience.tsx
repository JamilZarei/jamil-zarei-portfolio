"use client";

import { useEffect, useState } from "react";
import { Github, Linkedin, Mail } from "lucide-react";
import type { Locale } from "@/lib/locale";
import type { SectionId } from "@/data/types";
import { portfolioContent } from "@/data/portfolio";
import { uiCopy } from "@/data/ui-copy";
import { StageCanvas } from "./stage/StageCanvas";
import { Navbar } from "./Navbar";
import { HeroSection } from "./HeroSection";
import { AboutSection } from "./AboutSection";
import { SkillsSection } from "./SkillsSection";
import { ProjectsSection } from "./ProjectsSection";
import { ContactSection } from "./ContactSection";

const SECTION_IDS: SectionId[] = ["hero", "about", "skills", "projects", "contact"];

export function PortfolioExperience({ locale }: { locale: Locale }) {
  const [activeSection, setActiveSection] = useState<SectionId>("hero");
  const copy = uiCopy[locale];
  const { profile } = portfolioContent;

  useEffect(() => {
    const elements = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id as SectionId);
        }
      },
      { rootMargin: "-25% 0px -45% 0px", threshold: [0.1, 0.35, 0.6] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="relative min-h-screen overflow-x-clip">
      <StageCanvas locale={locale} />
      <Navbar locale={locale} activeSection={activeSection} />

      <main className="relative z-10 overflow-x-clip">
        <HeroSection locale={locale} />
        <AboutSection locale={locale} />
        <SkillsSection locale={locale} />
        <ProjectsSection locale={locale} />
        <ContactSection locale={locale} />
      </main>

      <footer className="relative z-10 border-t border-white/10 bg-[#060913]/75 py-7 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-xs text-slate-300 sm:flex-row sm:px-6 lg:px-8">
          <span>
            © {new Date().getFullYear()} {copy.footer.rights}
          </span>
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
          </div>
        </div>
      </footer>
    </div>
  );
}
