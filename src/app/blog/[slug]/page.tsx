import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  CheckCircle2,
  Clock,
  ExternalLink,
  ListChecks,
} from "lucide-react";
import { BlogSidebar } from "@/components/BlogSidebar";
import { BlogViewCounter } from "@/components/BlogViewCounter";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { PageShell } from "@/components/PageShell";
import { BLOG_POSTS, getBlogPostBySlug } from "@/data/blog";
import { SITE_CONFIG } from "@/data/site";
import {
  buildBreadcrumbNode,
  createPageMetadata,
  getAbsoluteUrl,
} from "@/lib/seo";

interface BlogArticlePageProps {
  params: Promise<{ slug: string }>;
}

function formatReadableDate(isoDate: string): string {
  const [year, month, day] = isoDate.split("-").map(Number);
  if (!year || !month || !day) return isoDate;
  const date = new Date(Date.UTC(year, month - 1, day));
  return date.toLocaleDateString("en-IN", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: BlogArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) {
    return {};
  }

  return createPageMetadata({
    title: post.seoTitle,
    description: post.seoDescription,
    path: `/blog/${post.slug}`,
    image: post.featuredImage,
    imageAlt: post.featuredImageAlt,
    type: "article",
  });
}

export default async function BlogArticlePage({
  params,
}: BlogArticlePageProps) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const pagePath = `/blog/${post.slug}`;
  const pageUrl = getAbsoluteUrl(pagePath);
  const rootUrl = getAbsoluteUrl("/");
  const relatedPosts = BLOG_POSTS.filter(
    (item) => item.slug !== post.slug
  ).slice(0, 3);

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      buildBreadcrumbNode(
        [
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
          { name: post.title, path: pagePath },
        ],
        pagePath
      ),
      {
        "@type": "BlogPosting",
        "@id": `${pageUrl}#article`,
        headline: post.title,
        description: post.seoDescription,
        image: getAbsoluteUrl(post.featuredImage),
        url: pageUrl,
        mainEntityOfPage: pageUrl,
        datePublished: post.publishedAt,
        dateModified: post.updatedAt,
        inLanguage: "en-IN",
        articleSection: post.category,
        keywords: post.tags.join(", "),
        author: { "@id": `${rootUrl}#person` },
        publisher: { "@id": `${rootUrl}#person` },
      },
    ],
  };

  return (
    <PageShell>
      <JsonLd data={schema} />

      {/* Article Hero Header */}
      <section className="hero-grid-pattern border-b border-white/10 bg-brand-bg py-10 md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: "Blog", path: "/blog" },
              { name: post.title, path: pagePath },
            ]}
          />

          <div className="flex flex-wrap items-center gap-3">
            <span
              className="rounded px-2.5 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-black"
              style={{ backgroundColor: post.accentColor }}
            >
              {post.category}
            </span>
            <span className="inline-flex items-center gap-1.5 font-mono text-xs text-brand-muted">
              <Calendar
                className="h-3.5 w-3.5 text-brand-accent"
                aria-hidden="true"
              />
              <time dateTime={post.publishedAt}>
                {formatReadableDate(post.publishedAt)}
              </time>
            </span>
            <span className="inline-flex items-center gap-1.5 font-mono text-xs text-brand-muted">
              <Clock
                className="h-3.5 w-3.5 text-brand-accent"
                aria-hidden="true"
              />
              <span>{post.readTime}</span>
            </span>
            <BlogViewCounter slug={post.slug} />
          </div>

          <h1 className="mt-4 max-w-4xl font-display text-2xl font-extrabold leading-[1.15] tracking-tight text-white md:text-5xl">
            {post.title}
          </h1>

          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-brand-muted md:text-lg">
            {post.excerpt}
          </p>

          {/* Author Byline */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
            <div className="flex items-center gap-3">
              <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full border border-brand-border-accent bg-brand-surface">
                <Image
                  src={SITE_CONFIG.photoPath}
                  alt={SITE_CONFIG.aboutPhotoAlt}
                  width={44}
                  height={44}
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <div>
                <p className="text-sm font-bold text-white">{SITE_CONFIG.name}</p>
                <p className="text-xs text-brand-muted">{SITE_CONFIG.title}</p>
              </div>
            </div>

            <Link
              href="/blog"
              className="hidden min-h-[40px] items-center gap-1.5 rounded-md border border-white/15 bg-brand-surface px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:border-brand-accent hover:text-brand-accent md:inline-flex"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>All Articles</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Main Article Body + Rich Blog Sidebar */}
      <section className="border-b border-white/5 bg-brand-section py-10 md:py-16">
        <div className="mx-auto grid max-w-7xl items-start gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* Article Column */}
          <article className="min-w-0 space-y-8 lg:col-span-8">
            {/* Featured Article Image */}
            <figure className="overflow-hidden rounded-2xl border border-white/10 bg-brand-surface shadow-card-dark">
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-brand-bg">
                <Image
                  src={post.featuredImage}
                  alt={post.featuredImageAlt}
                  title={post.featuredImageTitle}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 820px"
                  className="object-cover"
                />
              </div>
              {post.featuredImageCaption && (
                <figcaption className="border-t border-white/10 bg-brand-bg/70 px-4 py-2.5 text-center text-xs text-brand-muted">
                  {post.featuredImageCaption}
                </figcaption>
              )}
            </figure>

            {/* Key Takeaways Highlight Box */}
            <div className="corner-cut-card rounded-2xl border border-brand-border-accent bg-brand-surface p-5 shadow-card-dark sm:p-6">
              <div className="flex items-center gap-2">
                <ListChecks
                  className="h-5 w-5 text-brand-accent"
                  aria-hidden="true"
                />
                <h2 className="font-display text-lg font-bold text-white">
                  Key Takeaways
                </h2>
              </div>
              <ul className="mt-4 space-y-2.5">
                {post.keyTakeaways.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-brand-text-secondary"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-brand-accent"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Article Sections */}
            <div className="space-y-9">
              {post.sections.map((section) => (
                <section
                  key={section.id}
                  id={section.id}
                  className="scroll-mt-24 rounded-2xl border border-white/10 bg-brand-surface p-5 sm:p-7"
                >
                  <h2 className="font-display text-xl font-extrabold text-white sm:text-2xl">
                    {section.heading}
                  </h2>

                  {section.paragraphs.length > 0 && (
                    <div className="mt-4 space-y-4 text-sm leading-relaxed text-brand-text-secondary sm:text-base">
                      {section.paragraphs.map((paragraph, idx) => (
                        <p key={`${section.id}-p-${idx}`}>{paragraph}</p>
                      ))}
                    </div>
                  )}

                  {section.bodyBlocks && section.bodyBlocks.length > 0 && (
                    <div className="mt-4 space-y-4">
                      {section.bodyBlocks.map((block, bIdx) => {
                        if (block.type === "paragraph") {
                          return (
                            <p
                              key={`${section.id}-bb-${bIdx}`}
                              className="text-sm leading-relaxed text-brand-text-secondary sm:text-base"
                            >
                              {block.text}
                            </p>
                          );
                        }
                        if (block.type === "list") {
                          return (
                            <div
                              key={`${section.id}-bb-${bIdx}`}
                              className="border-t border-white/10 pt-4"
                            >
                              {block.intro && (
                                <p className="text-sm font-semibold text-white">
                                  {block.intro}
                                </p>
                              )}
                              {block.ordered ? (
                                <ol className="mt-3 list-decimal space-y-2.5 pl-5 text-sm leading-relaxed text-brand-muted marker:font-mono marker:font-semibold marker:text-brand-accent">
                                  {block.items.map((item, iIdx) => (
                                    <li key={`${section.id}-bb-${bIdx}-ol-${iIdx}`}>
                                      {item}
                                    </li>
                                  ))}
                                </ol>
                              ) : (
                                <ul className="mt-3 space-y-2.5">
                                  {block.items.map((item, iIdx) => (
                                    <li
                                      key={`${section.id}-bb-${bIdx}-ul-${iIdx}`}
                                      className="flex items-start gap-2.5 text-sm leading-relaxed text-brand-muted"
                                    >
                                      <span
                                        aria-hidden="true"
                                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-accent"
                                      />
                                      <span>{item}</span>
                                    </li>
                                  ))}
                                </ul>
                              )}
                            </div>
                          );
                        }
                        return (
                          <div
                            key={`${section.id}-bb-${bIdx}`}
                            className="flex flex-wrap items-center gap-3 pt-1"
                          >
                            {block.items.map((item) =>
                              item.external ? (
                                <a
                                  key={item.href}
                                  href={item.href}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex min-h-[40px] items-center gap-1.5 text-xs font-semibold text-brand-accent hover:underline"
                                >
                                  <span>{item.label}</span>
                                  <ExternalLink
                                    className="h-3.5 w-3.5"
                                    aria-hidden="true"
                                  />
                                </a>
                              ) : (
                                <Link
                                  key={item.href}
                                  href={item.href}
                                  className={
                                    item.variant === "primary"
                                      ? "inline-flex min-h-[46px] items-center gap-2 rounded-md bg-brand-accent-btn px-5 py-3 text-xs font-bold uppercase tracking-wider text-white shadow-orange-glow transition-colors hover:bg-brand-accent-hover"
                                      : "inline-flex min-h-[40px] items-center gap-1.5 text-xs font-semibold text-brand-accent hover:underline"
                                  }
                                >
                                  <span>{item.label}</span>
                                  <ArrowRight
                                    className="h-3.5 w-3.5"
                                    aria-hidden="true"
                                  />
                                </Link>
                              )
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {section.listIntro && (
                    <p className="mt-5 text-sm font-semibold text-white">
                      {section.listIntro}
                    </p>
                  )}

                  {section.bullets && section.bullets.length > 0 && (
                    section.ordered ? (
                      <ol className="mt-3 list-decimal space-y-2.5 border-t border-white/10 pl-5 pt-4 text-sm leading-relaxed text-brand-muted marker:font-mono marker:font-semibold marker:text-brand-accent">
                        {section.bullets.map((bullet, idx) => (
                          <li key={`${section.id}-ol-${idx}`}>{bullet}</li>
                        ))}
                      </ol>
                    ) : (
                      <ul className="mt-3 space-y-2.5 border-t border-white/10 pt-4">
                        {section.bullets.map((bullet, idx) => (
                          <li
                            key={`${section.id}-ul-${idx}`}
                            className="flex items-start gap-2.5 text-sm leading-relaxed text-brand-muted"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-accent"
                            />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    )
                  )}

                  {section.table && (
                    <div className="mt-5 overflow-hidden rounded-xl border border-white/10 bg-brand-bg">
                      <div className="overflow-x-auto">
                        <table className="w-full border-collapse text-left text-sm">
                          <thead>
                            <tr className="border-b border-white/10 bg-white/[0.04]">
                              {section.table.headers.map((header) => (
                                <th
                                  key={header}
                                  scope="col"
                                  className="px-4 py-3 font-mono text-xs font-semibold uppercase tracking-wider text-brand-accent"
                                >
                                  {header}
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-white/10">
                            {section.table.rows.map((row, rIdx) => (
                              <tr key={`${section.id}-row-${rIdx}`}>
                                {row.map((cell, cIdx) => (
                                  <td
                                    key={`${section.id}-cell-${rIdx}-${cIdx}`}
                                    className={`px-4 py-3 ${
                                      cIdx === 0
                                        ? "font-medium text-white"
                                        : "font-mono text-brand-text-secondary"
                                    }`}
                                  >
                                    {cell}
                                  </td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                      {section.table.note && (
                        <p className="border-t border-white/10 bg-brand-surface/50 px-4 py-3 text-xs leading-relaxed text-brand-muted">
                          {section.table.note}
                        </p>
                      )}
                    </div>
                  )}

                  {section.subsections && section.subsections.length > 0 && (
                    <div className="mt-6 space-y-6 border-t border-white/10 pt-6">
                      {section.subsections.map((sub, subIdx) => (
                        <div
                          key={`${section.id}-sub-${subIdx}`}
                          className="rounded-xl border border-white/5 bg-brand-bg/50 p-4 sm:p-5"
                        >
                          <h3 className="font-display text-lg font-bold text-white sm:text-xl">
                            {sub.heading}
                          </h3>
                          <div className="mt-3 space-y-3 text-sm leading-relaxed text-brand-text-secondary sm:text-base">
                            {sub.paragraphs.map((p, pIdx) => (
                              <p key={`${section.id}-sub-${subIdx}-p-${pIdx}`}>
                                {p}
                              </p>
                            ))}
                          </div>
                          {sub.listIntro && (
                            <p className="mt-4 text-sm font-semibold text-white">
                              {sub.listIntro}
                            </p>
                          )}
                          {sub.bullets && sub.bullets.length > 0 && (
                            sub.ordered ? (
                              <ol className="mt-2.5 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-brand-muted marker:font-mono marker:font-semibold marker:text-brand-accent">
                                {sub.bullets.map((b, bIdx) => (
                                  <li
                                    key={`${section.id}-sub-${subIdx}-ol-${bIdx}`}
                                  >
                                    {b}
                                  </li>
                                ))}
                              </ol>
                            ) : (
                              <ul className="mt-2.5 space-y-2">
                                {sub.bullets.map((b, bIdx) => (
                                  <li
                                    key={`${section.id}-sub-${subIdx}-ul-${bIdx}`}
                                    className="flex items-start gap-2.5 text-sm leading-relaxed text-brand-muted"
                                  >
                                    <span
                                      aria-hidden="true"
                                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-accent"
                                    />
                                    <span>{b}</span>
                                  </li>
                                ))}
                              </ul>
                            )
                          )}
                          {sub.codeSnippet && (
                            <p className="mt-3 inline-block rounded-md border border-white/10 bg-[#0B0C10] px-3 py-1.5 font-mono text-xs text-brand-accent">
                              <code>{sub.codeSnippet}</code>
                            </p>
                          )}
                          {sub.links && sub.links.length > 0 && (
                            <div className="mt-4 flex flex-wrap gap-3">
                              {sub.links.map((item) =>
                                item.external ? (
                                  <a
                                    key={item.href}
                                    href={item.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex min-h-[40px] items-center gap-1.5 text-xs font-semibold text-brand-accent hover:underline"
                                  >
                                    <span>{item.label}</span>
                                    <ExternalLink
                                      className="h-3.5 w-3.5"
                                      aria-hidden="true"
                                    />
                                  </a>
                                ) : (
                                  <Link
                                    key={item.href}
                                    href={item.href}
                                    className="inline-flex min-h-[40px] items-center gap-1.5 text-xs font-semibold text-brand-accent hover:underline"
                                  >
                                    <span>{item.label}</span>
                                    <ArrowRight
                                      className="h-3.5 w-3.5"
                                      aria-hidden="true"
                                    />
                                  </Link>
                                )
                              )}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}

                  {section.links && section.links.length > 0 && (
                    <div className="mt-6 flex flex-wrap items-center gap-3">
                      {section.links.map((item) =>
                        item.external ? (
                          <a
                            key={item.href}
                            href={item.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-white/20 bg-brand-bg px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:border-brand-accent hover:text-brand-accent"
                          >
                            <span>{item.label}</span>
                            <ExternalLink
                              className="h-3.5 w-3.5"
                              aria-hidden="true"
                            />
                          </a>
                        ) : (
                          <Link
                            key={item.href}
                            href={item.href}
                            className={
                              item.variant === "primary"
                                ? "inline-flex min-h-[46px] items-center gap-2 rounded-md bg-brand-accent-btn px-5 py-3 text-xs font-bold uppercase tracking-wider text-white shadow-orange-glow transition-colors hover:bg-brand-accent-hover"
                                : "inline-flex min-h-[46px] items-center gap-2 rounded-md border border-white/20 bg-brand-bg px-5 py-3 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:border-brand-accent hover:text-brand-accent"
                            }
                          >
                            <span>{item.label}</span>
                            <ArrowRight
                              className="h-4 w-4"
                              aria-hidden="true"
                            />
                          </Link>
                        )
                      )}
                    </div>
                  )}

                  {section.codeTip && (
                    <div className="mockup-dark mt-5 overflow-hidden rounded-xl border border-white/10 bg-[#0B0C10]">
                      <div className="border-b border-white/10 bg-black/40 px-4 py-2 font-mono text-[11px] font-semibold text-brand-accent">
                        {section.codeTip.label}
                      </div>
                      <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-slate-200">
                        <code>{section.codeTip.snippet}</code>
                      </pre>
                    </div>
                  )}
                </section>
              ))}
            </div>

            {/* Topic Tags */}
            <div className="flex flex-wrap items-center gap-2 pt-2">
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-brand-muted">
                Topics:
              </span>
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-white/15 bg-brand-surface px-3 py-1 font-mono text-xs text-brand-text-secondary"
                >
                  {tag}
                </span>
              ))}
            </div>
          </article>

          {/* Right 4 Columns: TOC, Trending Blogs, Categories, Services, Hire Me Form */}
          <div className="lg:col-span-4">
            <BlogSidebar
              currentSlug={post.slug}
              defaultServiceSlug={post.relatedServiceSlug}
              sections={post.sections}
            />
          </div>
        </div>
      </section>

      {/* Related Articles */}
      {relatedPosts.length > 0 && (
        <section className="bg-brand-section-alt py-12 md:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h2 className="font-display text-2xl font-extrabold text-white">
                More Technical Guides
              </h2>
              <Link
                href="/blog"
                className="inline-flex min-h-[44px] items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-brand-accent hover:underline"
              >
                <span>Browse All Articles</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-6 grid gap-5 md:grid-cols-3">
              {relatedPosts.map((related) => (
                <article
                  key={related.slug}
                  className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-brand-surface transition-colors hover:border-brand-border-accent"
                >
                  <div>
                    <Link
                      href={`/blog/${related.slug}`}
                      className="relative block aspect-[16/9] w-full overflow-hidden border-b border-white/10 bg-brand-bg"
                    >
                      <Image
                        src={related.featuredImage}
                        alt={related.featuredImageAlt}
                        title={related.featuredImageTitle}
                        fill
                        sizes="(max-width: 768px) 100vw, 380px"
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </Link>
                    <div className="p-5 pb-0">
                      <span
                        className="inline-block rounded px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-black"
                        style={{ backgroundColor: related.accentColor }}
                      >
                        {related.category}
                      </span>
                      <h3 className="mt-3 font-display text-lg font-bold leading-snug text-white">
                        <Link
                          href={`/blog/${related.slug}`}
                          className="transition-colors hover:text-brand-accent"
                        >
                          {related.title}
                        </Link>
                      </h3>
                      <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-brand-muted">
                        {related.excerpt}
                      </p>
                    </div>
                  </div>
                  <div className="p-5 pt-4">
                    <Link
                      href={`/blog/${related.slug}`}
                      aria-label={`Read related guide: ${related.title}`}
                      className="inline-flex min-h-[40px] items-center gap-1 text-xs font-bold text-brand-accent hover:underline"
                    >
                      <span>
                        Read Guide
                        <span className="sr-only"> — {related.title}</span>
                      </span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}
    </PageShell>
  );
}
