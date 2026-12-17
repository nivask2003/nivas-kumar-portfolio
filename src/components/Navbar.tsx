"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, Send, X } from "lucide-react";
import { NAV_LINKS, SITE_CONFIG } from "@/data/site";
import { MagneticButton } from "./MagneticButton";

export function Navbar() {
  const pathname = usePathname();
  const [activeId, setActiveId] = useState<string>("home");
  const [scrolled, setScrolled] = useState<boolean>(false);
  const [mobileOpen, setMobileOpen] = useState<boolean>(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (pathname !== "/") return;

    const sectionIds = NAV_LINKS.map((link) => link.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0.15, 0.4, 0.7],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  const isLinkActive = (link: (typeof NAV_LINKS)[number]) => {
    if (pathname === "/") {
      return activeId === link.id;
    }
    if (link.href === "/") {
      return pathname === "/";
    }
    if (link.href.startsWith("/#")) {
      return false;
    }
    return pathname === link.href || pathname.startsWith(`${link.href}/`);
  };

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  return (
    <motion.header
      initial={shouldReduceMotion ? false : { y: -76, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
      className={`hidden md:block sticky top-0 z-50 transition-all duration-200 ${
        scrolled
          ? "border-b border-white/10 bg-brand-bg/85 shadow-lg shadow-black/30 backdrop-blur-md"
          : "border-b border-transparent bg-brand-bg/70 backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <Link
          href="/"
          className="group inline-flex items-center gap-2 font-display text-lg font-extrabold tracking-wide text-white"
        >
          <span
            aria-hidden="true"
            className="font-mono text-base font-bold text-brand-accent transition-transform duration-200 group-hover:scale-105"
          >
            &lt;/&gt;
          </span>
          <span>{SITE_CONFIG.logoText}</span>
        </Link>

        {/* Desktop Nav Links */}
        <nav aria-label="Primary Navigation" className="hidden lg:block">
          <ul className="flex items-center gap-4 xl:gap-5">
            {NAV_LINKS.map((link, index) => {
              const isActive = isLinkActive(link);
              return (
                <motion.li
                  key={link.id}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: shouldReduceMotion ? 0 : 0.08 + index * 0.04,
                    duration: 0.45,
                  }}
                >
                  <Link
                    href={link.href}
                    aria-current={isActive ? "page" : undefined}
                    className={`relative inline-block py-2 text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors duration-200 ${
                      isActive
                        ? "text-white"
                        : "text-brand-muted hover:text-white"
                    }`}
                  >
                    {link.label}
                    {isActive && (
                      <motion.span
                        layoutId="activeNavUnderline"
                        aria-hidden="true"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 30,
                        }}
                        className="absolute bottom-0 left-0 h-[2px] w-full rounded-full bg-brand-accent"
                      />
                    )}
                  </Link>
                </motion.li>
              );
            })}
          </ul>
        </nav>

        {/* Right CTA + Mobile Menu Toggle */}
        <div className="flex items-center gap-3">
          <MagneticButton className="hidden sm:inline-block">
            <Link
              href="/contact"
              className="inline-flex cursor-pointer items-center gap-2 rounded-md bg-brand-accent-btn px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-white shadow-orange-glow transition-colors duration-200 hover:bg-brand-accent-hover"
            >
              <span>Let&apos;s Talk</span>
              <Send className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </MagneticButton>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-menu"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-md border border-white/15 bg-brand-surface text-white transition-colors hover:border-brand-accent hover:text-brand-accent lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence initial={false}>
        {mobileOpen && (
          <motion.nav
            id="mobile-nav-menu"
            aria-label="Mobile Navigation"
            initial={shouldReduceMotion ? false : { height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={shouldReduceMotion ? undefined : { height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden border-t border-white/10 bg-brand-bg/95 px-4 backdrop-blur-lg lg:hidden"
          >
            <div className="pb-6 pt-4">
              <ul className="flex flex-col gap-1">
                {NAV_LINKS.map((link) => {
                  const isActive = isLinkActive(link);
                  return (
                    <li key={link.id}>
                      <Link
                        href={link.href}
                        onClick={() => setMobileOpen(false)}
                        aria-current={isActive ? "page" : undefined}
                        className={`flex min-h-[44px] items-center justify-between rounded-md px-3 text-xs font-semibold uppercase tracking-widest transition-colors ${
                          isActive
                            ? "bg-brand-accent/15 text-brand-accent"
                            : "text-brand-text-secondary hover:bg-white/5 hover:text-white"
                        }`}
                      >
                        <span>{link.label}</span>
                        {isActive && (
                          <span
                            aria-hidden="true"
                            className="h-1.5 w-1.5 rounded-full bg-brand-accent"
                          />
                        )}
                      </Link>
                    </li>
                  );
                })}
              </ul>
              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="mt-4 flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-md bg-brand-accent-btn px-4 py-3 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-brand-accent-hover"
              >
                <span>Let&apos;s Talk</span>
                <Send className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
