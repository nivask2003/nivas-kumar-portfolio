import { NextResponse } from "next/server";
import { getEffectiveBlogPostBySlug } from "@/lib/cmsStore";
import {
  getAllBlogViewCounts,
  incrementBlogViewCount,
} from "@/lib/blogViews";
import { checkRateLimit, getClientIp, sanitizeText } from "@/lib/chatSecurity";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const slug = sanitizeText(searchParams.get("slug"), 120);

  const result = await getAllBlogViewCounts();
  if (slug) {
    return NextResponse.json(
      {
        configured: result.configured,
        slug,
        views:
          typeof result.counts[slug] === "number" ? result.counts[slug] : 0,
      },
      { status: 200 }
    );
  }

  return NextResponse.json(
    {
      configured: result.configured,
      counts: result.counts,
    },
    { status: 200 }
  );
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request JSON." }, { status: 400 });
  }

  const slug = sanitizeText((body as { slug?: unknown })?.slug, 120);
  if (!slug || !(await getEffectiveBlogPostBySlug(slug))) {
    return NextResponse.json({ error: "Unknown article slug." }, { status: 400 });
  }

  const ip = getClientIp(request);
  const rate = await checkRateLimit(`blog_view:${ip}:${slug}`, 600_000, 10);
  if (!rate.allowed) {
    const existing = await getAllBlogViewCounts();
    return NextResponse.json(
      {
        ok: true,
        configured: existing.configured,
        slug,
        views:
          typeof existing.counts[slug] === "number"
            ? existing.counts[slug]
            : null,
        deduped: true,
      },
      { status: 200 }
    );
  }

  const result = await incrementBlogViewCount(slug);
  return NextResponse.json(
    {
      ok: result.ok,
      configured: result.configured,
      slug,
      views: result.views,
    },
    { status: 200 }
  );
}
