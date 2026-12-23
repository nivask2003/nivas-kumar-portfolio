"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronLeft, Moon, Sun } from "lucide-react";
import { BLOG_POSTS } from "@/data/blog";
import { PROJECTS } from "@/data/projects";
import { SERVICE_PAGES } from "@/data/servicePages";
import { SITE_CONFIG } from "@/data/site";
import { useTheme } from "./ThemeProvider";

function resolveHeaderMeta(pathname: string): {
  title: string;
  backHref: string | null;
  backLabel: string;
} {
  if (pathname === "/") {
    return { title: SITE_CONFIG.logoText, backHref: null, backLabel: "" };
  }
  if (pathname === "/services") {
    return { title: "Services", backHref: null, backLabel: "" };
  }
  if (pathname.startsWith("/services/")) {
    const slug = pathname.replace("/services/", "").split("/")[0];
    const found = SERVICE_PAGES.find((s) => s.slug === slug);
    return {
      title: found ? found.navLabel : "Service Details",
      backHref: "/services",
      backLabel: "Services",
    };
  }
  if (pathname === "/projects") {
    return { title: "Projects", backHref: null, backLabel: "" };
  }
  if (pathname.startsWith("/projects/")) {
    const slug = pathname.replace("/projects/", "").split("/")[0];
    const found = PROJECTS.find((p) => p.slug === slug);
    return {
      title: found ? found.title : "Case Study",
      backHref: "/projects",
      backLabel: "Projects",
    };
  }
  if (pathname === "/blog") {
    return { title: "Blog", backHref: null, backLabel: "" };
  }
  if (pathname.startsWith("/blog/")) {
    const slug = pathname.replace("/blog/", "").split("/")[0];
    const found = BLOG_POSTS.find((b) => b.slug === slug);
    return {
      title: found ? found.title : "Article",
      backHref: "/blog",
      backLabel: "Blog",
    };
  }
  if (pathname === "/about") {
    return { title: "About Me", backHref: null, backLabel: "" };
  }
  if (pathname === "/contact") {
    return { title: "Contact", backHref: null, backLabel: "" };
  }
  return { title: SITE_CONFIG.logoText, backHref: "/", backLabel: "Home" };
}

export function MobileAppBar() {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();
  const meta = resolveHeaderMeta(pathname);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-brand-bg/95 pt-[env(safe-area-inset-top)] backdrop-blur-lg md:hidden">
      <div className="mx-auto flex h-14 max-w-md items-center justify-between gap-2 px-3">
        {/* Left: Brand or Native Back Navigation */}
        <div className="flex shrink-0 items-center">
          {meta.backHref ? (
            <Link
              href={meta.backHref}
              className="inline-flex min-h-[44px] items-center gap-1 whitespace-nowrap rounded-lg px-2 text-xs font-semibold text-brand-accent transition-transform active:scale-95"
              aria-label={`Back to ${meta.backLabel}`}
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              <span>{meta.backLabel}</span>
            </Link>
          ) : (
            <Link
              href="/"
              aria-label={`${SITE_CONFIG.name} Home`}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg px-1.5 font-display text-sm font-extrabold tracking-wide text-white active:scale-95"
            >
              <span
                aria-hidden="true"
                className="font-mono text-sm font-bold text-brand-accent"
              >
                &lt;/&gt;
              </span>
              <span className="sr-only">{SITE_CONFIG.logoText} Home</span>
            </Link>
          )}
        </div>

        {/* Center: Compact Screen Title */}
        <p className="min-w-0 flex-1 truncate px-1 text-center font-display text-sm font-bold tracking-wide text-white">
          {meta.title}
        </p>

        {/* Right: Mobile Light/Dark Theme Toggle */}
        <button
          type="button"
          onClick={toggleTheme}
          aria-label={
            theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
          }
          title={theme === "dark" ? "Light mode" : "Dark mode"}
          className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-white/10 bg-brand-surface text-brand-text-secondary transition-transform active:scale-95"
        >
          {theme === "dark" ? (
            <Sun className="h-4 w-4 text-brand-accent" aria-hidden="true" />
          ) : (
            <Moon className="h-4 w-4 text-brand-accent" aria-hidden="true" />
          )}
        </button>
      </div>
    </header>
  );
}
