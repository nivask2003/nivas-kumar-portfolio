"use client";

import Link from "next/link";
import { SERVICE_PAGES } from "@/data/servicePages";
import { NAV_LINKS, SITE_CONFIG } from "@/data/site";
import { SocialIcons } from "./SocialIcons";

export function Footer() {
  const pageLinks = NAV_LINKS.filter((link) => !link.href.startsWith("/#"));

  return (
    <footer className="border-t border-white/10 bg-brand-bg pb-[calc(5.5rem+env(safe-area-inset-bottom))] pt-12 md:bg-[#08090D] md:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Logo + Tagline */}
          <div className="md:col-span-3">
            <Link
              href="/"
              className="inline-flex items-center gap-2 font-display text-lg font-extrabold tracking-wide text-white"
            >
              <span aria-hidden="true" className="font-mono text-base text-brand-accent">
                &lt;/&gt;
              </span>
              <span>{SITE_CONFIG.logoText}</span>
            </Link>
            <p className="mt-3 max-w-xs text-xs leading-relaxed text-brand-muted">
              {SITE_CONFIG.footerTagline}
            </p>
          </div>

          {/* Primary Routes */}
          <div className="md:col-span-3">
            <h2 className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-white">
              Pages
            </h2>
            <ul className="mt-4 space-y-2 text-xs">
              {pageLinks.map((link) => (
                <li key={link.id}>
                  <Link
                    href={link.href}
                    className="text-brand-muted transition-colors hover:text-brand-accent"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Dedicated Service Routes */}
          <div className="md:col-span-3">
            <h2 className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-white">
              Services
            </h2>
            <ul className="mt-4 space-y-2 text-xs">
              {SERVICE_PAGES.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={service.path}
                    className="text-brand-muted transition-colors hover:text-brand-accent"
                  >
                    {service.navLabel}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Follow Me */}
          <div className="flex flex-col justify-start gap-6 md:col-span-3 md:items-end">
            <div className="w-full md:w-auto">
              <h2 className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-white">
                Follow Me
              </h2>
              <div className="mt-4">
                <SocialIcons size="sm" />
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-brand-muted">
          <p>
            &copy; {new Date().getFullYear()} {SITE_CONFIG.name}. All rights
            reserved.
          </p>
          <p>{SITE_CONFIG.location}</p>
        </div>
      </div>
    </footer>
  );
}
