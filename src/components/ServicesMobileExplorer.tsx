"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, ChevronRight, X } from "lucide-react";
import type { ServicePageData } from "@/data/servicePages";

interface ServicesMobileExplorerProps {
  services: ServicePageData[];
}

export function ServicesMobileExplorer({
  services,
}: ServicesMobileExplorerProps) {
  const [selectedSlug, setSelectedSlug] = useState<string | null>(null);
  const activeService =
    services.find((item) => item.slug === selectedSlug) ?? null;

  useEffect(() => {
    if (!activeService) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedSlug(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeService]);

  return (
    <div className="md:hidden">
      <p className="mb-4 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-brand-muted">
        Tap a service to view details
      </p>

      <div className="space-y-3.5">
        {services.map((service) => (
          <div
            key={service.slug}
            className="rounded-2xl border border-white/10 bg-brand-surface p-4 shadow-card-dark"
          >
            <button
              type="button"
              onClick={() => setSelectedSlug(service.slug)}
              aria-haspopup="dialog"
              className="flex w-full cursor-pointer items-center justify-between gap-3 text-left transition-transform active:scale-[0.99]"
            >
              <div className="min-w-0">
                <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-brand-accent">
                  {service.eyebrow}
                </span>
                <h2 className="mt-1 font-display text-lg font-bold text-white">
                  {service.navLabel}
                </h2>
                <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-brand-muted">
                  {service.heroSummary}
                </p>
              </div>
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-brand-border-accent bg-brand-accent/10 text-brand-accent">
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </span>
            </button>

            <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-2.5">
              <span className="text-[11px] font-medium text-brand-text-secondary">
                {service.whatsIncluded.length} deliverables · {service.faqs.length} FAQs
              </span>
              <Link
                href={service.path}
                className="inline-flex min-h-[36px] items-center gap-1 text-xs font-bold text-brand-accent"
              >
                <span>Full Page</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom Sheet Drawer */}
      {activeService && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="service-sheet-title"
          className="fixed inset-0 z-[70] flex items-end justify-center md:hidden"
        >
          {/* Scrim Backdrop */}
          <button
            type="button"
            aria-label="Close service details"
            onClick={() => setSelectedSlug(null)}
            className="absolute inset-0 bg-black/70 backdrop-blur-xs"
          />

          {/* Sheet Surface */}
          <div className="relative z-10 flex max-h-[85vh] w-full flex-col overflow-hidden rounded-t-3xl border-t border-white/15 bg-brand-surface pb-[calc(1rem+env(safe-area-inset-bottom))] shadow-card-dark">
            {/* Grab Handle */}
            <div className="flex justify-center pt-2.5 pb-1" aria-hidden="true">
              <span className="h-1.5 w-11 rounded-full bg-white/25" />
            </div>

            {/* Header */}
            <div className="flex items-start justify-between gap-3 border-b border-white/10 px-5 pb-3.5 pt-2">
              <div className="min-w-0">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-brand-accent">
                  {activeService.eyebrow}
                </p>
                <h2
                  id="service-sheet-title"
                  className="mt-0.5 font-display text-xl font-extrabold text-white"
                >
                  {activeService.navLabel}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSelectedSlug(null)}
                aria-label="Close service details sheet"
                className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-white/10 bg-brand-bg text-brand-text-secondary transition-colors hover:text-brand-accent"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 space-y-5 overflow-y-auto px-5 py-4">
              <p className="text-sm leading-relaxed text-brand-text-secondary">
                {activeService.heroSummary}
              </p>

              <div>
                <h3 className="font-mono text-[11px] font-bold uppercase tracking-wider text-white">
                  {activeService.whoItIsForTitle}
                </h3>
                <ul className="mt-2.5 space-y-2">
                  {activeService.whoItIsFor.slice(0, 3).map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-xs leading-relaxed text-brand-muted"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-accent"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-mono text-[11px] font-bold uppercase tracking-wider text-white">
                  What Is Included
                </h3>
                <ul className="mt-2.5 space-y-2">
                  {activeService.whatsIncluded.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-xs leading-relaxed text-brand-text-secondary"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-brand-accent"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl border border-white/10 bg-brand-bg p-3.5">
                <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-brand-accent">
                  Timeline &amp; Scope
                </p>
                <p className="mt-1 text-xs leading-relaxed text-brand-text-secondary">
                  {activeService.timelineNote}
                </p>
                <p className="mt-1 text-[11px] text-brand-muted">
                  {activeService.timelineTodo}
                </p>
              </div>

              {activeService.faqs.length > 0 && (
                <div>
                  <h3 className="font-mono text-[11px] font-bold uppercase tracking-wider text-white">
                    Quick FAQs
                  </h3>
                  <div className="mt-2.5 space-y-2.5">
                    {activeService.faqs.slice(0, 2).map((faq) => (
                      <div
                        key={faq.question}
                        className="rounded-xl border border-white/10 bg-brand-bg p-3"
                      >
                        <p className="text-xs font-bold text-white">
                          {faq.question}
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-brand-muted">
                          {faq.answer}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Bottom Actions */}
            <div className="grid grid-cols-2 gap-2.5 border-t border-white/10 px-5 pt-3">
              <Link
                href={activeService.path}
                onClick={() => setSelectedSlug(null)}
                className="inline-flex min-h-[48px] items-center justify-center rounded-xl border border-white/15 bg-brand-bg px-3 text-xs font-bold text-white active:scale-[0.98]"
              >
                Full Details
              </Link>
              <Link
                href="/contact"
                onClick={() => setSelectedSlug(null)}
                className="inline-flex min-h-[48px] items-center justify-center gap-1.5 rounded-xl bg-brand-accent-btn px-3 text-xs font-bold text-white shadow-orange-glow active:scale-[0.98]"
              >
                <span>Enquire Now</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
