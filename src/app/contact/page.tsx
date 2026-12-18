import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Contact } from "@/components/Contact";
import { JsonLd } from "@/components/JsonLd";
import { PageShell } from "@/components/PageShell";
import { SERVICE_PAGES } from "@/data/servicePages";
import { SITE_CONFIG } from "@/data/site";
import { buildBreadcrumbNode, createPageMetadata, getAbsoluteUrl } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Contact Nivas Kumar | Hire Web Developer Madurai",
  description:
    "Contact Nivas Kumar S for freelance WordPress development, WooCommerce stores, speed optimization, and responsive web design in Madurai or remotely.",
  path: "/contact",
});

export default function ContactPage() {
  const pageUrl = getAbsoluteUrl("/contact");
  const rootUrl = getAbsoluteUrl("/");

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      buildBreadcrumbNode(
        [
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ],
        "/contact"
      ),
      {
        "@type": "ContactPage",
        "@id": `${pageUrl}#contactpage`,
        url: pageUrl,
        name: "Contact Nivas Kumar | Hire Web Developer Madurai",
        inLanguage: "en-IN",
        isPartOf: { "@id": `${rootUrl}#website` },
        mainEntity: { "@id": `${rootUrl}#person` },
      },
    ],
  };

  return (
    <PageShell>
      <JsonLd data={schema} />

      <section className="hero-grid-pattern border-b border-white/10 bg-brand-bg py-10 md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: "Contact", path: "/contact" },
            ]}
          />
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-brand-accent">
            Freelance Web Developer in Madurai
          </p>
          <h1 className="mt-3 max-w-3xl font-display text-2xl font-extrabold leading-[1.12] tracking-tight text-white md:text-5xl">
            Hire a WordPress &amp; Web Developer in Madurai
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-brand-muted md:text-base">
            Share your website, WooCommerce, speed optimization, or SEO project requirements. Available in {SITE_CONFIG.location} and for remote collaborations across India.
          </p>
        </div>
      </section>

      <Contact hideHeader />

      {/* Helpful Enquiry Scope & Service Links (resolves thin content & strengthens internal linking) */}
      <section className="border-t border-white/10 bg-brand-section py-14 sm:py-16">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-brand-accent">
              Before You Message
            </p>
            <h2 className="mt-2 font-display text-2xl font-extrabold text-white sm:text-3xl">
              What to Include in Your Project Brief
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-brand-muted sm:text-base">
              Whether you need a brand-new business website in Madurai, an Elementor Pro redesign, a WooCommerce online store, or Core Web Vitals troubleshooting, sharing clear project details helps me recommend the right technical approach right away.
            </p>
            <ul className="mt-5 space-y-3">
              {[
                "Your website URL (if redesigning or optimizing an existing WordPress site) or your business overview for a fresh build.",
                "Key pages and features required, such as tour packages, course listings, product checkout flows, or Fluent Forms enquiry workflows.",
                "Any reference websites, design layouts, or brand guidelines you would like me to follow accurately.",
                "Your preferred communication channel — email, phone call, or WhatsApp — along with your target launch window.",
              ].map((tip) => (
                <li
                  key={tip}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-brand-text-secondary"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-brand-accent"
                    aria-hidden="true"
                  />
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-brand-accent">
              Explore Specific Scopes
            </p>
            <h2 className="mt-2 font-display text-2xl font-extrabold text-white sm:text-3xl">
              Services Available for Freelance &amp; Agency Work
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-brand-muted sm:text-base">
              Review detailed deliverables, process steps, and FAQs for each area before starting your project conversation:
            </p>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {SERVICE_PAGES.map((service) => (
                <Link
                  key={service.slug}
                  href={service.path}
                  className="flex min-h-[52px] items-center justify-between gap-2 rounded-xl border border-white/10 bg-brand-surface px-4 py-3 text-xs font-bold text-white transition-colors hover:border-brand-accent hover:text-brand-accent"
                >
                  <span>{service.navLabel}</span>
                  <ArrowRight className="h-4 w-4 shrink-0 text-brand-accent" aria-hidden="true" />
                </Link>
              ))}
              <Link
                href="/projects"
                className="flex min-h-[52px] items-center justify-between gap-2 rounded-xl border border-brand-border-accent bg-brand-accent/10 px-4 py-3 text-xs font-bold text-brand-accent transition-colors hover:bg-brand-accent-btn hover:text-white"
              >
                <span>View Case Studies</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
