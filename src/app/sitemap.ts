import type { MetadataRoute } from "next";
import { BLOG_POSTS } from "@/data/blog";
import { PROJECTS } from "@/data/projects";
import { SERVICE_PAGES } from "@/data/servicePages";
import { getAbsoluteUrl } from "@/lib/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: getAbsoluteUrl("/"), lastModified: now, changeFrequency: "monthly", priority: 1 },
    { url: getAbsoluteUrl("/about"), lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: getAbsoluteUrl("/services"), lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: getAbsoluteUrl("/projects"), lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: getAbsoluteUrl("/blog"), lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: getAbsoluteUrl("/contact"), lastModified: now, changeFrequency: "monthly", priority: 0.8 },
  ];

  const serviceRoutes: MetadataRoute.Sitemap = SERVICE_PAGES.map((service) => ({
    url: getAbsoluteUrl(service.path),
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.9,
  }));

  const projectRoutes: MetadataRoute.Sitemap = PROJECTS.map((project) => ({
    url: getAbsoluteUrl(`/projects/${project.slug}`),
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const blogRoutes: MetadataRoute.Sitemap = BLOG_POSTS.map((post) => ({
    url: getAbsoluteUrl(`/blog/${post.slug}`),
    lastModified: new Date(post.updatedAt),
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [...staticRoutes, ...serviceRoutes, ...projectRoutes, ...blogRoutes];
}
