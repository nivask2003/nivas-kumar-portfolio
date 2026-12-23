import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import { BlogExplorer } from "@/components/BlogExplorer";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { PageShell } from "@/components/PageShell";
import { BLOG_CATEGORIES } from "@/data/blog";
import {
  getEffectiveBlogPosts,
  getEffectiveServicePages,
} from "@/lib/cmsStore";
import {
  buildBreadcrumbNode,
  createPageMetadata,
  getAbsoluteUrl,
} from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "WordPress & Web Dev Blog | Nivas Kumar",
  description:
    "Practical guides on WordPress, Elementor Pro, WooCommerce checkout, Core Web Vitals speed optimization, and technical SEO by Nivas Kumar S.",
  path: "/blog",
});

export default async function BlogIndexPage() {
  const [posts, servicePages] = await Promise.all([
    getEffectiveBlogPosts(),
    getEffectiveServicePages(),
  ]);
  const pageUrl = getAbsoluteUrl("/blog");
  const rootUrl = getAbsoluteUrl("/");

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      buildBreadcrumbNode(
        [
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
        ],
        "/blog"
      ),
      {
        "@type": "CollectionPage",
        "@id": `${pageUrl}#collection`,
        url: pageUrl,
        name: "WordPress & Web Development Blog | Nivas Kumar",
        description:
          "Practical articles on WordPress, Elementor Pro, WooCommerce, Core Web Vitals speed optimization, and technical SEO.",
        inLanguage: "en-IN",
        isPartOf: { "@id": `${rootUrl}#website` },
        mainEntity: {
          "@type": "ItemList",
          itemListElement: posts.map((post, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: post.title,
            url: getAbsoluteUrl(`/blog/${post.slug}`),
          })),
        },
      },
    ],
  };

  return (
    <PageShell>
      <JsonLd data={schema} />

      {/* Editorial Hero Header */}
      <section className="hero-grid-pattern relative overflow-hidden border-b border-white/10 bg-brand-bg py-10 md:py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-0 h-72 w-72 rounded-full bg-brand-accent/15 blur-[120px]"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: "Blog", path: "/blog" },
            ]}
          />

          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-brand-surface px-3.5 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-accent">
              <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Technical Blog &amp; Playbooks</span>
            </span>
            <span className="rounded-full border border-white/10 bg-brand-surface/70 px-3 py-1.5 font-mono text-[11px] text-brand-text-secondary">
              {posts.length} Guides · {BLOG_CATEGORIES.length} Topics
            </span>
          </div>

          <h1 className="mt-4 max-w-4xl font-display text-2xl font-extrabold leading-[1.12] tracking-tight text-white md:text-5xl">
            WordPress, Speed &amp; SEO Insights for Modern Websites
          </h1>
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-brand-muted md:mt-5 md:text-lg">
            Actionable checklists and implementation notes from building production WordPress sites, Elementor Pro layouts, WooCommerce stores, and high-scoring Core Web Vitals experiences.
          </p>
        </div>
      </section>

      {/* Interactive Filter, Featured Spotlight & Grid */}
      <section className="bg-brand-section py-10 md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <BlogExplorer posts={posts} services={servicePages} />

          {/* Bottom Consultation Banner */}
          <div className="mt-14 flex flex-wrap items-center justify-between gap-6 rounded-2xl border border-white/10 bg-brand-surface p-6 shadow-card-dark md:p-8">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-brand-accent">
                Need Hands-On Implementation?
              </p>
              <h2 className="mt-1.5 font-display text-2xl font-bold text-white">
                Want help applying these optimizations to your site?
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-brand-muted">
                Browse my dedicated WordPress, WooCommerce, speed, or SEO services, or message me directly with your site URL.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/services"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-md border border-white/20 bg-brand-bg px-5 py-3 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:border-brand-accent hover:text-brand-accent"
              >
                <span>View Services</span>
              </Link>
              <Link
                href="/contact"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-md bg-brand-accent-btn px-6 py-3 text-xs font-bold uppercase tracking-wider text-white shadow-orange-glow transition-colors hover:bg-brand-accent-hover"
              >
                <span>Discuss Your Project</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
