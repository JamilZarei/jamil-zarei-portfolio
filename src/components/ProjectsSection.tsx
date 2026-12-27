"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Code2,
  ExternalLink,
  FolderGit2,
  Server,
  X,
} from "lucide-react";
import type { Locale } from "@/lib/locale";
import type { Project, ProjectCategory } from "@/data/types";
import { portfolioContent } from "@/data/portfolio";
import { uiCopy } from "@/data/ui-copy";
import { SectionHeader } from "./SectionHeader";
import { ProjectVisual } from "./ProjectVisual";

type CategoryFilter = "all" | ProjectCategory;

const ACCENT_BADGE = {
  cyan: "text-cyan-300 border-cyan-400/30 bg-cyan-400/10",
  indigo: "text-indigo-200 border-indigo-400/30 bg-indigo-400/10",
  gold: "text-amber-200 border-amber-400/30 bg-amber-400/10",
} as const;

function LinkIcon({ kind }: { kind: Project["links"][number]["kind"] }) {
  switch (kind) {
    case "github":
      return <FolderGit2 className="h-3.5 w-3.5" />;
    case "backend":
      return <Server className="h-3.5 w-3.5" />;
    case "live":
      return <ArrowUpRight className="h-3.5 w-3.5" />;
    default:
      return <ExternalLink className="h-3.5 w-3.5" />;
  }
}

export function ProjectsSection({ locale }: { locale: Locale }) {
  const [category, setCategory] = useState<CategoryFilter>("all");
  const [selected, setSelected] = useState<Project | null>(null);
  const copy = uiCopy[locale];

  useEffect(() => {
    if (!selected) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selected]);

  const visibleProjects =
    category === "all"
      ? portfolioContent.projects
      : portfolioContent.projects.filter((p) => p.category === category);

  const filterOptions: Array<[CategoryFilter, string]> = [
    ["all", copy.projects.filterAll],
    ["engineering-software", copy.projects.categories["engineering-software"]],
    ["reservoir-research", copy.projects.categories["reservoir-research"]],
    ["ai-web", copy.projects.categories["ai-web"]],
  ];

  // Keep every row perfectly balanced with zero orphan cards
  const gridColsClass =
    visibleProjects.length === 3 ? "md:grid-cols-3" : "md:grid-cols-2";

  return (
    <section id="projects" className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="03"
          eyebrow={copy.projects.eyebrow}
          heading={copy.projects.heading}
          description={copy.projects.description}
          action={
            <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-nowrap sm:items-center">
              {filterOptions.map(([value, label]) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => setCategory(value)}
                  className={`whitespace-nowrap rounded-xl border px-3 py-2 text-center text-xs font-medium transition sm:px-3.5 ${
                    category === value
                      ? "border-cyan-400 bg-cyan-400 text-slate-950"
                      : "border-white/10 bg-[#080f1f]/80 text-slate-200 hover:border-white/25 hover:text-white"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          }
        />

        <div className={`grid items-stretch gap-6 ${gridColsClass}`}>
          {visibleProjects.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.42, delay: (idx % 2) * 0.06 }}
              className="glass-panel glass-panel-hover group flex h-full min-w-0 flex-col overflow-hidden rounded-3xl"
            >
              {/* Bespoke technical/UI visual preview */}
              <ProjectVisual projectId={project.id} compact />

              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${ACCENT_BADGE[project.accent]}`}
                  >
                    {copy.projects.categories[project.category]}
                  </span>
                  <span className="text-[11px] text-slate-400">
                    {project.period[locale]}
                  </span>
                </div>

                <h3 className="mt-3.5 text-lg font-bold text-white transition group-hover:text-cyan-200">
                  {project.title[locale]}
                </h3>
                <p className="body-copy mt-2 text-sm leading-relaxed text-slate-300">
                  {project.tagline[locale]}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.techStack.slice(0, 5).map((tech) => (
                    <span
                      key={tech}
                      dir="ltr"
                      className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[11px] text-slate-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-auto pt-5">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.07] pt-4">
                  <button
                    type="button"
                    onClick={() => setSelected(project)}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-white/10 px-3 py-1.5 text-xs font-semibold text-cyan-200 transition hover:bg-cyan-400 hover:text-slate-950"
                  >
                    <Code2 className="h-3.5 w-3.5" />
                    <span>{copy.projects.viewDetails}</span>
                  </button>

                  <div className="flex flex-wrap items-center gap-2">
                    {project.links.slice(0, 2).map((link) => (
                      <a
                        key={link.url}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-lg border border-white/12 bg-white/[0.03] px-2.5 py-1.5 text-[11px] font-medium text-slate-100 transition hover:border-cyan-400/50 hover:text-cyan-200"
                      >
                        <LinkIcon kind={link.kind} />
                        <span>{link.label[locale]}</span>
                      </a>
                    ))}
                  </div>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Enhanced Visual Project Detail Modal with Scroll-Lock & Smooth Transitions */}
      <AnimatePresence>
        {selected && (
          <motion.div
            key="project-modal-backdrop"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-detail-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          >
            <motion.div
              key="project-modal-panel"
              initial={{ opacity: 0, scale: 0.96, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
              onClick={(e) => e.stopPropagation()}
              className="glass-surface relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border-cyan-400/30"
            >
            <ProjectVisual projectId={selected.id} />

            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label={copy.projects.closeModal}
              className="absolute end-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/20 bg-[#050811]/80 text-slate-100 backdrop-blur-md transition hover:border-cyan-400 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${ACCENT_BADGE[selected.accent]}`}
                >
                  {copy.projects.categories[selected.category]}
                </span>
                <span className="text-xs text-slate-400">
                  {selected.period[locale]}
                </span>
              </div>

              <h3
                id="project-detail-title"
                className="mt-3 text-xl font-bold text-white sm:text-2xl"
              >
                {selected.title[locale]}
              </h3>
              <p className="mt-1 text-xs text-slate-300">
                {copy.projects.roleLabel}: {selected.role[locale]}
              </p>

              <p className="body-copy mt-5 text-sm leading-7 text-slate-100 sm:text-base">
                {selected.summary[locale]}
              </p>

              <div className="mt-6">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-cyan-300">
                  {copy.projects.highlightsTitle}
                </h4>
                <ul className="body-copy mt-3 space-y-2 text-sm text-slate-200">
                  {selected.highlights[locale].map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-cyan-300">
                  {copy.projects.techStackTitle}
                </h4>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {selected.techStack.map((tech) => (
                    <span
                      key={tech}
                      dir="ltr"
                      className="rounded-lg border border-white/15 bg-white/[0.05] px-2.5 py-1 font-mono text-xs text-slate-100"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-7 flex flex-col gap-2.5 border-t border-white/10 pt-5 sm:flex-row sm:flex-wrap sm:gap-3">
                {selected.links.map((link) => (
                  <a
                    key={link.url}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold transition sm:w-auto ${
                      link.kind === "live"
                        ? "bg-cyan-400 text-slate-950 hover:bg-cyan-300"
                        : "border border-white/15 bg-white/5 text-slate-100 hover:border-cyan-400/60 hover:text-cyan-200"
                    }`}
                  >
                    <LinkIcon kind={link.kind} />
                    <span>{link.label[locale]}</span>
                  </a>
                ))}
              </div>
            </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
