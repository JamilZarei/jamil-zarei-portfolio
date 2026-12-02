"use client";

import { useState } from "react";
import Link from "next/link";
import { Globe, Menu, X } from "lucide-react";
import { getAlternateLocale, type Locale } from "@/lib/locale";
import type { SectionId } from "@/data/types";
import { uiCopy } from "@/data/ui-copy";
import { portfolioContent } from "@/data/portfolio";
import { AmbientAudioToggle } from "./AmbientAudioToggle";

const SECTION_IDS: SectionId[] = ["hero", "about", "skills", "projects", "contact"];

interface NavbarProps {
  locale: Locale;
  activeSection: SectionId;
}

export function Navbar({ locale, activeSection }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const copy = uiCopy[locale];
  const alternate = getAlternateLocale(locale);

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-slate-800/70 bg-[#060913]/75 backdrop-blur-xl">
      <nav className="mx-auto grid h-16 max-w-6xl grid-cols-2 items-center px-4 sm:px-6 md:grid-cols-3 lg:px-8">
        <a
          href="#hero"
          className="group flex items-center gap-2.5 justify-self-start text-sm font-semibold tracking-tight text-slate-100"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-cyan-400/35 bg-cyan-400/10 font-mono text-xs font-bold text-cyan-300 transition group-hover:border-cyan-300 group-hover:bg-cyan-400/20">
            JZ
          </span>
          <span>{portfolioContent.profile.name[locale]}</span>
        </a>

        {/* Desktop navigation (strictly centered) */}
        <div className="hidden items-center justify-self-center gap-1 md:flex">
          {SECTION_IDS.map((id) => {
            const isActive = activeSection === id;
            return (
              <a
                key={id}
                href={`#${id}`}
                className={`rounded-lg px-3.5 py-2 text-sm font-medium transition ${
                  isActive
                    ? "bg-cyan-400/15 text-cyan-300"
                    : "text-slate-200 hover:bg-white/10 hover:text-white"
                }`}
              >
                {copy.nav[id]}
              </a>
            );
          })}
        </div>

        <div className="flex items-center justify-self-end gap-2">
          <AmbientAudioToggle locale={locale} />
          <Link
            href={`/${alternate}`}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-700/80 bg-slate-900/70 px-3 text-xs font-medium text-slate-200 transition hover:border-cyan-400/50 hover:text-cyan-200"
          >
            <Globe className="h-3.5 w-3.5 text-cyan-400" />
            <span>{copy.nav.switchLanguage}</span>
          </Link>

          <button
            type="button"
            aria-label={copy.nav.menuLabel}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700/80 bg-slate-900/70 text-slate-200 md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile drawer with backdrop dim */}
      {mobileOpen && (
        <>
          <div
            aria-hidden="true"
            onClick={() => setMobileOpen(false)}
            className="fixed inset-0 top-16 z-30 bg-[#060913]/65 backdrop-blur-sm md:hidden"
          />
          <div className="relative z-40 border-t border-white/10 bg-[#060913]/95 px-4 py-3 shadow-2xl backdrop-blur-xl md:hidden">
            <div className="flex flex-col gap-1">
              {SECTION_IDS.map((id) => {
                const isActive = activeSection === id;
                return (
                  <a
                    key={id}
                    href={`#${id}`}
                    onClick={() => setMobileOpen(false)}
                    className={`rounded-xl px-4 py-3 text-sm font-medium transition ${
                      isActive
                        ? "bg-cyan-400/15 text-cyan-300"
                        : "text-slate-200 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    {copy.nav[id]}
                  </a>
                );
              })}
            </div>
          </div>
        </>
      )}
    </header>
  );
}
