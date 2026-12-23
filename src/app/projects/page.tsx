import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ExternalLink, Globe } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { PageShell } from "@/components/PageShell";
import { ProjectsMobileExplorer } from "@/components/ProjectsMobileExplorer";
import { PROJECTS_HEADER } from "@/data/projects";
import { getEffectiveProjects } from "@/lib/cmsStore";
import { buildBreadcrumbNode, createPageMetadata, getAbsoluteUrl } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Website Development Projects | Nivas Kumar",
  description:
    "Browse WordPress and responsive website case studies built by Nivas Kumar S for travel, EdTech, coaching, and school websites.",
  path: "/projects",
});

export default async function ProjectsOverviewPage() {
  const projects = await getEffectiveProjects();
  const pageUrl = getAbsoluteUrl("/projects");
  const rootUrl = getAbsoluteUrl("/");

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      buildBreadcrumbNode(
        [
          { name: "Home", path: "/" },
          { name: "Projects", path: "/projects" },
        ],
        "/projects"
      ),
      {
        "@type": "CollectionPage",
        "@id": `${pageUrl}#collection`,
        url: pageUrl,
        name: "Website Development Projects | Nivas Kumar",
        inLanguage: "en-IN",
        isPartOf: { "@id": `${rootUrl}#website` },
        mainEntity: {
          "@type": "ItemList",
          itemListElement: projects.map((project, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: project.title,
            url: getAbsoluteUrl(`/projects/${project.slug}`),
          })),
        },
      },
    ],
  };

  return (
    <PageShell>
      <JsonLd data={schema} />

      <section className="hero-grid-pattern border-b border-white/10 bg-brand-bg py-10 md:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: "Projects", path: "/projects" },
            ]}
          />
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-brand-accent">
            {PROJECTS_HEADER.eyebrow}
          </p>
          <h1 className="mt-3 max-w-4xl font-display text-2xl font-extrabold leading-[1.12] tracking-tight text-white md:text-5xl">
            {PROJECTS_HEADER.heading}
          </h1>
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-brand-muted md:mt-5 md:text-lg">
            Production WordPress and front-end websites delivered across travel, EdTech training, competitive coaching, and educational institutions with responsive design and on-page SEO foundations.
          </p>
        </div>
      </section>

      <section className="bg-brand-section py-10 md:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <ProjectsMobileExplorer projects={projects} />

          <div className="hidden gap-6 md:grid md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <article
                key={project.slug}
                className="flex flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-brand-surface p-5 transition-colors hover:border-brand-border-accent"
              >
                <div>
                  <div className="mockup-dark relative aspect-[16/10] w-full overflow-hidden rounded-lg border border-white/10 bg-gradient-to-br from-[#12131A] via-[#0B0C10] to-[#171210] p-3">
                    {project.previewImage ? (
                      <Image
                        src={project.previewImage}
                        alt={`${project.title} website preview`}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="object-cover object-top"
                      />
                    ) : (
                      <>
                        <div className="flex items-center gap-1.5 rounded-t-md border-b border-white/10 bg-black/50 px-2.5 py-1.5">
                          <Globe
                            className="h-3 w-3 shrink-0 text-brand-accent"
                            aria-hidden="true"
                          />
                          <span className="truncate font-mono text-[10px] text-brand-text-secondary">
                            {project.domain}
                          </span>
                        </div>
                        <div className="flex h-[calc(100%-30px)] flex-col justify-between p-3">
                          <span
                            className="inline-block w-fit rounded px-2 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-wider text-black"
                            style={{ backgroundColor: project.mockupAccent }}
                          >
                            {project.category}
                          </span>
                          <div>
                            <p className="font-display text-sm font-extrabold text-white">
                              {project.title}
                            </p>
                            <p className="font-mono text-[10px] text-brand-muted">
                              {project.mockupLabel}
                            </p>
                          </div>
                        </div>
                      </>
                    )}
                  </div>

                  <h2 className="mt-4 font-display text-xl font-bold text-white">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="transition-colors hover:text-brand-accent"
                    >
                      {project.title}
                    </Link>
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-brand-muted">
                    {project.description}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-4">
                  <Link
                    href={`/projects/${project.slug}`}
                    aria-label={`Read ${project.title} case study`}
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-md border border-white/15 bg-brand-bg px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:border-brand-accent hover:text-brand-accent"
                  >
                    <span>
                      Read Case Study
                      <span className="sr-only"> for {project.title}</span>
                    </span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit live ${project.title} site (${project.domain})`}
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-md border border-brand-border-accent bg-brand-accent/10 px-3 py-1.5 text-xs font-semibold text-brand-accent transition-colors hover:bg-brand-accent-btn hover:text-white"
                  >
                    <span>Live Site</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
