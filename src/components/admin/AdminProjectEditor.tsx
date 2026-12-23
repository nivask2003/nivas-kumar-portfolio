"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ExternalLink,
  Loader2,
  Plus,
  RotateCcw,
  Save,
  Trash2,
} from "lucide-react";
import type { ProjectItem } from "@/data/projects";
import type { ServiceSlug } from "@/data/servicePages";
import type { CmsSectionKey } from "@/lib/cmsStore";

interface AdminProjectEditorProps {
  projects: ProjectItem[];
  saving: boolean;
  onSaveSection: (
    section: CmsSectionKey,
    items: ProjectItem[]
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

export function AdminProjectEditor({
  projects,
  saving,
  onSaveSection,
  onResetSection,
}: AdminProjectEditorProps) {
  const [selectedSlug, setSelectedSlug] = useState<string>(
    projects[0]?.slug ?? ""
  );
  const [draft, setDraft] = useState<ProjectItem | null>(
    projects[0] ? structuredClone(projects[0]) : null
  );
  const [isCreating, setIsCreating] = useState(false);

  const selectProject = (slug: string) => {
    setSelectedSlug(slug);
    setIsCreating(false);
    const found = projects.find((p) => p.slug === slug);
    if (found) setDraft(structuredClone(found));
  };

  const startNewProject = () => {
    setIsCreating(true);
    setSelectedSlug("");
    setDraft({
      slug: "new-client-project",
      domain: "example.com",
      title: "New Client Website",
      category: "Business Website",
      seoTitle: "New Client Case Study | Nivas Kumar",
      seoDescription:
        "Responsive website built with WordPress and clean technical SEO by Nivas Kumar S.",
      description:
        "Responsive business website crafted with clean UI, mobile optimization, and clear enquiry workflows.",
      tags: ["WordPress", "Elementor", "Responsive"],
      url: "https://example.com",
      previewImage: "",
      mockupAccent: "#FF6B1A",
      mockupLabel: "Responsive Business Portal",
      clientType: "Business Client",
      goal: "Build a fast, mobile-first website that turns visitors into enquiries.",
      role: "WordPress & Front-End Developer",
      whatIBuilt: [
        "Responsive page templates across desktop and mobile",
        "Structured enquiry form and contact flow",
      ],
      tools: ["WordPress", "Elementor Pro", "CSS3"],
      results: ["Launched live responsive website with HTTPS and mobile QA."],
      resultsTodo: "",
      screenshotTodo: "",
      relatedServiceSlug: "wordpress-development",
    });
  };

  const handleSave = async () => {
    if (!draft) return;
    const cleanSlug = slugify(draft.slug || draft.title);
    if (!cleanSlug) return;
    const normalized: ProjectItem = {
      ...draft,
      slug: cleanSlug,
      previewImage: draft.previewImage?.trim() || undefined,
    };

    const exists = projects.some((p) => p.slug === selectedSlug);
    const nextProjects =
      !isCreating && exists
        ? projects.map((p) => (p.slug === selectedSlug ? normalized : p))
        : [normalized, ...projects.filter((p) => p.slug !== cleanSlug)];

    await onSaveSection("projects", nextProjects);
    setSelectedSlug(cleanSlug);
    setIsCreating(false);
    setDraft(normalized);
  };

  const handleDelete = async (slug: string) => {
    if (projects.length <= 1) return;
    const nextProjects = projects.filter((p) => p.slug !== slug);
    await onSaveSection("projects", nextProjects);
    if (nextProjects[0]) {
      selectProject(nextProjects[0].slug);
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={startNewProject}
          className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-xl bg-brand-accent-btn px-4 py-2 text-xs font-bold uppercase tracking-wider text-white shadow-orange-glow hover:bg-brand-accent-hover"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          <span>New Project</span>
        </button>

        <button
          type="button"
          disabled={saving}
          onClick={() => void onResetSection("projects")}
          className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-lg border border-white/15 bg-brand-surface px-3.5 py-2 text-xs font-semibold text-brand-text-secondary hover:border-brand-accent hover:text-white disabled:opacity-50"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Reset Projects to Defaults</span>
        </button>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="space-y-2 lg:col-span-4">
          {projects.map((proj) => (
            <button
              key={proj.slug}
              type="button"
              onClick={() => selectProject(proj.slug)}
              className={`flex w-full cursor-pointer flex-col rounded-xl border p-3.5 text-left transition-colors ${
                !isCreating && selectedSlug === proj.slug
                  ? "border-brand-accent bg-brand-accent/10"
                  : "border-white/10 bg-brand-surface hover:border-white/25"
              }`}
            >
              <span className="font-mono text-[10px] uppercase tracking-wider text-brand-accent">
                {proj.category} · {proj.domain}
              </span>
              <span className="mt-1 font-display text-sm font-bold text-white">
                {proj.title}
              </span>
            </button>
          ))}
        </div>

        {draft && (
          <div className="space-y-4 rounded-2xl border border-white/10 bg-brand-surface p-5 lg:col-span-8">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
              <div>
                <h3 className="font-display text-lg font-bold text-white">
                  {isCreating ? "Create New Project" : `Edit: ${draft.title}`}
                </h3>
                <p className="font-mono text-xs text-brand-muted">
                  /projects/{slugify(draft.slug || draft.title)}
                </p>
              </div>
              <div className="flex items-center gap-2">
                {!isCreating && (
                  <Link
                    href={`/projects/${draft.slug}`}
                    target="_blank"
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-white/15 bg-brand-bg px-3 py-1.5 text-xs font-semibold text-brand-accent hover:border-brand-accent"
                  >
                    <span>View Live</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                )}
                {!isCreating && projects.length > 1 && (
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
                  Project Title
                </label>
                <input
                  type="text"
                  value={draft.title}
                  onChange={(e) =>
                    setDraft({ ...draft, title: e.target.value })
                  }
                  className="min-h-[44px] w-full rounded-lg border border-white/15 bg-brand-input px-3 py-2 text-base text-white md:text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-brand-text-secondary">
                  URL Slug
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
                  Domain
                </label>
                <input
                  type="text"
                  value={draft.domain}
                  onChange={(e) =>
                    setDraft({ ...draft, domain: e.target.value })
                  }
                  className="min-h-[44px] w-full rounded-lg border border-white/15 bg-brand-input px-3 py-2 text-base text-white md:text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-brand-text-secondary">
                  Live URL
                </label>
                <input
                  type="url"
                  value={draft.url}
                  onChange={(e) => setDraft({ ...draft, url: e.target.value })}
                  className="min-h-[44px] w-full rounded-lg border border-white/15 bg-brand-input px-3 py-2 text-base text-white md:text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-brand-text-secondary">
                  Category
                </label>
                <input
                  type="text"
                  value={draft.category}
                  onChange={(e) =>
                    setDraft({ ...draft, category: e.target.value })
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

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-semibold text-brand-text-secondary">
                  Screenshot Image Path (e.g. /projects/slug.webp)
                </label>
                <input
                  type="text"
                  value={draft.previewImage ?? ""}
                  onChange={(e) =>
                    setDraft({ ...draft, previewImage: e.target.value })
                  }
                  placeholder="/projects/example.webp"
                  className="min-h-[44px] w-full rounded-lg border border-white/15 bg-brand-input px-3 py-2 text-base text-white md:text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-brand-text-secondary">
                  Tags (comma-separated)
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
                  className="min-h-[44px] w-full rounded-lg border border-white/15 bg-brand-input px-3 py-2 text-base text-white md:text-sm"
                />
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-brand-text-secondary">
                Short Summary Description
              </label>
              <textarea
                rows={2}
                value={draft.description}
                onChange={(e) =>
                  setDraft({ ...draft, description: e.target.value })
                }
                className="w-full rounded-lg border border-white/15 bg-brand-input px-3 py-2 text-base text-white md:text-sm"
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-semibold text-brand-text-secondary">
                  What I Built (1 bullet per line)
                </label>
                <textarea
                  rows={4}
                  value={draft.whatIBuilt.join("\n")}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      whatIBuilt: linesToArray(e.target.value),
                    })
                  }
                  className="w-full rounded-lg border border-white/15 bg-brand-input px-3 py-2 text-base text-white md:text-xs"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-brand-text-secondary">
                  Launch Highlights (1 item per line)
                </label>
                <textarea
                  rows={4}
                  value={draft.results.join("\n")}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      results: linesToArray(e.target.value),
                    })
                  }
                  className="w-full rounded-lg border border-white/15 bg-brand-input px-3 py-2 text-base text-white md:text-xs"
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-semibold text-brand-text-secondary">
                  SEO Title
                </label>
                <input
                  type="text"
                  value={draft.seoTitle}
                  onChange={(e) =>
                    setDraft({ ...draft, seoTitle: e.target.value })
                  }
                  className="min-h-[44px] w-full rounded-lg border border-white/15 bg-brand-input px-3 py-2 text-base text-white md:text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-brand-text-secondary">
                  SEO Description
                </label>
                <input
                  type="text"
                  value={draft.seoDescription}
                  onChange={(e) =>
                    setDraft({ ...draft, seoDescription: e.target.value })
                  }
                  className="min-h-[44px] w-full rounded-lg border border-white/15 bg-brand-input px-3 py-2 text-base text-white md:text-sm"
                />
              </div>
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
                <span>{isCreating ? "Create Project" : "Save Project"}</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
