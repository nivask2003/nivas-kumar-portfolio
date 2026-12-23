"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowRight, ExternalLink, Globe } from "lucide-react";
import {
  PROJECTS,
  PROJECTS_HEADER,
  type ProjectItem,
} from "@/data/projects";
import { CARD_SPRING_TRANSITION, ScrollTrigger, gsap } from "@/lib/animations";
import { MagneticButton } from "./MagneticButton";
import { SectionHeader } from "./SectionHeader";

function ProjectPreview({ project }: { project: ProjectItem }) {
  const previewRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  // Subtle vertical parallax on the preview inside each card frame
  const { scrollYProgress } = useScroll({
    target: previewRef,
    offset: ["start end", "end start"],
  });
  const innerY = useTransform(scrollYProgress, [0, 1], [10, -10]);

  // TODO: Once you save real screenshots to /public/projects/<slug>.webp and set
  // previewImage on the item in src/data/projects.ts, <Image> renders automatically.
  if (project.previewImage) {
    return (
      <div
        ref={previewRef}
        className="relative aspect-[16/10] w-full overflow-hidden rounded-lg border border-white/10 bg-brand-bg"
      >
        <motion.div
          style={shouldReduceMotion ? undefined : { y: innerY }}
          className="relative h-[112%] w-full -top-[6%]"
        >
          <Image
            src={project.previewImage}
            alt={`${project.title} website preview`}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover object-top transition-transform duration-300 group-hover:scale-105"
          />
        </motion.div>
      </div>
    );
  }

  return (
    <div
      ref={previewRef}
      className="mockup-dark relative aspect-[16/10] w-full overflow-hidden rounded-lg border border-white/10 bg-gradient-to-br from-[#12131A] via-[#0B0C10] to-[#171210] p-3"
    >
      {/* Subtle colored ambient glow matching the project category */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full opacity-25 blur-2xl transition-opacity duration-300 group-hover:opacity-45"
        style={{ backgroundColor: project.mockupAccent }}
      />

      {/* Browser Chrome Top Bar */}
      <div className="relative z-10 flex items-center gap-2 rounded-t-md border-b border-white/10 bg-black/50 px-3 py-2">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2 w-2 rounded-full bg-white/30" />
          <span className="h-2 w-2 rounded-full bg-white/20" />
          <span className="h-2 w-2 rounded-full bg-white/20" />
        </div>
        <div className="flex min-w-0 flex-1 items-center gap-1.5 rounded bg-white/5 px-2.5 py-0.5 font-mono text-[10px] text-brand-text-secondary">
          <Globe className="h-3 w-3 shrink-0 text-brand-accent" aria-hidden="true" />
          <span className="truncate">{project.domain}</span>
        </div>
      </div>

      {/* Parallax Stylized Mini Page Wireframe Inside Browser Frame */}
      <motion.div
        style={shouldReduceMotion ? undefined : { y: innerY }}
        className="relative z-10 flex h-[calc(100%-34px)] flex-col justify-between rounded-b-md bg-gradient-to-b from-white/[0.03] to-transparent p-3.5"
      >
        <div className="flex items-center justify-between">
          <span
            className="rounded px-2 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-wider text-black"
            style={{ backgroundColor: project.mockupAccent }}
          >
            {project.category}
          </span>
          <div className="flex gap-1.5" aria-hidden="true">
            <span className="h-1.5 w-6 rounded bg-white/15" />
            <span className="h-1.5 w-6 rounded bg-white/15" />
            <span className="h-1.5 w-6 rounded bg-white/15" />
          </div>
        </div>

        <div className="my-auto py-2">
          <p className="font-display text-sm font-extrabold tracking-tight text-white sm:text-base">
            {project.title}
          </p>
          <p className="mt-0.5 font-mono text-[11px] text-brand-muted">
            {project.mockupLabel}
          </p>
        </div>

        <div className="grid grid-cols-3 gap-2" aria-hidden="true">
          <div className="h-6 rounded border border-white/10 bg-white/[0.04]" />
          <div className="h-6 rounded border border-white/10 bg-white/[0.04]" />
          <div className="h-6 rounded border border-white/10 bg-white/[0.04]" />
        </div>
      </motion.div>
    </div>
  );
}

export function Projects({ items }: { items?: ProjectItem[] }) {
  const [showAll, setShowAll] = useState(false);
  const gridRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const activeProjects = items ?? PROJECTS;
  const visibleProjects = showAll
    ? activeProjects
    : activeProjects.slice(0, 3);

  // GSAP ScrollTrigger staggered card entrance
  useEffect(() => {
    if (!gridRef.current) return;
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const cards = gridRef.current?.querySelectorAll(".project-card");
      if (!cards || cards.length === 0) return;

      gsap.fromTo(
        cards,
        { opacity: 0, y: 44 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.12,
          ease: "expo.out",
          scrollTrigger: {
            trigger: gridRef.current,
            start: "top 85%",
            once: true,
          },
        }
      );
    });

    return () => mm.revert();
  }, []);

  useEffect(() => {
    const id = window.setTimeout(() => ScrollTrigger.refresh(), 100);
    return () => window.clearTimeout(id);
  }, [showAll]);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-t border-white/5 bg-brand-section-alt py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeader
            eyebrow={PROJECTS_HEADER.eyebrow}
            heading={PROJECTS_HEADER.heading}
            headingId="projects-heading"
          />

          <MagneticButton>
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              aria-expanded={showAll}
              className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-md border border-white/20 bg-brand-surface px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition-colors duration-200 hover:border-brand-accent hover:text-brand-accent"
            >
              <span>
                {showAll
                  ? PROJECTS_HEADER.showLessLabel
                  : `${PROJECTS_HEADER.viewAllLabel} (${activeProjects.length})`}
              </span>
              <ArrowRight
                className={`h-4 w-4 transition-transform duration-200 ${
                  showAll ? "rotate-90" : ""
                }`}
                aria-hidden="true"
              />
            </button>
          </MagneticButton>
        </div>

        <div
          ref={gridRef}
          className="no-scrollbar mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 md:grid md:grid-cols-2 md:gap-6 md:overflow-visible md:pb-0 lg:grid-cols-3"
        >
          {visibleProjects.map((project, index) => (
            <motion.article
              key={project.slug}
              initial={index >= 3 && !shouldReduceMotion ? { opacity: 0, y: 24 } : false}
              animate={index >= 3 ? { opacity: 1, y: 0 } : undefined}
              whileHover={
                shouldReduceMotion
                  ? undefined
                  : {
                      y: -8,
                      borderColor: "rgba(255, 107, 26, 0.45)",
                      boxShadow:
                        "0 22px 48px rgba(0, 0, 0, 0.5), 0 0 0 1px rgba(255, 107, 26, 0.16)",
                    }
              }
              transition={CARD_SPRING_TRANSITION}
              className="project-card group flex w-[84vw] max-w-[330px] shrink-0 snap-center flex-col justify-between overflow-hidden rounded-xl border border-white/10 bg-brand-surface p-4 md:w-auto md:max-w-none md:min-w-0"
            >
              <div className="min-w-0">
                <ProjectPreview project={project} />

                <div className="mt-4 min-w-0">
                  <h3 className="break-words font-display text-lg font-bold text-white transition-colors [overflow-wrap:anywhere] group-hover:text-brand-accent">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="hover:underline"
                    >
                      {project.title}
                    </Link>
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-brand-muted">
                    {project.description}
                  </p>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
                <ul className="flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded border border-white/10 bg-brand-bg px-2.5 py-1 font-mono text-[10px] font-medium text-brand-text-secondary"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap items-center gap-2">
                  <Link
                    href={`/projects/${project.slug}`}
                    aria-label={`Read ${project.title} case study`}
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md border border-white/15 bg-brand-bg px-3 py-1.5 text-[11px] font-semibold text-white transition-colors hover:border-brand-accent hover:text-brand-accent active:scale-[0.98]"
                  >
                    <span>
                      Read Case Study
                      <span className="sr-only"> for {project.title}</span>
                    </span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                  <MagneticButton strength={0.35}>
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Visit live ${project.title} site (${project.domain})`}
                      title={`Visit ${project.domain}`}
                      className="inline-flex min-h-[44px] shrink-0 cursor-pointer items-center gap-1.5 rounded-md border border-brand-border-accent bg-brand-accent/10 px-3 py-1.5 text-[11px] font-semibold text-brand-accent transition-colors duration-200 hover:bg-brand-accent-btn hover:text-white active:scale-[0.98]"
                    >
                      <span>Live Site</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </MagneticButton>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
