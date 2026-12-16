import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { ServicePageView } from "@/components/ServicePageView";
import {
  createServicePageMetadata,
  getServiceBySlug,
} from "@/data/servicePages";

const SLUG = "responsive-web-design" as const;

export const metadata: Metadata = createServicePageMetadata(SLUG);

export default function ResponsiveWebDesignPage() {
  const service = getServiceBySlug(SLUG)!;
  return (
    <PageShell>
      <ServicePageView service={service} />
    </PageShell>
  );
}
