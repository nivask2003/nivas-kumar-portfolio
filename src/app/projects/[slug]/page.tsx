import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudyPageView } from "@/components/CaseStudyPageView";
import { PageShell } from "@/components/PageShell";
import { getProjectBySlug, PROJECTS } from "@/data/projects";
import { createPageMetadata } from "@/lib/seo";

interface ProjectCaseStudyPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectCaseStudyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return {};
  }

  return createPageMetadata({
    title: project.seoTitle,
    description: project.seoDescription,
    path: `/projects/${project.slug}`,
    type: "article",
  });
}

export default async function ProjectCaseStudyPage({
  params,
}: ProjectCaseStudyPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <PageShell>
      <CaseStudyPageView project={project} />
    </PageShell>
  );
}
