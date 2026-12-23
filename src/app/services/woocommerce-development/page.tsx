import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { ServicePageView } from "@/components/ServicePageView";
import {
  createServicePageMetadata,
  getServiceBySlug,
} from "@/data/servicePages";
import {
  getEffectiveProjects,
  getEffectiveServicePageBySlug,
} from "@/lib/cmsStore";
import { createPageMetadata } from "@/lib/seo";

const SLUG = "woocommerce-development" as const;

export async function generateMetadata(): Promise<Metadata> {
  const service = await getEffectiveServicePageBySlug(SLUG);
  if (!service) return createServicePageMetadata(SLUG);
  return createPageMetadata({
    title: service.seoTitle,
    description: service.metaDescription,
    path: service.path,
  });
}

export default async function WooCommerceDevelopmentPage() {
  const [cmsService, allProjects] = await Promise.all([
    getEffectiveServicePageBySlug(SLUG),
    getEffectiveProjects(),
  ]);
  const service = cmsService ?? getServiceBySlug(SLUG)!;
  return (
    <PageShell>
      <ServicePageView service={service} allProjects={allProjects} />
    </PageShell>
  );
}
