import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Contact } from "@/components/Contact";
import { JsonLd } from "@/components/JsonLd";
import { PageShell } from "@/components/PageShell";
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

      <section className="hero-grid-pattern border-b border-white/10 bg-brand-bg py-14 sm:py-16">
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
          <h1 className="mt-3 max-w-3xl font-display text-3xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-5xl">
            Hire a WordPress &amp; Web Developer in Madurai
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-brand-muted">
            Share your website, WooCommerce, speed optimization, or SEO project requirements. Available in {SITE_CONFIG.location} and for remote collaborations across India.
          </p>
        </div>
      </section>

      <Contact hideHeader />
    </PageShell>
  );
}
