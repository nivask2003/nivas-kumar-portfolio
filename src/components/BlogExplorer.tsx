"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Calendar,
  Clock,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import {
  BLOG_CATEGORIES,
  type BlogCategory,
  type BlogPost,
} from "@/data/blog";
import { BlogSidebar } from "./BlogSidebar";

interface BlogExplorerProps {
  posts: BlogPost[];
}

type CategoryFilter = "All" | BlogCategory;

function formatPostDate(isoDate: string): string {
  const [year, month, day] = isoDate.split("-").map(Number);
  if (!year || !month || !day) return isoDate;
  const date = new Date(Date.UTC(year, month - 1, day));
  return date.toLocaleDateString("en-IN", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });
}

export function BlogExplorer({ posts }: BlogExplorerProps) {
  const [selectedCategory, setSelectedCategory] =
    useState<CategoryFilter>("All");
  const [query, setQuery] = useState("");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const paramCat = params.get("category");
    if (
      paramCat &&
      (BLOG_CATEGORIES as readonly string[]).includes(paramCat)
    ) {
      setSelectedCategory(paramCat as BlogCategory);
    }
  }, []);

  const categories: CategoryFilter[] = ["All", ...BLOG_CATEGORIES];

  const categoryCounts = useMemo(() => {
    const counts = new Map<CategoryFilter, number>();
    counts.set("All", posts.length);
    for (const cat of BLOG_CATEGORIES) {
      counts.set(
        cat,
        posts.filter((post) => post.category === cat).length
      );
    }
    return counts;
  }, [posts]);

  const filteredPosts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return posts.filter((post) => {
      const matchesCategory =
        selectedCategory === "All" || post.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!normalizedQuery) return true;
      const haystack = [
        post.title,
        post.excerpt,
        post.category,
        ...post.tags,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(normalizedQuery);
    });
  }, [posts, selectedCategory, query]);

  const showSpotlight =
    selectedCategory === "All" && query.trim().length === 0;
  const spotlightPost = showSpotlight
    ? (filteredPosts.find((post) => post.featured) ?? filteredPosts[0])
    : undefined;
  const gridPosts = spotlightPost
    ? filteredPosts.filter((post) => post.slug !== spotlightPost.slug)
    : filteredPosts;

  return (
    <div className="space-y-8">
      {/* Search + Quick Category Filter Bar */}
      <div className="rounded-2xl border border-white/10 bg-brand-surface p-4 shadow-card-dark sm:p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div
            role="tablist"
            aria-label="Filter articles by topic"
            className="no-scrollbar flex gap-2 overflow-x-auto pb-1 lg:flex-wrap lg:overflow-visible lg:pb-0"
          >
            {categories.map((category) => {
              const isSelected = selectedCategory === category;
              const count = categoryCounts.get(category) ?? 0;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedCategory(category)}
                  className={`inline-flex min-h-[44px] shrink-0 cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-xs font-bold transition-all active:scale-[0.98] ${
                    isSelected
                      ? "bg-brand-accent-btn text-white shadow-orange-glow"
                      : "border border-white/15 bg-brand-bg text-brand-text-secondary hover:border-brand-accent hover:text-white"
                  }`}
                >
                  <span>{category}</span>
                  <span
                    className={`rounded-full px-1.5 py-0.5 font-mono text-[10px] ${
                      isSelected
                        ? "bg-black/20 text-white"
                        : "bg-brand-surface text-brand-muted"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72 lg:shrink-0">
            <label htmlFor="blog-search" className="sr-only">
              Search articles
            </label>
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-brand-muted"
              aria-hidden="true"
            />
            <input
              id="blog-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search WordPress, SEO, CWV..."
              className="min-h-[44px] w-full rounded-xl border border-white/15 bg-brand-input py-2.5 pl-10 pr-10 text-base text-white placeholder:text-brand-muted/70 focus:border-brand-accent md:text-sm"
            />
            {query.length > 0 && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear article search"
                className="absolute right-1.5 top-1/2 inline-flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-lg text-brand-muted transition-colors hover:text-white"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Main Content + Sidebar Grid */}
      <div className="grid items-start gap-8 lg:grid-cols-12">
        {/* Left 8 Columns: Spotlight + Article Grid */}
        <div className="min-w-0 space-y-8 lg:col-span-8">
          {posts.length === 0 ? (
            <div className="corner-cut-card rounded-2xl border border-brand-border-accent bg-brand-surface px-6 py-14 text-center shadow-card-dark sm:px-10">
              <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-brand-border-accent bg-brand-accent/10 text-brand-accent">
                <BookOpen className="h-7 w-7" aria-hidden="true" />
              </div>
              <p className="mt-4 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-brand-accent">
                Editorial Space
              </p>
              <h2 className="mt-2 font-display text-2xl font-extrabold text-white sm:text-3xl">
                Articles Coming Soon
              </h2>
              <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-brand-muted sm:text-base">
                New hands-on guides covering WordPress, Elementor Pro, WooCommerce stores, Core Web Vitals optimization, and technical SEO will be published here soon.
              </p>
              <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                <Link
                  href="/projects"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-lg bg-brand-accent-btn px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white shadow-orange-glow transition-colors hover:bg-brand-accent-hover"
                >
                  <span>Browse Live Projects</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/services"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-lg border border-white/20 bg-brand-bg px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:border-brand-accent hover:text-brand-accent"
                >
                  <span>Explore Services</span>
                </Link>
              </div>
            </div>
          ) : filteredPosts.length === 0 ? (
            <div className="rounded-2xl border border-white/10 bg-brand-surface px-6 py-12 text-center">
              <BookOpen
                className="mx-auto h-8 w-8 text-brand-accent"
                aria-hidden="true"
              />
              <h2 className="mt-3 font-display text-xl font-bold text-white">
                No matching articles found
              </h2>
              <p className="mx-auto mt-2 max-w-md text-sm text-brand-muted">
                Try another keyword or reset the topic filter to browse all WordPress, WooCommerce, Speed, and SEO guides.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory("All");
                  setQuery("");
                }}
                className="mt-5 inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-lg bg-brand-accent-btn px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white shadow-orange-glow transition-colors hover:bg-brand-accent-hover"
              >
                <span>Reset Filters</span>
              </button>
            </div>
          ) : (
            <>
              {/* Featured Editorial Spotlight Card */}
              {spotlightPost && (
                <article className="corner-cut-card group overflow-hidden rounded-2xl border border-brand-border-accent bg-brand-surface shadow-card-dark transition-colors hover:border-brand-accent">
                  <Link
                    href={`/blog/${spotlightPost.slug}`}
                    className="relative block aspect-[16/9] w-full overflow-hidden border-b border-white/10 bg-brand-bg"
                  >
                    <Image
                      src={spotlightPost.featuredImage}
                      alt={spotlightPost.featuredImageAlt}
                      title={spotlightPost.featuredImageTitle}
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 800px"
                      className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </Link>

                  <div className="p-6 md:p-7">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-border-accent bg-brand-accent/10 px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-brand-accent">
                        <Sparkles className="h-3 w-3" aria-hidden="true" />
                        <span>Featured Guide</span>
                      </span>
                      <span
                        className="rounded px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-black"
                        style={{ backgroundColor: spotlightPost.accentColor }}
                      >
                        {spotlightPost.category}
                      </span>
                    </div>

                    <h2 className="mt-4 font-display text-2xl font-extrabold leading-tight text-white transition-colors group-hover:text-brand-accent sm:text-3xl">
                      <Link href={`/blog/${spotlightPost.slug}`}>
                        {spotlightPost.title}
                      </Link>
                    </h2>

                    <p className="mt-3 text-sm leading-relaxed text-brand-muted sm:text-base">
                      {spotlightPost.excerpt}
                    </p>

                    <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
                      <div className="flex flex-wrap items-center gap-4 text-xs text-brand-text-secondary">
                        <span className="inline-flex items-center gap-1.5 font-mono">
                          <Calendar
                            className="h-3.5 w-3.5 text-brand-accent"
                            aria-hidden="true"
                          />
                          <span>{formatPostDate(spotlightPost.publishedAt)}</span>
                        </span>
                        <span className="inline-flex items-center gap-1.5 font-mono">
                          <Clock
                            className="h-3.5 w-3.5 text-brand-accent"
                            aria-hidden="true"
                          />
                          <span>{spotlightPost.readTime}</span>
                        </span>
                      </div>

                      <Link
                        href={`/blog/${spotlightPost.slug}`}
                        aria-label={`Read featured article: ${spotlightPost.title}`}
                        className="inline-flex min-h-[46px] items-center gap-2 rounded-lg bg-brand-accent-btn px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white shadow-orange-glow transition-all hover:bg-brand-accent-hover active:scale-[0.98]"
                      >
                        <span>Read Full Guide</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              )}

              {/* 2-Column Article Cards Grid beside Sidebar */}
              {gridPosts.length > 0 && (
                <div className="grid gap-6 md:grid-cols-2">
                  {gridPosts.map((post) => (
                    <article
                      key={post.slug}
                      className="corner-cut-card group flex flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-brand-surface shadow-card-dark transition-all duration-200 hover:-translate-y-1 hover:border-brand-border-accent"
                    >
                      <div>
                        <Link
                          href={`/blog/${post.slug}`}
                          className="relative block aspect-[16/9] w-full overflow-hidden border-b border-white/10 bg-brand-bg"
                        >
                          <Image
                            src={post.featuredImage}
                            alt={post.featuredImageAlt}
                            title={post.featuredImageTitle}
                            fill
                            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 400px"
                            className="object-cover transition-transform duration-300 group-hover:scale-105"
                          />
                        </Link>

                        <div className="p-5 pb-0">
                          <div className="flex items-center justify-between gap-2">
                            <span
                              className="rounded px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-black"
                              style={{ backgroundColor: post.accentColor }}
                            >
                              {post.category}
                            </span>
                            <span className="inline-flex items-center gap-1 font-mono text-[11px] text-brand-muted">
                              <Clock
                                className="h-3 w-3 text-brand-accent"
                                aria-hidden="true"
                              />
                              <span>{post.readTime}</span>
                            </span>
                          </div>

                          <h2 className="mt-3.5 font-display text-xl font-bold leading-snug text-white transition-colors group-hover:text-brand-accent">
                            <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                          </h2>

                          <p className="mt-2.5 text-sm leading-relaxed text-brand-muted">
                            {post.excerpt}
                          </p>
                        </div>
                      </div>

                      <div className="mt-5 p-5 pt-4">
                        <div className="mb-3 flex flex-wrap gap-1.5">
                          {post.tags.slice(0, 3).map((tag) => (
                            <span
                              key={tag}
                              className="rounded border border-white/10 bg-brand-bg px-2 py-0.5 font-mono text-[10px] text-brand-text-secondary"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>

                        <div className="flex items-center justify-between gap-2 border-t border-white/10 pt-3.5">
                          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-brand-muted">
                            <Calendar
                              className="h-3 w-3 text-brand-accent"
                              aria-hidden="true"
                            />
                            <span>{formatPostDate(post.publishedAt)}</span>
                          </span>
                          <Link
                            href={`/blog/${post.slug}`}
                            aria-label={`Read article: ${post.title}`}
                            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-brand-border-accent bg-brand-accent/10 px-3.5 py-2 text-xs font-bold text-brand-accent transition-colors hover:bg-brand-accent-btn hover:text-white active:scale-[0.98]"
                          >
                            <span>
                              Read Article
                              <span className="sr-only"> — {post.title}</span>
                            </span>
                            <ArrowRight
                              className="h-3.5 w-3.5"
                              aria-hidden="true"
                            />
                          </Link>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </>
          )}
        </div>

        {/* Right 4 Columns: Trending Blogs, Categories, Services & Hire Me Form */}
        <div className="lg:col-span-4">
          <BlogSidebar
            activeCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
          />
        </div>
      </div>
    </div>
  );
}
