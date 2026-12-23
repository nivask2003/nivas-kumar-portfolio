import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { ServicePageView } from "@/components/ServicePageView";
import {
  createServicePageMetadata,
  getServiceBySlug,
} from "@/data/servicePages";

const SLUG = "speed-optimization" as const;

export const metadata: Metadata = createServicePageMetadata(SLUG);

export default function SpeedOptimizationPage() {
  const service = getServiceBySlug(SLUG)!;
  return (
    <PageShell>
      <ServicePageView service={service} />
    </PageShell>
  );
}
