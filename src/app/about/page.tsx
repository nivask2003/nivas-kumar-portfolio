import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Briefcase, CheckCircle2, GraduationCap } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { PageShell } from "@/components/PageShell";
import { ABOUT_CONTENT, SITE_CONFIG } from "@/data/site";
import { TECH_STACK, TOOLING_CHIPS } from "@/data/skills";
import { buildBreadcrumbNode, createPageMetadata, getAbsoluteUrl } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "About Nivas Kumar S | WordPress Developer Madurai",
  description:
    "About Nivas Kumar S, WordPress and Web Developer in Madurai with 2+ years of agency experience in Elementor Pro, WooCommerce, React and SEO.",
  path: "/about",
  type: "profile",
});

export default function AboutPage() {
  const pageUrl = getAbsoluteUrl("/about");
  const rootUrl = getAbsoluteUrl("/");

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      buildBreadcrumbNode(
        [
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ],
        "/about"
      ),
      {
        "@type": "ProfilePage",
        "@id": `${pageUrl}#profilepage`,
        url: pageUrl,
        name: "About Nivas Kumar S | WordPress Developer Madurai",
        inLanguage: "en-IN",
        isPartOf: { "@id": `${rootUrl}#website` },
        mainEntity: { "@id": `${rootUrl}#person` },
      },
    ],
  };

  return (
    <PageShell>
      <JsonLd data={schema} />

      <section className="hero-grid-pattern border-b border-white/10 bg-brand-bg py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: "About", path: "/about" },
            ]}
          />

          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-brand-accent">
                Madurai, Tamil Nadu · 2+ Years Experience
              </p>
              <h1 className="mt-3 font-display text-3xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-5xl">
                {ABOUT_CONTENT.heading}
              </h1>
              <p className="mt-5 text-base leading-relaxed text-brand-muted sm:text-lg">
                {ABOUT_CONTENT.summary}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href="/services"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-md bg-brand-accent-btn px-6 py-3 text-xs font-bold uppercase tracking-wider text-white shadow-orange-glow transition-colors hover:bg-brand-accent-hover"
                >
                  <span>Explore Services</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/projects"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-md border border-white/20 bg-brand-surface px-6 py-3 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:border-brand-accent hover:text-brand-accent"
                >
                  <span>View Case Studies</span>
                </Link>
                <a
                  href={SITE_CONFIG.cvPath}
                  download
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-md border border-white/15 px-5 py-3 text-xs font-bold uppercase tracking-wider text-brand-text-secondary transition-colors hover:border-brand-accent hover:text-white"
                >
                  <span>Download CV</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative mx-auto max-w-[360px] overflow-hidden rounded-2xl border border-white/10 bg-brand-surface p-6">
                <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-brand-bg/60">
                  <Image
                    src={SITE_CONFIG.photoPath}
                    alt={SITE_CONFIG.aboutPhotoAlt}
                    fill
                    priority
                    sizes="(max-width: 1024px) 320px, 360px"
                    className="object-contain object-bottom"
                  />
                </div>
                <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
                  <div>
                    <p className="font-display text-2xl font-black text-brand-accent">
                      {ABOUT_CONTENT.badgeNumber}
                    </p>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-brand-muted">
                      {ABOUT_CONTENT.badgeLabel}
                    </p>
                  </div>
                  <Image
                    src={SITE_CONFIG.signaturePath}
                    alt={SITE_CONFIG.signatureAlt}
                    width={130}
                    height={44}
                    className="h-auto w-[120px] object-contain"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities & Core Stack */}
      <section className="border-b border-white/5 bg-brand-section py-16 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <h2 className="font-display text-2xl font-extrabold text-white sm:text-3xl">
              What I Handle End-to-End
            </h2>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {ABOUT_CONTENT.checklist.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-brand-surface px-4 py-3 text-sm text-brand-text-secondary"
                >
                  <CheckCircle2
                    className="h-4 w-4 shrink-0 text-brand-accent"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6">
            <h2 className="font-display text-2xl font-extrabold text-white sm:text-3xl">
              Technical Skills &amp; Tooling
            </h2>
            <p className="mt-3 text-sm text-brand-muted">
              Daily technologies used across WordPress agencies, eCommerce setups, and modern front-end development:
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {TECH_STACK.map((tech) => (
                <span
                  key={tech.name}
                  className="rounded-full border border-white/15 bg-brand-surface px-3.5 py-2 font-mono text-xs font-medium text-white md:rounded-md"
                >
                  {tech.name}
                </span>
              ))}
              {TOOLING_CHIPS.map((chip) => (
                <span
                  key={chip.name}
                  className="rounded-full border border-brand-border-accent bg-brand-accent/10 px-3.5 py-2 font-mono text-xs font-medium text-brand-accent md:rounded-md"
                >
                  {chip.name}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Agency Experience & Education */}
      <section className="bg-brand-section-alt py-16 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-8">
            <div className="mb-6 flex items-center gap-2.5">
              <Briefcase className="h-5 w-5 text-brand-accent" aria-hidden="true" />
              <h2 className="font-display text-2xl font-extrabold text-white">
                Agency Experience
              </h2>
            </div>

            <div className="space-y-5 border-l-2 border-brand-border-accent pl-4 md:border-l-0 md:pl-0">
              {ABOUT_CONTENT.experiences.map((exp) => (
                <article
                  key={`${exp.company}-${exp.period}`}
                  className="corner-cut-card relative rounded-xl border border-white/10 bg-brand-surface p-5 md:p-6"
                >
                  <span
                    aria-hidden="true"
                    className="absolute -left-[25px] top-6 h-3 w-3 rounded-full border-2 border-brand-bg bg-brand-accent shadow-[0_0_8px_#FF6B1A] md:hidden"
                  />
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-display text-lg font-bold text-white">
                      {exp.role}{" "}
                      <span className="text-brand-accent">| {exp.company}</span>
                    </h3>
                    <span className="font-mono text-xs text-brand-muted">
                      {exp.period}
                    </span>
                  </div>
                  <ul className="mt-3 space-y-2 text-sm text-brand-muted">
                    {exp.highlights.map((bullet) => (
                      <li key={bullet} className="flex gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-accent"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>

          <div className="lg:col-span-4">
            <div className="mb-6 flex items-center gap-2.5">
              <GraduationCap
                className="h-5 w-5 text-brand-accent"
                aria-hidden="true"
              />
              <h2 className="font-display text-2xl font-extrabold text-white">
                Education
              </h2>
            </div>
            <article className="corner-cut-card rounded-xl border border-white/10 bg-brand-surface p-6">
              <span className="font-mono text-xs font-semibold text-brand-accent">
                {ABOUT_CONTENT.education.period}
              </span>
              <h3 className="mt-2 font-display text-base font-bold text-white">
                {ABOUT_CONTENT.education.degree}
              </h3>
              <p className="mt-1.5 text-sm text-brand-muted">
                {ABOUT_CONTENT.education.institution}
              </p>
            </article>

            <div className="mt-6 rounded-xl border border-brand-border-accent bg-brand-surface p-6">
              <h3 className="font-display text-lg font-bold text-white">
                Open for Freelance &amp; Remote Roles
              </h3>
              <p className="mt-2 text-sm text-brand-muted">
                Based in {SITE_CONFIG.location} and available for remote client work across India.
              </p>
              <Link
                href="/contact"
                className="mt-5 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md bg-brand-accent-btn px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-brand-accent-hover"
              >
                <span>Get in Touch</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
