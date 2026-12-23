"use client";

import { useEffect, useMemo, useState, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import emailjs from "@emailjs/browser";
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Eye,
  Flame,
  FolderKanban,
  Loader2,
  Send,
  Wrench,
} from "lucide-react";
import {
  BLOG_CATEGORIES,
  BLOG_POSTS,
  type BlogCategory,
  type BlogSection,
} from "@/data/blog";
import { SERVICE_PAGES, type ServiceSlug } from "@/data/servicePages";
import { SITE_CONFIG } from "@/data/site";

interface BlogSidebarProps {
  currentSlug?: string;
  activeCategory?: "All" | BlogCategory;
  onSelectCategory?: (category: "All" | BlogCategory) => void;
  defaultServiceSlug?: ServiceSlug;
  sections?: BlogSection[];
}

export function BlogSidebar({
  currentSlug,
  activeCategory,
  onSelectCategory,
  defaultServiceSlug = "wordpress-development",
  sections,
}: BlogSidebarProps) {
  const [viewCounts, setViewCounts] = useState<Record<string, number>>({});
  const [viewsConfigured, setViewsConfigured] = useState(false);

  // Hire Me mini-form state
  const defaultServiceLabel =
    SERVICE_PAGES.find((s) => s.slug === defaultServiceSlug)?.navLabel ??
    SERVICE_PAGES[0].navLabel;
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [service, setService] = useState(defaultServiceLabel);
  const [message, setMessage] = useState("");
  const [botcheck, setBotcheck] = useState("");
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [feedback, setFeedback] = useState("");

  useEffect(() => {
    let cancelled = false;
    void fetch("/api/blog/views", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then(
        (data: {
          configured?: boolean;
          counts?: Record<string, number>;
        } | null) => {
          if (cancelled || !data) return;
          if (data.configured && data.counts) {
            setViewsConfigured(true);
            setViewCounts(data.counts);
          }
        }
      )
      .catch(() => {
        // Silently keep default ordering if views API is unreachable.
      });

    return () => {
      cancelled = true;
    };
  }, [currentSlug]);

  const categoryCounts = useMemo(() => {
    const map = new Map<BlogCategory, number>();
    for (const cat of BLOG_CATEGORIES) {
      map.set(cat, BLOG_POSTS.filter((p) => p.category === cat).length);
    }
    return map;
  }, []);

  const trendingPosts = useMemo(() => {
    return [...BLOG_POSTS]
      .filter((p) => p.slug !== currentSlug)
      .sort((a, b) => {
        const va = viewCounts[a.slug] ?? 0;
        const vb = viewCounts[b.slug] ?? 0;
        if (vb !== va) return vb - va;
        if (a.featured && !b.featured) return -1;
        if (!a.featured && b.featured) return 1;
        return b.publishedAt.localeCompare(a.publishedAt);
      })
      .slice(0, 4);
  }, [currentSlug, viewCounts]);

  const handleHireSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "submitting") return;
    if (botcheck.trim().length > 0) return;

    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanMsg = message.trim();

    if (cleanName.length < 2) {
      setStatus("error");
      setFeedback("Please enter your name (at least 2 characters).");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setStatus("error");
      setFeedback("Please enter a valid email address.");
      return;
    }
    if (cleanMsg.length < 5) {
      setStatus("error");
      setFeedback("Please add a brief note about your website requirements.");
      return;
    }

    setStatus("submitting");
    setFeedback("");

    try {
      const apiRes = await fetch("/api/hire", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: cleanName,
          email: cleanEmail,
          service,
          message: cleanMsg,
          botcheck,
        }),
      });

      if (apiRes.ok) {
        setStatus("success");
        setFeedback("Enquiry received! Nivas will reply to your email soon.");
        setName("");
        setEmail("");
        setMessage("");
        return;
      }

      // Clean client fallback via EmailJS when server Resend/Supabase is unavailable.
      const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID?.trim();
      const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID?.trim();
      const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY?.trim();

      if (serviceId && templateId && publicKey) {
        const ejsRes = await emailjs.send(
          serviceId,
          templateId,
          {
            from_name: cleanName,
            from_email: cleanEmail,
            reply_to: cleanEmail,
            name: cleanName,
            email: cleanEmail,
            subject: `[Blog Hire Enquiry] ${service}`,
            message: cleanMsg,
            to_name: SITE_CONFIG.name,
          },
          { publicKey }
        );
        if (ejsRes.status === 200) {
          setStatus("success");
          setFeedback("Thanks! Your project request was sent to Nivas.");
          setName("");
          setEmail("");
          setMessage("");
          return;
        }
      }

      const data = (await apiRes.json().catch(() => null)) as {
        error?: string;
      } | null;
      throw new Error(
        data?.error ||
          `Unable to submit right now. Please email ${SITE_CONFIG.email}.`
      );
    } catch (err) {
      setStatus("error");
      setFeedback(
        err instanceof Error
          ? err.message
          : `Something went wrong. Please email ${SITE_CONFIG.email}.`
      );
    }
  };

  return (
    <aside className="space-y-6" aria-label="Blog sidebar">
      {/* Optional Article Table of Contents on single post pages */}
      {sections && sections.length > 0 && (
        <nav
          aria-label="Article table of contents"
          className="rounded-2xl border border-white/10 bg-brand-surface p-5 shadow-card-dark"
        >
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-accent">
            On This Page
          </p>
          <ul className="mt-3 space-y-1.5">
            {sections.map((section) => (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  className="block rounded-lg px-2.5 py-2 text-xs font-medium text-brand-text-secondary transition-colors hover:bg-brand-bg hover:text-brand-accent"
                >
                  {section.heading}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}

      {/* 1. Trending Blogs */}
      <section className="corner-cut-card rounded-2xl border border-white/10 bg-brand-surface p-5 shadow-card-dark">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Flame className="h-4 w-4 text-brand-accent" aria-hidden="true" />
            <h2 className="font-display text-base font-bold text-white">
              Trending Blogs
            </h2>
          </div>
          <span className="font-mono text-[10px] uppercase tracking-wider text-brand-muted">
            {viewsConfigured ? "By Views" : "Popular"}
          </span>
        </div>

        {trendingPosts.length === 0 ? (
          <p className="mt-3 rounded-xl border border-white/10 bg-brand-bg/70 p-3.5 text-xs leading-relaxed text-brand-muted">
            Upcoming articles on WordPress, Core Web Vitals, WooCommerce, and SEO will appear here once published.
          </p>
        ) : (
          <ul className="mt-4 space-y-3.5">
            {trendingPosts.map((post, index) => {
              const count = viewCounts[post.slug];
              return (
                <li key={post.slug}>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="group flex items-start gap-3 rounded-xl border border-white/5 bg-brand-bg/70 p-2.5 transition-colors hover:border-brand-border-accent"
                  >
                    <div className="relative aspect-[16/10] w-20 shrink-0 overflow-hidden rounded-lg border border-white/10 bg-brand-bg">
                      <Image
                        src={post.featuredImage}
                        alt={post.featuredImageAlt}
                        title={post.featuredImageTitle}
                        fill
                        sizes="80px"
                        className="object-cover"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2 font-mono text-[10px]">
                        <span className="font-bold text-brand-accent">
                          0{index + 1} · {post.category}
                        </span>
                      </div>
                      <p className="mt-1 line-clamp-2 text-xs font-bold leading-snug text-white transition-colors group-hover:text-brand-accent">
                        {post.title}
                      </p>
                      <div className="mt-1 flex items-center gap-2 font-mono text-[10px] text-brand-muted">
                        <span>{post.readTime}</span>
                        {viewsConfigured && typeof count === "number" && (
                          <span className="inline-flex items-center gap-1 text-brand-text-secondary">
                            <Eye className="h-3 w-3 text-brand-accent" aria-hidden="true" />
                            <span>{count.toLocaleString("en-IN")}</span>
                          </span>
                        )}
                      </div>
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
        )}
      </section>

      {/* 2. Categories */}
      <section className="rounded-2xl border border-white/10 bg-brand-surface p-5 shadow-card-dark">
        <div className="flex items-center gap-2">
          <FolderKanban
            className="h-4 w-4 text-brand-accent"
            aria-hidden="true"
          />
          <h2 className="font-display text-base font-bold text-white">
            Categories
          </h2>
        </div>

        <ul className="mt-3.5 space-y-2">
          {BLOG_CATEGORIES.map((category) => {
            const count = categoryCounts.get(category) ?? 0;
            const isSelected = activeCategory === category;

            if (onSelectCategory) {
              return (
                <li key={category}>
                  <button
                    type="button"
                    onClick={() =>
                      onSelectCategory(isSelected ? "All" : category)
                    }
                    className={`flex min-h-[42px] w-full cursor-pointer items-center justify-between rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors ${
                      isSelected
                        ? "border-brand-accent bg-brand-accent/15 text-brand-accent"
                        : "border-white/10 bg-brand-bg text-brand-text-secondary hover:border-brand-border-accent hover:text-white"
                    }`}
                  >
                    <span>{category}</span>
                    <span className="rounded-full bg-brand-surface px-2 py-0.5 font-mono text-[10px] text-brand-muted">
                      {count}
                    </span>
                  </button>
                </li>
              );
            }

            return (
              <li key={category}>
                <Link
                  href={`/blog?category=${encodeURIComponent(category)}`}
                  className="flex min-h-[42px] items-center justify-between rounded-xl border border-white/10 bg-brand-bg px-3.5 py-2 text-xs font-semibold text-brand-text-secondary transition-colors hover:border-brand-border-accent hover:text-white"
                >
                  <span>{category}</span>
                  <span className="rounded-full bg-brand-surface px-2 py-0.5 font-mono text-[10px] text-brand-muted">
                    {count}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      {/* 3. Services */}
      <section className="rounded-2xl border border-white/10 bg-brand-surface p-5 shadow-card-dark">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Wrench className="h-4 w-4 text-brand-accent" aria-hidden="true" />
            <h2 className="font-display text-base font-bold text-white">
              Services
            </h2>
          </div>
          <Link
            href="/services"
            className="font-mono text-[10px] font-semibold uppercase tracking-wider text-brand-accent hover:underline"
          >
            All Services
          </Link>
        </div>

        <ul className="mt-3.5 space-y-2">
          {SERVICE_PAGES.map((srv) => (
            <li key={srv.slug}>
              <Link
                href={srv.path}
                className="group flex min-h-[44px] items-center justify-between gap-2 rounded-xl border border-white/10 bg-brand-bg px-3.5 py-2.5 text-xs font-semibold text-brand-text-secondary transition-colors hover:border-brand-border-accent hover:text-white"
              >
                <span className="truncate">{srv.navLabel}</span>
                <ArrowRight
                  className="h-3.5 w-3.5 shrink-0 text-brand-accent transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* 4. Hire Me Form */}
      <section
        id="sidebar-hire-me"
        className="corner-cut-card rounded-2xl border border-brand-border-accent bg-brand-surface p-5 shadow-card-dark"
      >
        <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-brand-accent">
          Quick Project Enquiry
        </p>
        <h2 className="mt-1 font-display text-lg font-extrabold text-white">
          Hire Me for Your Website
        </h2>
        <p className="mt-1.5 text-xs leading-relaxed text-brand-muted">
          Need WordPress, WooCommerce, or speed optimization? Send a quick brief below.
        </p>

        <form onSubmit={handleHireSubmit} noValidate className="mt-4 space-y-3">
          {/* Honeypot */}
          <div className="hidden" aria-hidden="true">
            <label htmlFor="hire-botcheck">Leave blank</label>
            <input
              id="hire-botcheck"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={botcheck}
              onChange={(e) => setBotcheck(e.target.value)}
            />
          </div>

          <div>
            <label
              htmlFor="sidebar-hire-name"
              className="mb-1 block text-[11px] font-medium text-brand-text-secondary"
            >
              Your Name
            </label>
            <input
              id="sidebar-hire-name"
              type="text"
              required
              autoComplete="name"
              placeholder="Your Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="min-h-[44px] w-full rounded-lg border border-white/15 bg-brand-input px-3 py-2 text-base text-white placeholder:text-brand-muted/70 focus:border-brand-accent md:text-xs"
            />
          </div>

          <div>
            <label
              htmlFor="sidebar-hire-email"
              className="mb-1 block text-[11px] font-medium text-brand-text-secondary"
            >
              Email Address
            </label>
            <input
              id="sidebar-hire-email"
              type="email"
              inputMode="email"
              required
              autoComplete="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="min-h-[44px] w-full rounded-lg border border-white/15 bg-brand-input px-3 py-2 text-base text-white placeholder:text-brand-muted/70 focus:border-brand-accent md:text-xs"
            />
          </div>

          <div>
            <label
              htmlFor="sidebar-hire-service"
              className="mb-1 block text-[11px] font-medium text-brand-text-secondary"
            >
              Service Needed
            </label>
            <select
              id="sidebar-hire-service"
              value={service}
              onChange={(e) => setService(e.target.value)}
              className="min-h-[44px] w-full rounded-lg border border-white/15 bg-brand-input px-3 py-2 text-base text-white focus:border-brand-accent md:text-xs"
            >
              {SERVICE_PAGES.map((srv) => (
                <option key={srv.slug} value={srv.navLabel}>
                  {srv.navLabel}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="sidebar-hire-message"
              className="mb-1 block text-[11px] font-medium text-brand-text-secondary"
            >
              Project Brief
            </label>
            <textarea
              id="sidebar-hire-message"
              rows={3}
              required
              placeholder="Website URL or project goals..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full rounded-lg border border-white/15 bg-brand-input px-3 py-2 text-base text-white placeholder:text-brand-muted/70 focus:border-brand-accent md:text-xs"
            />
          </div>

          <button
            type="submit"
            disabled={status === "submitting"}
            className="inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-brand-accent-btn px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-white shadow-orange-glow transition-all hover:bg-brand-accent-hover active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {status === "submitting" ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                <span>Sending...</span>
              </>
            ) : (
              <>
                <span>Send Hire Request</span>
                <Send className="h-3.5 w-3.5" aria-hidden="true" />
              </>
            )}
          </button>

          {status !== "idle" && feedback && (
            <div
              role="status"
              aria-live="polite"
              className={`flex items-start gap-2 rounded-lg border p-2.5 text-xs ${
                status === "error"
                  ? "border-red-500/40 bg-red-500/10 text-red-200"
                  : "border-emerald-500/35 bg-emerald-500/10 text-emerald-200"
              }`}
            >
              {status === "error" ? (
                <AlertCircle
                  className="mt-0.5 h-4 w-4 shrink-0"
                  aria-hidden="true"
                />
              ) : (
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0"
                  aria-hidden="true"
                />
              )}
              <span>{feedback}</span>
            </div>
          )}
        </form>
      </section>
    </aside>
  );
}
