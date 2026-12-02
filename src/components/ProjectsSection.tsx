"use client";

import { useEffect, useState } from "react";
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

type CategoryFilter = "all" | ProjectCategory;

const ACCENT_RING = {
  cyan: "from-cyan-400/20 via-cyan-400/5 to-transparent border-cyan-400/25 text-cyan-300",
  indigo:
    "from-indigo-400/20 via-indigo-400/5 to-transparent border-indigo-400/25 text-indigo-300",
  gold: "from-amber-400/20 via-amber-400/5 to-transparent border-amber-400/25 text-amber-300",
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
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selected]);

  const visibleProjects =
    category === "all"
      ? portfolioContent.projects
      : portfolioContent.projects.filter((p) => p.category === category);

  const filterOptions: Array<[CategoryFilter, string]> = [
    ["all", copy.projects.filterAll],
    ["engineering-software", copy.projects.categories["engineering-software"]],
    ["ai-web", copy.projects.categories["ai-web"]],
    ["reservoir-research", copy.projects.categories["reservoir-research"]],
  ];

  // Keep every row perfectly balanced with zero orphan cards
  const gridColsClass =
    visibleProjects.length === 3 ? "md:grid-cols-3" : "md:grid-cols-2";

  return (
    <section id="projects" className="relative py-14 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="glass-surface flex flex-col justify-between gap-5 rounded-3xl p-5 sm:gap-6 sm:p-8 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-400">
              {copy.projects.eyebrow}
            </span>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              {copy.projects.heading}
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-200 sm:text-base md:text-justify">
              {copy.projects.description}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
            {filterOptions.map(([value, label]) => (
              <button
                key={value}
                type="button"
                onClick={() => setCategory(value)}
                className={`rounded-xl border px-3 py-2 text-center text-xs font-medium transition sm:px-3.5 ${
                  category === value
                    ? "border-cyan-400 bg-cyan-400 text-slate-950"
                    : "border-white/10 bg-white/[0.04] text-slate-200 hover:border-white/25 hover:text-white"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className={`mt-6 grid items-stretch gap-5 sm:mt-8 sm:gap-6 ${gridColsClass}`}>
          {visibleProjects.map((project) => (
            <article
              key={project.id}
              className="glass-panel glass-panel-hover group flex h-full min-w-0 flex-col overflow-hidden rounded-3xl"
            >
              {/* Accent Header Strip */}
              <div
                className={`flex items-center justify-between gap-2 border-b border-white/10 bg-gradient-to-r px-5 py-3.5 ${ACCENT_RING[project.accent]}`}
              >
                <span className="truncate text-[11px] font-semibold tracking-wide">
                  {copy.projects.categories[project.category]}
                </span>
                <span className="shrink-0 font-mono text-[11px] text-slate-300">
                  {project.period[locale]}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <h3 className="text-base font-bold text-white transition group-hover:text-cyan-200 sm:text-lg">
                  {project.title[locale]}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-200/90 md:text-justify">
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

                <div className="mt-auto flex flex-col gap-2.5 pt-6 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
                  <button
                    type="button"
                    onClick={() => setSelected(project)}
                    className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-white/10 px-3.5 py-2 text-xs font-semibold text-cyan-200 transition hover:bg-cyan-400 hover:text-slate-950 sm:w-auto sm:rounded-lg sm:py-1.5"
                  >
                    <Code2 className="h-3.5 w-3.5" />
                    <span>{copy.projects.viewDetails}</span>
                  </button>

                  <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:items-center">
                    {project.links.slice(0, 2).map((link) => (
                      <a
                        key={link.url}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex items-center justify-center gap-1 rounded-xl border border-white/15 bg-white/[0.03] px-2.5 py-2 text-[11px] font-medium text-slate-100 transition hover:border-cyan-400/50 hover:text-cyan-200 sm:rounded-lg sm:py-1.5 ${
                          project.links.length === 1 ? "col-span-2 sm:col-span-1" : ""
                        }`}
                      >
                        <LinkIcon kind={link.kind} />
                        <span>{link.label[locale]}</span>
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Project Detail Modal */}
      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-detail-title"
          onClick={() => setSelected(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="glass-surface relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border-cyan-400/30 p-5 sm:p-8"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0">
                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-cyan-400">
                  {copy.projects.categories[selected.category]} ·{" "}
                  {selected.period[locale]}
                </span>
                <h3
                  id="project-detail-title"
                  className="mt-1.5 text-xl font-bold text-white sm:text-2xl"
                >
                  {selected.title[locale]}
                </h3>
                <p className="mt-1 text-xs text-slate-300">
                  {copy.projects.roleLabel}: {selected.role[locale]}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label={copy.projects.closeModal}
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-slate-200 transition hover:border-cyan-400 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-5 text-sm leading-relaxed text-slate-100 sm:text-base md:text-justify">
              {selected.summary[locale]}
            </p>

            <div className="mt-6">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-cyan-300">
                {copy.projects.highlightsTitle}
              </h4>
              <ul className="mt-3 space-y-2 text-sm text-slate-200">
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
        </div>
      )}
    </section>
  );
}
