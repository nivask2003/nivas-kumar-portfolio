import Link from "next/link";
import { ArrowRight, CheckCircle2, Clock, HelpCircle } from "lucide-react";
import { PROJECTS, type ProjectItem } from "@/data/projects";
import type { ServicePageData } from "@/data/servicePages";
import {
  buildBreadcrumbNode,
  buildFaqNode,
  buildServiceNode,
} from "@/lib/seo";
import { Breadcrumbs } from "./Breadcrumbs";
import { JsonLd } from "./JsonLd";

interface ServicePageViewProps {
  service: ServicePageData;
  allProjects?: ProjectItem[];
}

export function ServicePageView({ service, allProjects }: ServicePageViewProps) {
  const relatedProjects = (allProjects ?? PROJECTS).filter((project) =>
    service.relatedProjectSlugs.includes(project.slug)
  );

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      buildBreadcrumbNode(
        [
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: service.navLabel, path: service.path },
        ],
        service.path
      ),
      buildServiceNode({
        path: service.path,
        name: service.navLabel,
        serviceType: service.serviceType,
        description: service.metaDescription,
      }),
      buildFaqNode(service.path, service.faqs),
    ],
  };

  return (
    <>
      <JsonLd data={structuredData} />

      {/* Page Header */}
      <section className="hero-grid-pattern border-b border-white/10 bg-brand-bg py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: "Services", path: "/services" },
              { name: service.navLabel, path: service.path },
            ]}
          />

          <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-brand-accent">
            {service.eyebrow}
          </p>
          <h1 className="mt-3 max-w-4xl font-display text-3xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-5xl">
            {service.h1}
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-relaxed text-brand-muted sm:text-lg">
            {service.heroSummary}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              href="/contact"
              className="inline-flex min-h-[46px] items-center gap-2 rounded-md bg-brand-accent-btn px-6 py-3 text-xs font-bold uppercase tracking-wider text-white shadow-orange-glow transition-colors hover:bg-brand-accent-hover"
            >
              <span>Request Project Quote</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/projects"
              className="inline-flex min-h-[46px] items-center gap-2 rounded-md border border-white/20 bg-brand-surface px-6 py-3 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:border-brand-accent hover:text-brand-accent"
            >
              <span>Explore Live Projects</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Who It Is For & The Problem */}
      <section className="border-b border-white/5 bg-brand-section py-16 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="corner-cut-card rounded-2xl border border-white/10 bg-brand-surface p-6 sm:p-8 lg:col-span-7">
            <h2 className="font-display text-2xl font-bold text-white">
              {service.whoItIsForTitle}
            </h2>
            <ul className="mt-5 space-y-3">
              {service.whoItIsFor.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm leading-relaxed text-brand-text-secondary"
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

          <div className="corner-cut-card rounded-2xl border border-white/10 bg-brand-surface p-6 sm:p-8 lg:col-span-5">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-brand-accent">
              The Problem
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold text-white">
              {service.problemTitle}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-brand-muted">
              {service.problemDescription}
            </p>
          </div>
        </div>
      </section>

      {/* What Is Included & Timeline */}
      <section className="border-b border-white/5 bg-brand-section-alt py-16 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-8">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-brand-accent">
              Deliverables
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold text-white">
              What Is Included
            </h2>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {service.whatsIncluded.map((item) => (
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

          <aside className="corner-cut-card flex flex-col justify-between rounded-2xl border border-brand-border-accent bg-brand-surface p-6 lg:col-span-4">
            <div>
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-brand-border-accent bg-brand-accent/10 text-brand-accent">
                <Clock className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="mt-4 font-display text-xl font-bold text-white">
                Typical Timeline
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-brand-muted">
                {service.timelineNote}
              </p>
              <p className="mt-4 rounded-lg border border-white/10 bg-brand-bg/70 p-3 font-mono text-xs leading-relaxed text-amber-300">
                {service.timelineTodo}
              </p>
            </div>
            <Link
              href="/contact"
              className="mt-6 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-brand-accent-btn px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-brand-accent-hover"
            >
              <span>Discuss Your Scope</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </aside>
        </div>
      </section>

      {/* My Process */}
      <section className="border-b border-white/5 bg-brand-section py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-brand-accent">
            Workflow
          </p>
          <h2 className="mt-2 font-display text-3xl font-extrabold text-white">
            My Development Process
          </h2>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {service.processSteps.map((step) => (
              <article
                key={step.step}
                className="corner-cut-card rounded-xl border border-white/10 bg-brand-surface p-6"
              >
                <span className="font-mono text-xs font-bold uppercase tracking-widest text-brand-accent">
                  Step {step.step}
                </span>
                <h3 className="mt-3 font-display text-lg font-bold text-white">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-brand-muted">
                  {step.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Related Portfolio Projects */}
      {relatedProjects.length > 0 && (
        <section className="border-b border-white/5 bg-brand-section-alt py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-brand-accent">
                  Portfolio Proof
                </p>
                <h2 className="mt-2 font-display text-3xl font-extrabold text-white">
                  Related Projects
                </h2>
              </div>
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-brand-accent transition-colors hover:text-white"
              >
                <span>View All Case Studies</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-8 grid gap-5 md:grid-cols-3">
              {relatedProjects.map((project) => (
                <article
                  key={project.slug}
                  className="flex flex-col justify-between rounded-xl border border-white/10 bg-brand-surface p-6"
                >
                  <div>
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-brand-accent">
                      {project.category}
                    </span>
                    <h3 className="mt-2 font-display text-lg font-bold text-white">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-brand-muted">
                      {project.description}
                    </p>
                  </div>
                  <Link
                    href={`/projects/${project.slug}`}
                    className="mt-5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-accent transition-colors hover:text-white"
                  >
                    <span>Read {project.title} Case Study</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Service-Specific FAQs */}
      <section className="border-b border-white/5 bg-brand-section py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-brand-accent">
            FAQs
          </p>
          <h2 className="mt-2 font-display text-3xl font-extrabold text-white">
            Frequently Asked Questions
          </h2>

          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {service.faqs.map((faq) => (
              <article
                key={faq.id}
                className="corner-cut-card rounded-xl border border-white/10 bg-brand-surface p-6"
              >
                <div className="flex items-start gap-3">
                  <HelpCircle
                    className="mt-0.5 h-5 w-5 shrink-0 text-brand-accent"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="font-display text-base font-bold text-white sm:text-lg">
                      {faq.question}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-brand-muted">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="bg-brand-section-alt py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-extrabold text-white sm:text-4xl">
            {service.ctaHeading}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base text-brand-muted">
            {service.ctaCopy}
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/contact"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-md bg-brand-accent-btn px-7 py-3 text-xs font-bold uppercase tracking-wider text-white shadow-orange-glow transition-colors hover:bg-brand-accent-hover"
            >
              <span>Start a Project Enquiry</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/services"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-md border border-white/20 bg-brand-surface px-7 py-3 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:border-brand-accent hover:text-brand-accent"
            >
              <span>All Web Services</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
