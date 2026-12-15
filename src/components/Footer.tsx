"use client";

import { ArrowUp } from "lucide-react";
import { NAV_LINKS, SITE_CONFIG } from "@/data/site";
import { MagneticButton } from "./MagneticButton";
import { SocialIcons } from "./SocialIcons";

export function Footer() {
  const splitIndex = Math.ceil(NAV_LINKS.length / 2);
  const firstHalfLinks = NAV_LINKS.slice(0, splitIndex);
  const secondHalfLinks = NAV_LINKS.slice(splitIndex);

  return (
    <footer className="border-t border-white/10 bg-[#08090D] py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Logo + Tagline */}
          <div className="md:col-span-4">
            <a
              href="#home"
              className="inline-flex items-center gap-2 font-display text-lg font-extrabold tracking-wide text-white"
            >
              <span aria-hidden="true" className="font-mono text-base text-brand-accent">
                &lt;/&gt;
              </span>
              <span>{SITE_CONFIG.logoText}</span>
            </a>
            <p className="mt-3 max-w-xs text-xs leading-relaxed text-brand-muted">
              {SITE_CONFIG.footerTagline}
            </p>
          </div>

          {/* Quick Links (2 columns matching reference) */}
          <div className="md:col-span-4">
            <h2 className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-white">
              Quick Links
            </h2>
            <div className="mt-4 grid grid-cols-2 gap-x-8 gap-y-2.5 text-xs">
              <ul className="space-y-2">
                {firstHalfLinks.map((link) => (
                  <li key={link.id}>
                    <a
                      href={link.href}
                      className="text-brand-muted transition-colors hover:text-brand-accent"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
              <ul className="space-y-2">
                {secondHalfLinks.map((link) => (
                  <li key={link.id}>
                    <a
                      href={link.href}
                      className="text-brand-muted transition-colors hover:text-brand-accent"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Follow Me + Magnetic Back to Top */}
          <div className="flex flex-col justify-between gap-6 md:col-span-4 md:items-end">
            <div className="w-full md:w-auto">
              <h2 className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-white">
                Follow Me
              </h2>
              <div className="mt-4">
                <SocialIcons size="sm" />
              </div>
            </div>

            <MagneticButton className="self-end" strength={0.35}>
              <a
                href="#home"
                aria-label="Back to top"
                title="Back to top"
                className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-md bg-brand-accent-btn text-white shadow-orange-glow transition-colors duration-200 hover:bg-brand-accent-hover"
              >
                <ArrowUp className="h-4 w-4" aria-hidden="true" />
              </a>
            </MagneticButton>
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
