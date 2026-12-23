import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, ExternalLink, Globe, Wrench } from "lucide-react";
import type { ProjectItem } from "@/data/projects";
import { getServiceBySlug } from "@/data/servicePages";
import { buildBreadcrumbNode, getAbsoluteUrl } from "@/lib/seo";
import { Breadcrumbs } from "./Breadcrumbs";
import { JsonLd } from "./JsonLd";

interface CaseStudyPageViewProps {
  project: ProjectItem;
}

export function CaseStudyPageView({ project }: CaseStudyPageViewProps) {
  const path = `/projects/${project.slug}`;
  const relatedService = getServiceBySlug(project.relatedServiceSlug);

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      buildBreadcrumbNode(
        [
          { name: "Home", path: "/" },
          { name: "Projects", path: "/projects" },
          { name: project.title, path },
        ],
        path
      ),
      {
        "@type": "CreativeWork",
        "@id": `${getAbsoluteUrl(path)}#case-study`,
        name: `${project.title} — Website Development Case Study`,
        description: project.seoDescription,
        url: getAbsoluteUrl(path),
        mainEntityOfPage: getAbsoluteUrl(path),
        creator: {
          "@id": `${getAbsoluteUrl("/")}#person`,
        },
        about: project.category,
        keywords: project.tags.join(", "),
      },
    ],
  };

  return (
    <>
      <JsonLd data={structuredData} />

      {/* Case Study Hero */}
      <section className="hero-grid-pattern border-b border-white/10 bg-brand-bg py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: "Projects", path: "/projects" },
              { name: project.title, path },
            ]}
          />

          <div className="grid items-start gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-brand-accent">
                {project.category}
              </p>
              <h1 className="mt-3 font-display text-3xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-5xl">
                {project.title} Case Study
              </h1>
              <p className="mt-5 text-base leading-relaxed text-brand-muted sm:text-lg">
                {project.description}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-md bg-brand-accent-btn px-6 py-3 text-xs font-bold uppercase tracking-wider text-white shadow-orange-glow transition-colors hover:bg-brand-accent-hover"
                >
                  <span>Visit Live Website ({project.domain})</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
                <Link
                  href="/contact"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-md border border-white/20 bg-brand-surface px-6 py-3 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:border-brand-accent hover:text-brand-accent"
                >
                  <span>Request a Similar Site</span>
                </Link>
              </div>
            </div>

            {/* Screenshot / Verified Mockup Frame */}
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-white/10 bg-brand-surface p-4">
                {project.previewImage ? (
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg border border-white/10 bg-brand-bg">
                    <Image
                      src={project.previewImage}
                      alt={`${project.title} live website screenshot`}
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 480px"
                      className="object-cover object-top"
                    />
                  </div>
                ) : (
                  <div className="mockup-dark relative aspect-[16/10] w-full overflow-hidden rounded-lg border border-white/10 bg-gradient-to-br from-[#12131A] via-[#0B0C10] to-[#171210] p-4">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full opacity-25 blur-2xl"
                      style={{ backgroundColor: project.mockupAccent }}
                    />
                    <div className="relative z-10 flex items-center gap-2 rounded-t-md border-b border-white/10 bg-black/50 px-3 py-2">
                      <Globe
                        className="h-3.5 w-3.5 shrink-0 text-brand-accent"
                        aria-hidden="true"
                      />
                      <span className="truncate font-mono text-[11px] text-brand-text-secondary">
                        {project.domain}
                      </span>
                    </div>
                    <div className="relative z-10 flex h-[calc(100%-36px)] flex-col justify-between p-4">
                      <span
                        className="inline-block w-fit rounded px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-black"
                        style={{ backgroundColor: project.mockupAccent }}
                      >
                        {project.category}
                      </span>
                      <div>
                        <p className="font-display text-lg font-extrabold text-white">
                          {project.title}
                        </p>
                        <p className="mt-1 font-mono text-xs text-brand-muted">
                          {project.mockupLabel}
                        </p>
                      </div>
                    </div>
                  </div>
                )}
                {!project.previewImage && (
                  <p className="mt-3 font-mono text-[11px] leading-relaxed text-amber-300">
                    {project.screenshotTodo}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Client Type, Goal, My Role */}
      <section className="border-b border-white/5 bg-brand-section py-16 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-5 px-4 sm:px-6 md:grid-cols-3 lg:px-8">
          <article className="corner-cut-card rounded-xl border border-white/10 bg-brand-surface p-6">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-brand-accent">
              Client Type
            </p>
            <h2 className="mt-2 font-display text-lg font-bold text-white">
              Organization &amp; Sector
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-brand-muted">
              {project.clientType}
            </p>
          </article>

          <article className="corner-cut-card rounded-xl border border-white/10 bg-brand-surface p-6">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-brand-accent">
              Project Goal
            </p>
            <h2 className="mt-2 font-display text-lg font-bold text-white">
              Core Objective
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-brand-muted">
              {project.goal}
            </p>
          </article>

          <article className="corner-cut-card rounded-xl border border-white/10 bg-brand-surface p-6">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-brand-accent">
              My Role
            </p>
            <h2 className="mt-2 font-display text-lg font-bold text-white">
              Responsibility
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-brand-muted">
              {project.role}
            </p>
          </article>
        </div>
      </section>

      {/* What I Built & Tools Used */}
      <section className="border-b border-white/5 bg-brand-section-alt py-16 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-brand-accent">
              Execution
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold text-white">
              What I Built
            </h2>
            <ul className="mt-6 space-y-3">
              {project.whatIBuilt.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 rounded-xl border border-white/10 bg-brand-surface p-4 text-sm leading-relaxed text-brand-text-secondary"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-brand-accent"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-6 lg:col-span-5">
            <div className="corner-cut-card rounded-2xl border border-white/10 bg-brand-surface p-6">
              <div className="flex items-center gap-2.5">
                <Wrench
                  className="h-4 w-4 text-brand-accent"
                  aria-hidden="true"
                />
                <h2 className="font-display text-xl font-bold text-white">
                  Tools &amp; Stack Used
                </h2>
              </div>
              <ul className="mt-4 flex flex-wrap gap-2">
                {project.tools.map((tool) => (
                  <li
                    key={tool}
                    className="rounded-md border border-white/15 bg-brand-bg px-3 py-1.5 font-mono text-xs text-brand-text-secondary"
                  >
                    {tool}
                  </li>
                ))}
              </ul>
            </div>

            <div className="corner-cut-card rounded-2xl border border-brand-border-accent bg-brand-surface p-6">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-brand-accent">
                Deployment Summary
              </p>
              <h2 className="mt-1.5 font-display text-xl font-bold text-white">
                Live Build &amp; Highlights
              </h2>
              <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-brand-text-secondary">
                {project.results.map((result) => (
                  <li key={result} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-brand-accent"
                      aria-hidden="true"
                    />
                    <span>{result}</span>
                  </li>
                ))}
              </ul>
              <dl className="mt-4 space-y-2 border-t border-white/10 pt-4 text-xs">
                <div className="flex items-center justify-between gap-2">
                  <dt className="text-brand-muted">Sector</dt>
                  <dd className="font-semibold text-white">{project.category}</dd>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <dt className="text-brand-muted">Live Domain</dt>
                  <dd>
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-mono font-semibold text-brand-accent hover:underline"
                    >
                      <span>{project.domain}</span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  </dd>
                </div>
                {relatedService && (
                  <div className="flex items-center justify-between gap-2">
                    <dt className="text-brand-muted">Primary Service</dt>
                    <dd>
                      <Link
                        href={relatedService.path}
                        className="font-semibold text-white transition-colors hover:text-brand-accent"
                      >
                        {relatedService.navLabel}
                      </Link>
                    </dd>
                  </div>
                )}
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* Internal Links CTA */}
      <section className="bg-brand-section py-16 sm:py-20">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
          <div>
            <h2 className="font-display text-2xl font-extrabold text-white sm:text-3xl">
              Interested in similar website development?
            </h2>
            <p className="mt-2 text-sm text-brand-muted">
              Explore the service behind this build or send your project requirements.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            {relatedService && (
              <Link
                href={relatedService.path}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-md border border-white/20 bg-brand-surface px-5 py-3 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:border-brand-accent hover:text-brand-accent"
              >
                <span>{relatedService.navLabel} Service</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            )}
            <Link
              href="/contact"
              className="inline-flex min-h-[46px] items-center gap-2 rounded-md bg-brand-accent-btn px-6 py-3 text-xs font-bold uppercase tracking-wider text-white shadow-orange-glow transition-colors hover:bg-brand-accent-hover"
            >
              <span>Contact Nivas Kumar</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
