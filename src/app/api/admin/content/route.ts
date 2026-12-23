import { revalidatePath, revalidateTag } from "next/cache";
import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/adminAuth";
import { getAllBlogViewCounts } from "@/lib/blogViews";
import {
  getCmsStateUncached,
  resetCmsSection,
  saveCmsSection,
  type CmsPayload,
  type CmsSectionKey,
} from "@/lib/cmsStore";

export const dynamic = "force-dynamic";

const VALID_SECTIONS = new Set<CmsSectionKey>([
  "serviceCards",
  "servicePages",
  "projects",
  "blogPosts",
]);

function revalidateAllPublicRoutes() {
  revalidateTag("cms-content");
  revalidatePath("/", "layout");
  revalidatePath("/services");
  revalidatePath("/projects");
  revalidatePath("/blog");
}

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const [{ data, storageMode }, viewsResult] = await Promise.all([
    getCmsStateUncached(),
    getAllBlogViewCounts(),
  ]);

  return NextResponse.json(
    {
      ...data,
      storageMode,
      viewCounts: viewsResult.counts,
      viewCountsConfigured: viewsResult.configured,
    },
    { status: 200 }
  );
}

export async function PUT(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  if (!body || typeof body !== "object") {
    return NextResponse.json({ error: "Invalid payload." }, { status: 400 });
  }

  const { section, items } = body as {
    section?: unknown;
    items?: unknown;
  };

  if (
    typeof section !== "string" ||
    !VALID_SECTIONS.has(section as CmsSectionKey) ||
    !Array.isArray(items)
  ) {
    return NextResponse.json(
      { error: "Valid section and items array are required." },
      { status: 400 }
    );
  }

  const result = await saveCmsSection(
    section as CmsSectionKey,
    items as CmsPayload[CmsSectionKey]
  );

  if (!result.ok) {
    return NextResponse.json(
      { ok: false, storage: result.storage, error: result.error },
      { status: 500 }
    );
  }

  revalidateAllPublicRoutes();

  return NextResponse.json(
    { ok: true, storage: result.storage, section, items },
    { status: 200 }
  );
}

export async function DELETE(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const section = searchParams.get("section");

  if (!section || !VALID_SECTIONS.has(section as CmsSectionKey)) {
    return NextResponse.json(
      { error: "Valid section query parameter is required." },
      { status: 400 }
    );
  }

  const result = await resetCmsSection(section as CmsSectionKey);
  if (!result.ok) {
    return NextResponse.json(
      { ok: false, error: result.error },
      { status: 500 }
    );
  }

  revalidateAllPublicRoutes();
  const [{ data, storageMode }, viewsResult] = await Promise.all([
    getCmsStateUncached(),
    getAllBlogViewCounts(),
  ]);

  return NextResponse.json(
    {
      ok: true,
      storageMode,
      ...data,
      viewCounts: viewsResult.counts,
      viewCountsConfigured: viewsResult.configured,
    },
    { status: 200 }
  );
}
