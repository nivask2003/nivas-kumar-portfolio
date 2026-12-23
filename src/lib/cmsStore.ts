import fs from "node:fs/promises";
import path from "node:path";
import { unstable_cache } from "next/cache";
import { BLOG_POSTS, type BlogPost } from "@/data/blog";
import { PROJECTS, type ProjectItem } from "@/data/projects";
import { SERVICE_PAGES, type ServicePageData } from "@/data/servicePages";
import { SERVICES, type ServiceItem } from "@/data/services";

export type CmsSectionKey =
  | "serviceCards"
  | "servicePages"
  | "projects"
  | "blogPosts";

export interface CmsPayload {
  serviceCards: ServiceItem[];
  servicePages: ServicePageData[];
  projects: ProjectItem[];
  blogPosts: BlogPost[];
}

export type CmsStorageMode = "supabase" | "local" | "defaults";

const LOCAL_FILE_PATH = path.join(
  process.cwd(),
  ".data",
  "portfolio-cms.json"
);

function getSupabaseConfig(): { url: string; key: string } | null {
  const url = (
    process.env.SUPABASE_URL?.trim() ||
    process.env.NEXT_PUBLIC_SUPABASE_URL?.trim() ||
    ""
  ).replace(/\/+$/, "");
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim() || "";
  if (!url || !key) return null;
  return { url, key };
}

function defaultPayload(): CmsPayload {
  return {
    serviceCards: SERVICES,
    servicePages: SERVICE_PAGES,
    projects: PROJECTS,
    blogPosts: BLOG_POSTS,
  };
}

async function readFromSupabase(): Promise<Partial<CmsPayload> | null> {
  const cfg = getSupabaseConfig();
  if (!cfg) return null;

  try {
    const res = await fetch(
      `${cfg.url}/rest/v1/portfolio_cms?select=section,items`,
      {
        headers: {
          apikey: cfg.key,
          Authorization: `Bearer ${cfg.key}`,
        },
        cache: "no-store",
      }
    );

    if (!res.ok) return null;

    const rows = (await res.json()) as Array<{
      section?: string;
      items?: unknown;
    }>;

    const partial: Partial<CmsPayload> = {};
    for (const row of rows) {
      if (row.section === "serviceCards" && Array.isArray(row.items)) {
        partial.serviceCards = row.items as ServiceItem[];
      } else if (row.section === "servicePages" && Array.isArray(row.items)) {
        partial.servicePages = row.items as ServicePageData[];
      } else if (row.section === "projects" && Array.isArray(row.items)) {
        partial.projects = row.items as ProjectItem[];
      } else if (row.section === "blogPosts" && Array.isArray(row.items)) {
        partial.blogPosts = row.items as BlogPost[];
      }
    }

    return partial;
  } catch {
    return null;
  }
}

async function readFromLocalFile(): Promise<Partial<CmsPayload> | null> {
  if (process.env.VERCEL) return null;
  try {
    const raw = await fs.readFile(LOCAL_FILE_PATH, "utf-8");
    const parsed = JSON.parse(raw) as Partial<CmsPayload>;
    return parsed;
  } catch {
    return null;
  }
}

async function loadRawCmsState(): Promise<{
  data: CmsPayload;
  storageMode: CmsStorageMode;
}> {
  const defaults = defaultPayload();
  const supa = await readFromSupabase();
  if (supa !== null) {
    return {
      storageMode: "supabase",
      data: {
        serviceCards: supa.serviceCards ?? defaults.serviceCards,
        servicePages: supa.servicePages ?? defaults.servicePages,
        projects: supa.projects ?? defaults.projects,
        blogPosts: supa.blogPosts ?? defaults.blogPosts,
      },
    };
  }

  const local = await readFromLocalFile();
  if (local !== null) {
    return {
      storageMode: "local",
      data: {
        serviceCards: local.serviceCards ?? defaults.serviceCards,
        servicePages: local.servicePages ?? defaults.servicePages,
        projects: local.projects ?? defaults.projects,
        blogPosts: local.blogPosts ?? defaults.blogPosts,
      },
    };
  }

  return {
    storageMode: process.env.VERCEL ? "defaults" : "local",
    data: defaults,
  };
}

const getCachedCmsState = unstable_cache(
  async () => loadRawCmsState(),
  ["portfolio-cms-state"],
  {
    tags: ["cms-content"],
    revalidate: 3600,
  }
);

export async function getCmsStateUncached() {
  return loadRawCmsState();
}

export async function getEffectiveServiceCards(): Promise<ServiceItem[]> {
  const { data } = await getCachedCmsState();
  return data.serviceCards;
}

export async function getEffectiveServicePages(): Promise<ServicePageData[]> {
  const { data } = await getCachedCmsState();
  return data.servicePages;
}

export async function getEffectiveServicePageBySlug(
  slug: string
): Promise<ServicePageData | undefined> {
  const pages = await getEffectiveServicePages();
  return pages.find((item) => item.slug === slug);
}

export async function getEffectiveProjects(): Promise<ProjectItem[]> {
  const { data } = await getCachedCmsState();
  return data.projects;
}

export async function getEffectiveProjectBySlug(
  slug: string
): Promise<ProjectItem | undefined> {
  const items = await getEffectiveProjects();
  return items.find((item) => item.slug === slug);
}

export async function getEffectiveBlogPosts(): Promise<BlogPost[]> {
  const { data } = await getCachedCmsState();
  return data.blogPosts;
}

export async function getEffectiveBlogPostBySlug(
  slug: string
): Promise<BlogPost | undefined> {
  const posts = await getEffectiveBlogPosts();
  return posts.find((item) => item.slug === slug);
}

export async function saveCmsSection<K extends CmsSectionKey>(
  section: K,
  items: CmsPayload[K]
): Promise<{
  ok: boolean;
  storage: CmsStorageMode;
  error?: string;
}> {
  const cfg = getSupabaseConfig();

  if (cfg) {
    try {
      const res = await fetch(`${cfg.url}/rest/v1/portfolio_cms`, {
        method: "POST",
        headers: {
          apikey: cfg.key,
          Authorization: `Bearer ${cfg.key}`,
          "Content-Type": "application/json",
          Prefer: "resolution=merge-duplicates,return=minimal",
        },
        body: JSON.stringify({
          section,
          items,
          updated_at: new Date().toISOString(),
        }),
        cache: "no-store",
      });

      if (res.ok) {
        return { ok: true, storage: "supabase" };
      }

      const errText = await res.text().catch(() => "");
      // On Vercel (read-only), return clear SQL setup error; locally fall through cleanly.
      if (process.env.VERCEL) {
        return {
          ok: false,
          storage: "defaults",
          error: `Supabase table portfolio_cms write failed (${res.status}). Create table portfolio_cms in Supabase first. ${errText.slice(0, 120)}`,
        };
      }
    } catch (err) {
      if (process.env.VERCEL) {
        return {
          ok: false,
          storage: "defaults",
          error:
            err instanceof Error
              ? err.message
              : "Failed saving to Supabase portfolio_cms.",
        };
      }
    }
  }

  if (process.env.VERCEL) {
    return {
      ok: false,
      storage: "defaults",
      error:
        "Supabase environment variables or portfolio_cms table are required for saving on Vercel.",
    };
  }

  // Local non-Vercel persistent fallback in .data/portfolio-cms.json
  try {
    const existing = (await readFromLocalFile()) ?? {};
    const nextPayload: Partial<CmsPayload> = {
      ...existing,
      [section]: items,
    };
    await fs.mkdir(path.dirname(LOCAL_FILE_PATH), { recursive: true });
    await fs.writeFile(
      LOCAL_FILE_PATH,
      JSON.stringify(nextPayload, null, 2),
      "utf-8"
    );
    return { ok: true, storage: "local" };
  } catch (err) {
    return {
      ok: false,
      storage: "defaults",
      error:
        err instanceof Error ? err.message : "Failed writing local CMS file.",
    };
  }
}

export async function resetCmsSection(section: CmsSectionKey): Promise<{
  ok: boolean;
  storage: CmsStorageMode;
  error?: string;
}> {
  const defaults = defaultPayload();
  return saveCmsSection(section, defaults[section]);
}
