"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ExternalLink,
  Eye,
  Loader2,
  Plus,
  RotateCcw,
  Save,
  Trash2,
} from "lucide-react";
import {
  BLOG_CATEGORIES,
  type BlogCategory,
  type BlogPost,
  type BlogSection,
} from "@/data/blog";
import type { ServiceSlug } from "@/data/servicePages";
import type { CmsSectionKey } from "@/lib/cmsStore";

interface AdminBlogEditorProps {
  posts: BlogPost[];
  viewCounts: Record<string, number>;
  viewCountsConfigured: boolean;
  saving: boolean;
  onSaveSection: (
    section: CmsSectionKey,
    items: BlogPost[]
  ) => Promise<void>;
  onResetSection: (section: CmsSectionKey) => Promise<void>;
}

const SERVICE_SLUGS: ServiceSlug[] = [
  "wordpress-development",
  "woocommerce-development",
  "responsive-web-design",
  "speed-optimization",
  "seo",
];

function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function linesToArray(text: string): string[] {
  return text
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
}

export function AdminBlogEditor({
  posts,
  viewCounts,
  viewCountsConfigured,
  saving,
  onSaveSection,
  onResetSection,
}: AdminBlogEditorProps) {
  const [selectedSlug, setSelectedSlug] = useState<string>(
    posts[0]?.slug ?? ""
  );
  const [draft, setDraft] = useState<BlogPost | null>(
    posts[0] ? structuredClone(posts[0]) : null
  );
  const [isCreating, setIsCreating] = useState(false);

  const selectPost = (slug: string) => {
    setSelectedSlug(slug);
    setIsCreating(false);
    const found = posts.find((p) => p.slug === slug);
    if (found) setDraft(structuredClone(found));
  };

  const startNewPost = () => {
    const today = new Date().toISOString().slice(0, 10);
    setIsCreating(true);
    setSelectedSlug("");
    setDraft({
      slug: `new-wordpress-guide-${Date.now().toString().slice(-4)}`,
      title: "New WordPress & SEO Guide",
      seoTitle: "New WordPress & SEO Guide | Nivas Kumar",
      seoDescription:
        "Practical guide on WordPress development, Core Web Vitals speed, and on-page SEO by Nivas Kumar S.",
      excerpt:
        "A step-by-step guide covering practical setup and optimization tips for modern websites.",
      category: "WordPress",
      publishedAt: today,
      updatedAt: today,
      readTime: "5 min read",
      featured: false,
      featuredImage: "/blog/wordpress-core-web-vitals-checklist-elementor.webp",
      featuredImageAlt: "WordPress and SEO technical guide cover illustration",
      accentColor: "#FF6B1A",
      tags: ["WordPress", "SEO"],
      keyTakeaways: [
        "Focus on clean structure and mobile performance from day one.",
        "Validate schema markup, canonicals, and sitemaps before launch.",
      ],
      sections: [
        {
          id: "section-1",
          heading: "1. Core Implementation Checklist",
          paragraphs: [
            "Write clear, helpful practical advice here tailored to your audience.",
          ],
          bullets: ["Keep layout responsive from 320px upwards."],
        },
      ],
      relatedServiceSlug: "wordpress-development",
    });
  };

  const updateSection = (
    idx: number,
    updater: (prev: BlogSection) => BlogSection
  ) => {
    if (!draft) return;
    const nextSections = draft.sections.map((sec, i) =>
      i === idx ? updater(sec) : sec
    );
    setDraft({ ...draft, sections: nextSections });
  };

  const addSection = () => {
    if (!draft) return;
    const nextIndex = draft.sections.length + 1;
    setDraft({
      ...draft,
      sections: [
        ...draft.sections,
        {
          id: `section-${nextIndex}`,
          heading: `${nextIndex}. New Section Heading`,
          paragraphs: ["Add detailed explanation paragraph here."],
          bullets: [],
        },
      ],
    });
  };

  const removeSection = (idx: number) => {
    if (!draft || draft.sections.length <= 1) return;
    setDraft({
      ...draft,
      sections: draft.sections.filter((_, i) => i !== idx),
    });
  };

  const handleSave = async () => {
    if (!draft) return;
    const cleanSlug = slugify(draft.slug || draft.title);
    if (!cleanSlug) return;

    const normalized: BlogPost = {
      ...draft,
      slug: cleanSlug,
      updatedAt: new Date().toISOString().slice(0, 10),
    };

    const exists = posts.some((p) => p.slug === selectedSlug);
    const nextPosts =
      !isCreating && exists
        ? posts.map((p) => (p.slug === selectedSlug ? normalized : p))
        : [normalized, ...posts.filter((p) => p.slug !== cleanSlug)];

    await onSaveSection("blogPosts", nextPosts);
    setSelectedSlug(cleanSlug);
    setIsCreating(false);
    setDraft(normalized);
  };

  const handleDelete = async (slug: string) => {
    if (posts.length <= 1) return;
    const nextPosts = posts.filter((p) => p.slug !== slug);
    await onSaveSection("blogPosts", nextPosts);
    if (nextPosts[0]) {
      selectPost(nextPosts[0].slug);
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={startNewPost}
          className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-xl bg-brand-accent-btn px-4 py-2 text-xs font-bold uppercase tracking-wider text-white shadow-orange-glow hover:bg-brand-accent-hover"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          <span>New Blog Post</span>
        </button>

        <button
          type="button"
          disabled={saving}
          onClick={() => void onResetSection("blogPosts")}
          className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-lg border border-white/15 bg-brand-surface px-3.5 py-2 text-xs font-semibold text-brand-text-secondary hover:border-brand-accent hover:text-white disabled:opacity-50"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Reset Blog Posts to Defaults</span>
        </button>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="space-y-2 lg:col-span-4">
          {posts.map((post) => {
            const views = viewCounts?.[post.slug];
            return (
              <button
                key={post.slug}
                type="button"
                onClick={() => selectPost(post.slug)}
                className={`flex w-full cursor-pointer flex-col rounded-xl border p-3.5 text-left transition-colors ${
                  !isCreating && selectedSlug === post.slug
                    ? "border-brand-accent bg-brand-accent/10"
                    : "border-white/10 bg-brand-surface hover:border-white/25"
                }`}
              >
                <div className="flex items-center justify-between gap-2 font-mono text-[10px]">
                  <span className="uppercase tracking-wider text-brand-accent">
                    {post.category}
                  </span>
                  {viewCountsConfigured && typeof views === "number" && (
                    <span className="inline-flex items-center gap-1 text-brand-muted">
                      <Eye className="h-3 w-3" aria-hidden="true" />
                      <span>{views}</span>
                    </span>
                  )}
                </div>
                <span className="mt-1 line-clamp-2 font-display text-sm font-bold text-white">
                  {post.title}
                </span>
              </button>
            );
          })}
        </div>

        {draft && (
          <div className="space-y-4 rounded-2xl border border-white/10 bg-brand-surface p-5 lg:col-span-8">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
              <div>
                <h3 className="font-display text-lg font-bold text-white">
                  {isCreating ? "Create New Blog Post" : `Edit: ${draft.title}`}
                </h3>
                <p className="font-mono text-xs text-brand-muted">
                  /blog/{slugify(draft.slug || draft.title)}
                </p>
              </div>
              <div className="flex items-center gap-2">
                {!isCreating && (
                  <Link
                    href={`/blog/${draft.slug}`}
                    target="_blank"
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-white/15 bg-brand-bg px-3 py-1.5 text-xs font-semibold text-brand-accent hover:border-brand-accent"
                  >
                    <span>View Live</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                )}
                {!isCreating && posts.length > 1 && (
                  <button
                    type="button"
                    disabled={saving}
                    onClick={() => void handleDelete(draft.slug)}
                    className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-lg border border-red-500/40 bg-red-500/10 px-3 py-1.5 text-xs font-semibold text-red-300 hover:bg-red-500/20"
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Delete</span>
                  </button>
                )}
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-semibold text-brand-text-secondary">
                  Post Title
                </label>
                <input
                  type="text"
                  value={draft.title}
                  onChange={(e) => setDraft({ ...draft, title: e.target.value })}
                  className="min-h-[44px] w-full rounded-lg border border-white/15 bg-brand-input px-3 py-2 text-base text-white md:text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-brand-text-secondary">
                  Slug
                </label>
                <input
                  type="text"
                  value={draft.slug}
                  onChange={(e) => setDraft({ ...draft, slug: e.target.value })}
                  className="min-h-[44px] w-full rounded-lg border border-white/15 bg-brand-input px-3 py-2 text-base text-white md:text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-brand-text-secondary">
                  Category
                </label>
                <select
                  value={draft.category}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      category: e.target.value as BlogCategory,
                    })
                  }
                  className="min-h-[44px] w-full rounded-lg border border-white/15 bg-brand-input px-3 py-2 text-base text-white md:text-sm"
                >
                  {BLOG_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-brand-text-secondary">
                  Read Time &amp; Featured Toggle
                </label>
                <div className="flex items-center gap-3">
                  <input
                    type="text"
                    value={draft.readTime}
                    onChange={(e) =>
                      setDraft({ ...draft, readTime: e.target.value })
                    }
                    className="min-h-[44px] flex-1 rounded-lg border border-white/15 bg-brand-input px-3 py-2 text-base text-white md:text-sm"
                  />
                  <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-white/15 bg-brand-bg px-3 py-2.5 text-xs font-semibold text-white">
                    <input
                      type="checkbox"
                      checked={Boolean(draft.featured)}
                      onChange={(e) =>
                        setDraft({ ...draft, featured: e.target.checked })
                      }
                      className="accent-brand-accent"
                    />
                    <span>Featured</span>
                  </label>
                </div>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-semibold text-brand-text-secondary">
                  Featured Image URL (e.g. /blog/...)
                </label>
                <input
                  type="text"
                  value={draft.featuredImage}
                  onChange={(e) =>
                    setDraft({ ...draft, featuredImage: e.target.value })
                  }
                  className="min-h-[44px] w-full rounded-lg border border-white/15 bg-brand-input px-3 py-2 text-base text-white md:text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-brand-text-secondary">
                  Related Service
                </label>
                <select
                  value={draft.relatedServiceSlug}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      relatedServiceSlug: e.target.value as ServiceSlug,
                    })
                  }
                  className="min-h-[44px] w-full rounded-lg border border-white/15 bg-brand-input px-3 py-2 text-base text-white md:text-sm"
                >
                  {SERVICE_SLUGS.map((slug) => (
                    <option key={slug} value={slug}>
                      {slug}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-brand-text-secondary">
                Excerpt
              </label>
              <textarea
                rows={2}
                value={draft.excerpt}
                onChange={(e) =>
                  setDraft({ ...draft, excerpt: e.target.value })
                }
                className="w-full rounded-lg border border-white/15 bg-brand-input px-3 py-2 text-base text-white md:text-sm"
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-semibold text-brand-text-secondary">
                  Key Takeaways (1 per line)
                </label>
                <textarea
                  rows={4}
                  value={draft.keyTakeaways.join("\n")}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      keyTakeaways: linesToArray(e.target.value),
                    })
                  }
                  className="w-full rounded-lg border border-white/15 bg-brand-input px-3 py-2 text-base text-white md:text-xs"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-brand-text-secondary">
                  Tags (comma-separated) &amp; SEO
                </label>
                <input
                  type="text"
                  value={draft.tags.join(", ")}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      tags: e.target.value
                        .split(",")
                        .map((t) => t.trim())
                        .filter(Boolean),
                    })
                  }
                  className="mb-2 min-h-[40px] w-full rounded-lg border border-white/15 bg-brand-input px-3 py-1.5 text-base text-white md:text-xs"
                />
                <input
                  type="text"
                  value={draft.seoTitle}
                  onChange={(e) =>
                    setDraft({ ...draft, seoTitle: e.target.value })
                  }
                  placeholder="SEO Title"
                  className="min-h-[40px] w-full rounded-lg border border-white/15 bg-brand-input px-3 py-1.5 text-base text-white md:text-xs"
                />
              </div>
            </div>

            {/* Article Sections Editor */}
            <div className="space-y-3 border-t border-white/10 pt-4">
              <div className="flex items-center justify-between">
                <p className="font-mono text-xs font-bold uppercase tracking-wider text-brand-accent">
                  Article Sections ({draft.sections.length})
                </p>
                <button
                  type="button"
                  onClick={addSection}
                  className="inline-flex min-h-[36px] cursor-pointer items-center gap-1 rounded-lg border border-brand-border-accent bg-brand-accent/10 px-3 py-1.5 text-xs font-bold text-brand-accent hover:bg-brand-accent-btn hover:text-white"
                >
                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Add Section</span>
                </button>
              </div>

              {draft.sections.map((section, idx) => (
                <div
                  key={`${section.id}-${idx}`}
                  className="space-y-2.5 rounded-xl border border-white/10 bg-brand-bg p-4"
                >
                  <div className="flex items-center justify-between gap-2">
                    <input
                      type="text"
                      value={section.heading}
                      onChange={(e) =>
                        updateSection(idx, (prev) => ({
                          ...prev,
                          heading: e.target.value,
                        }))
                      }
                      className="min-h-[40px] flex-1 rounded-lg border border-white/15 bg-brand-input px-3 py-1.5 text-sm font-bold text-white"
                    />
                    {draft.sections.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeSection(idx)}
                        aria-label="Remove section"
                        className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-red-500/35 bg-red-500/10 text-red-300 hover:bg-red-500/20"
                      >
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                  <textarea
                    rows={3}
                    value={section.paragraphs.join("\n\n")}
                    onChange={(e) =>
                      updateSection(idx, (prev) => ({
                        ...prev,
                        paragraphs: e.target.value
                          .split(/\n{2,}/)
                          .map((p) => p.trim())
                          .filter(Boolean),
                      }))
                    }
                    placeholder="Paragraphs (separate paragraphs with a blank line)"
                    className="w-full rounded-lg border border-white/15 bg-brand-input px-3 py-2 text-base text-white md:text-xs"
                  />
                  <textarea
                    rows={2}
                    value={(section.bullets ?? []).join("\n")}
                    onChange={(e) =>
                      updateSection(idx, (prev) => ({
                        ...prev,
                        bullets: linesToArray(e.target.value),
                      }))
                    }
                    placeholder="Optional bullets (1 per line)"
                    className="w-full rounded-lg border border-white/15 bg-brand-input px-3 py-2 text-base text-white md:text-xs"
                  />
                </div>
              ))}
            </div>

            <div className="flex justify-end border-t border-white/10 pt-4">
              <button
                type="button"
                disabled={saving}
                onClick={() => void handleSave()}
                className="inline-flex min-h-[46px] cursor-pointer items-center gap-2 rounded-lg bg-brand-accent-btn px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-white shadow-orange-glow hover:bg-brand-accent-hover disabled:opacity-60"
              >
                {saving ? (
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                ) : (
                  <Save className="h-4 w-4" aria-hidden="true" />
                )}
                <span>{isCreating ? "Publish Post" : "Save Post"}</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
