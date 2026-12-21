"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ExternalLink, Globe } from "lucide-react";
import type { ProjectItem } from "@/data/projects";

interface ProjectsMobileExplorerProps {
  projects: ProjectItem[];
}

const FILTER_OPTIONS = [
  "All",
  "WordPress",
  "Travel",
  "Education",
  "Bootstrap",
] as const;

type FilterOption = (typeof FILTER_OPTIONS)[number];

function matchesFilter(project: ProjectItem, filter: FilterOption): boolean {
  if (filter === "All") return true;
  if (filter === "WordPress") {
    return project.tags.some((t) => t.toLowerCase().includes("wordpress"));
  }
  if (filter === "Travel") {
    return project.category.toLowerCase().includes("travel");
  }
  if (filter === "Education") {
    const cat = project.category.toLowerCase();
    return (
      cat.includes("education") ||
      cat.includes("edtech") ||
      cat.includes("coaching")
    );
  }
  if (filter === "Bootstrap") {
    return project.tags.some((t) => t.toLowerCase().includes("bootstrap"));
  }
  return true;
}

export function ProjectsMobileExplorer({
  projects,
}: ProjectsMobileExplorerProps) {
  const [activeFilter, setActiveFilter] = useState<FilterOption>("All");
  const filtered = projects.filter((item) => matchesFilter(item, activeFilter));

  return (
    <div className="md:hidden">
      {/* Category Filter Chips */}
      <div
        role="tablist"
        aria-label="Filter projects by category"
        className="no-scrollbar -mx-4 mb-5 flex gap-2 overflow-x-auto px-4 pb-1"
      >
        {FILTER_OPTIONS.map((filter) => {
          const isSelected = activeFilter === filter;
          const count = projects.filter((p) => matchesFilter(p, filter)).length;
          return (
            <button
              key={filter}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActiveFilter(filter)}
              className={`inline-flex min-h-[44px] shrink-0 cursor-pointer items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold transition-all active:scale-[0.97] ${
                isSelected
                  ? "bg-brand-accent-btn text-white shadow-orange-glow"
                  : "border border-white/15 bg-brand-surface text-brand-text-secondary"
              }`}
            >
              <span>{filter}</span>
              <span
                className={`rounded-full px-1.5 py-0.5 font-mono text-[10px] ${
                  isSelected
                    ? "bg-black/20 text-white"
                    : "bg-brand-bg text-brand-muted"
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Swipeable Highlight Strip when viewing All */}
      {activeFilter === "All" && (
        <div className="mb-6">
          <p className="mb-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-brand-muted">
            Swipe Highlights
          </p>
          <div className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-3.5 overflow-x-auto px-4 pb-2">
            {projects.slice(0, 4).map((project) => (
              <Link
                key={`swipe-${project.slug}`}
                href={`/projects/${project.slug}`}
                className="flex w-[76vw] max-w-[280px] shrink-0 snap-center flex-col justify-between rounded-2xl border border-brand-border-accent/40 bg-brand-surface p-3.5 shadow-card-dark transition-transform active:scale-[0.98]"
              >
                <div>
                  <span
                    className="inline-block rounded px-2 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-wider text-black"
                    style={{ backgroundColor: project.mockupAccent }}
                  >
                    {project.category}
                  </span>
                  <p className="mt-2 font-display text-sm font-extrabold text-white">
                    {project.title}
                  </p>
                  <p className="mt-1 line-clamp-2 text-xs text-brand-muted">
                    {project.description}
                  </p>
                </div>
                <span className="mt-3 inline-flex items-center gap-1 font-mono text-[11px] font-bold text-brand-accent">
                  <span>Open Case Study</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Large Mobile App Project Cards */}
      <div className="space-y-5">
        {filtered.map((project) => (
          <article
            key={project.slug}
            className="flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-brand-surface p-4 shadow-card-dark"
          >
            <div className="mockup-dark relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br from-[#12131A] via-[#0B0C10] to-[#171210] p-3">
              {project.previewImage ? (
                <Image
                  src={project.previewImage}
                  alt={`${project.title} website preview`}
                  fill
                  sizes="100vw"
                  className="object-cover object-top"
                />
              ) : (
                <>
                  <div className="flex items-center gap-1.5 rounded-t-md border-b border-white/10 bg-black/50 px-2.5 py-1.5">
                    <Globe
                      className="h-3 w-3 shrink-0 text-brand-accent"
                      aria-hidden="true"
                    />
                    <span className="truncate font-mono text-[10px] text-brand-text-secondary">
                      {project.domain}
                    </span>
                  </div>
                  <div className="flex h-[calc(100%-30px)] flex-col justify-between p-3">
                    <span
                      className="inline-block w-fit rounded px-2 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-wider text-black"
                      style={{ backgroundColor: project.mockupAccent }}
                    >
                      {project.category}
                    </span>
                    <div>
                      <p className="font-display text-sm font-extrabold text-white">
                        {project.title}
                      </p>
                      <p className="font-mono text-[10px] text-brand-muted">
                        {project.mockupLabel}
                      </p>
                    </div>
                  </div>
                </>
              )}
            </div>

            <h2 className="mt-4 font-display text-lg font-bold text-white">
              <Link href={`/projects/${project.slug}`}>{project.title}</Link>
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-brand-muted">
              {project.description}
            </p>

            <div className="mt-3 flex flex-wrap gap-1.5">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-white/10 bg-brand-bg px-2.5 py-1 font-mono text-[10px] font-medium text-brand-text-secondary"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2.5 border-t border-white/10 pt-3.5">
              <Link
                href={`/projects/${project.slug}`}
                aria-label={`Read ${project.title} case study`}
                className="inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-brand-bg px-3 text-xs font-bold text-white active:scale-[0.98]"
              >
                <span>
                  Case Study
                  <span className="sr-only"> for {project.title}</span>
                </span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit live ${project.title} site (${project.domain})`}
                className="inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-xl bg-brand-accent-btn px-3 text-xs font-bold text-white shadow-orange-glow active:scale-[0.98]"
              >
                <span>Live Site</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
