import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { PageShell } from "@/components/PageShell";
import { ServicesMobileExplorer } from "@/components/ServicesMobileExplorer";
import { SERVICES_OVERVIEW_PAGE } from "@/data/servicePages";
import { getEffectiveServicePages } from "@/lib/cmsStore";
import { buildBreadcrumbNode, createPageMetadata, getAbsoluteUrl } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: SERVICES_OVERVIEW_PAGE.seoTitle,
  description: SERVICES_OVERVIEW_PAGE.metaDescription,
  path: "/services",
});

export default async function ServicesOverviewPage() {
  const servicePages = await getEffectiveServicePages();
  const pageUrl = getAbsoluteUrl("/services");
  const rootUrl = getAbsoluteUrl("/");

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      buildBreadcrumbNode(
        [
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
        ],
        "/services"
      ),
      {
        "@type": "CollectionPage",
        "@id": `${pageUrl}#collection`,
        url: pageUrl,
        name: SERVICES_OVERVIEW_PAGE.seoTitle,
        description: SERVICES_OVERVIEW_PAGE.metaDescription,
        inLanguage: "en-IN",
        isPartOf: { "@id": `${rootUrl}#website` },
        mainEntity: {
          "@type": "ItemList",
          itemListElement: servicePages.map((service, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: service.navLabel,
            url: getAbsoluteUrl(service.path),
          })),
        },
      },
    ],
  };

  return (
    <PageShell>
      <JsonLd data={schema} />

      <section className="hero-grid-pattern border-b border-white/10 bg-brand-bg py-10 md:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: "Services", path: "/services" },
            ]}
          />
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-brand-accent">
            {SERVICES_OVERVIEW_PAGE.eyebrow}
          </p>
          <h1 className="mt-3 max-w-4xl font-display text-2xl font-extrabold leading-[1.12] tracking-tight text-white md:text-5xl">
            {SERVICES_OVERVIEW_PAGE.h1}
          </h1>
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-brand-muted md:mt-5 md:text-lg">
            {SERVICES_OVERVIEW_PAGE.intro}
          </p>
        </div>
      </section>

      <section className="bg-brand-section py-10 md:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <ServicesMobileExplorer services={servicePages} />

          <div className="hidden gap-6 md:grid md:grid-cols-2 lg:grid-cols-3">
            {servicePages.map((service) => (
              <article
                key={service.slug}
                className="corner-cut-card flex flex-col justify-between rounded-2xl border border-white/10 bg-brand-surface p-6 transition-colors hover:border-brand-border-accent"
              >
                <div>
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-brand-accent">
                    {service.eyebrow}
                  </span>
                  <h2 className="mt-2 font-display text-xl font-bold text-white">
                    {service.navLabel}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-brand-muted">
                    {service.heroSummary}
                  </p>
                  <ul className="mt-4 space-y-2">
                    {service.whatsIncluded.slice(0, 3).map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs leading-relaxed text-brand-text-secondary"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-accent"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href={service.path}
                  className="mt-6 inline-flex min-h-[42px] items-center justify-between rounded-md border border-brand-border-accent bg-brand-accent/10 px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-brand-accent transition-colors hover:bg-brand-accent-btn hover:text-white"
                >
                  <span>Explore {service.navLabel}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>

          <div className="mt-14 flex flex-wrap items-center justify-between gap-6 rounded-2xl border border-white/10 bg-brand-surface p-8">
            <div>
              <h2 className="font-display text-2xl font-bold text-white">
                Not sure which service fits best?
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-brand-muted">
                Send your website URL or project brief and I will recommend the right WordPress, eCommerce, speed, or SEO scope.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex min-h-[46px] items-center gap-2 rounded-md bg-brand-accent-btn px-6 py-3 text-xs font-bold uppercase tracking-wider text-white shadow-orange-glow transition-colors hover:bg-brand-accent-hover"
            >
              <span>Request a Free Consultation</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
