import { getEffectiveBlogPostBySlug } from "./cmsStore";

export interface BlogViewsResult {
  configured: boolean;
  counts: Record<string, number>;
  error?: string;
}

export interface SingleBlogViewResult {
  ok: boolean;
  configured: boolean;
  views: number | null;
  error?: string;
}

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

/** Reads persisted per-article view counts from Supabase `blog_views` table. */
export async function getAllBlogViewCounts(): Promise<BlogViewsResult> {
  const cfg = getSupabaseConfig();
  if (!cfg) {
    return {
      configured: false,
      counts: {},
      error: "Supabase blog views environment variables are not configured.",
    };
  }

  try {
    const response = await fetch(
      `${cfg.url}/rest/v1/blog_views?select=slug,views`,
      {
        headers: {
          apikey: cfg.key,
          Authorization: `Bearer ${cfg.key}`,
        },
        cache: "no-store",
      }
    );

    if (!response.ok) {
      return {
        configured: false,
        counts: {},
        error: `Supabase blog_views read failed (${response.status}).`,
      };
    }

    const rows = (await response.json()) as Array<{
      slug?: string;
      views?: number | string;
    }>;
    const counts: Record<string, number> = {};
    for (const row of rows) {
      if (typeof row.slug === "string") {
        const parsed = Number(row.views ?? 0);
        if (Number.isFinite(parsed) && parsed >= 0) {
          counts[row.slug] = parsed;
        }
      }
    }

    return { configured: true, counts };
  } catch (err) {
    return {
      configured: false,
      counts: {},
      error: err instanceof Error ? err.message : "Failed to fetch blog views.",
    };
  }
}

/** Increments real article view count in Supabase `blog_views` (via RPC when available, or upsert fallback). */
export async function incrementBlogViewCount(
  slug: string
): Promise<SingleBlogViewResult> {
  if (!(await getEffectiveBlogPostBySlug(slug))) {
    return {
      ok: false,
      configured: false,
      views: null,
      error: "Unknown blog post slug.",
    };
  }

  const cfg = getSupabaseConfig();
  if (!cfg) {
    return {
      ok: false,
      configured: false,
      views: null,
      error: "Supabase blog views environment variables are not configured.",
    };
  }

  // Attempt atomic RPC increment first if configured in Supabase.
  try {
    const rpcRes = await fetch(`${cfg.url}/rest/v1/rpc/increment_blog_view`, {
      method: "POST",
      headers: {
        apikey: cfg.key,
        Authorization: `Bearer ${cfg.key}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ post_slug: slug }),
      cache: "no-store",
    });

    if (rpcRes.ok) {
      const val = await rpcRes.json().catch(() => null);
      const count = typeof val === "number" ? val : Number(val);
      if (Number.isFinite(count) && count >= 0) {
        return { ok: true, configured: true, views: count };
      }
    }
  } catch {
    // Fall through cleanly to direct REST read + merge upsert below.
  }

  try {
    const currentRes = await fetch(
      `${cfg.url}/rest/v1/blog_views?slug=eq.${encodeURIComponent(slug)}&select=views`,
      {
        headers: {
          apikey: cfg.key,
          Authorization: `Bearer ${cfg.key}`,
        },
        cache: "no-store",
      }
    );

    if (!currentRes.ok) {
      return {
        ok: false,
        configured: false,
        views: null,
        error: `Supabase blog_views table unavailable (${currentRes.status}).`,
      };
    }

    const currentRows = (await currentRes.json()) as Array<{
      views?: number | string;
    }>;
    const currentCount = Number(currentRows[0]?.views ?? 0);
    const nextCount =
      (Number.isFinite(currentCount) && currentCount >= 0 ? currentCount : 0) +
      1;

    const upsertRes = await fetch(`${cfg.url}/rest/v1/blog_views`, {
      method: "POST",
      headers: {
        apikey: cfg.key,
        Authorization: `Bearer ${cfg.key}`,
        "Content-Type": "application/json",
        Prefer: "resolution=merge-duplicates,return=representation",
      },
      body: JSON.stringify({
        slug,
        views: nextCount,
        updated_at: new Date().toISOString(),
      }),
      cache: "no-store",
    });

    if (!upsertRes.ok) {
      return {
        ok: false,
        configured: false,
        views: null,
        error: `Supabase blog_views upsert failed (${upsertRes.status}).`,
      };
    }

    const updatedRows = (await upsertRes.json()) as Array<{
      views?: number | string;
    }>;
    const savedViews = Number(updatedRows[0]?.views ?? nextCount);
    return {
      ok: true,
      configured: true,
      views: Number.isFinite(savedViews) ? savedViews : nextCount,
    };
  } catch (err) {
    return {
      ok: false,
      configured: false,
      views: null,
      error:
        err instanceof Error ? err.message : "Failed to increment blog view.",
    };
  }
}
