"use client";

import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { HelpCircle } from "lucide-react";
import { FAQ_HEADER, FAQ_ITEMS } from "@/data/faq";
import { CARD_SPRING_TRANSITION, gsap } from "@/lib/animations";
import { SectionHeader } from "./SectionHeader";

export function FAQ() {
  const gridRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!gridRef.current) return;
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const cards = gridRef.current?.querySelectorAll(".faq-card");
      if (!cards || cards.length === 0) return;

      gsap.fromTo(
        cards,
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.08,
          ease: "expo.out",
          scrollTrigger: {
            trigger: gridRef.current,
            start: "top 86%",
            once: true,
          },
        }
      );
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="border-t border-white/5 bg-brand-section py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={FAQ_HEADER.eyebrow}
          heading={FAQ_HEADER.heading}
          headingId="faq-heading"
        />

        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-brand-text-secondary">
          {FAQ_HEADER.subtitle}
        </p>

        <div
          ref={gridRef}
          className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2"
        >
          {FAQ_ITEMS.map((item, index) => (
            <motion.article
              key={item.id}
              whileHover={
                shouldReduceMotion
                  ? undefined
                  : {
                      y: -4,
                      borderColor: "rgba(255, 107, 26, 0.45)",
                    }
              }
              transition={CARD_SPRING_TRANSITION}
              className="faq-card corner-cut-card rounded-xl border border-white/10 bg-brand-surface p-6 transition-colors duration-200 hover:bg-brand-surface-elevated"
            >
              <div className="flex items-start gap-3.5">
                <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-brand-border-accent bg-brand-accent/10 font-mono text-xs font-bold text-brand-accent">
                  <HelpCircle className="h-4 w-4" aria-hidden="true" />
                  <span className="sr-only">{index + 1}.</span>
                </span>
                <div className="min-w-0">
                  <h3 className="font-display text-base font-bold text-white sm:text-lg">
                    {item.question}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-brand-muted">
                    {item.answer}
                  </p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
