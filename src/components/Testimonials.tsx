"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote, Star, UserRound } from "lucide-react";
import {
  SHOW_TESTIMONIALS,
  TESTIMONIALS,
  TESTIMONIALS_HEADER,
} from "@/data/testimonials";
import { CARD_SPRING_TRANSITION, gsap } from "@/lib/animations";
import { MagneticButton } from "./MagneticButton";
import { SectionHeader } from "./SectionHeader";

export function Testimonials() {
  const [startIndex, setStartIndex] = useState(0);
  const carouselRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!SHOW_TESTIMONIALS || !carouselRef.current) return;
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const cards = carouselRef.current?.querySelectorAll(".testimonial-card");
      if (!cards || cards.length === 0) return;

      gsap.fromTo(
        cards,
        { opacity: 0, y: 34 },
        {
          opacity: 1,
          y: 0,
          duration: 0.75,
          stagger: 0.1,
          ease: "expo.out",
          scrollTrigger: {
            trigger: carouselRef.current,
            start: "top 86%",
            once: true,
          },
        }
      );
    });

    return () => mm.revert();
  }, []);

  if (!SHOW_TESTIMONIALS) {
    return null;
  }

  const total = TESTIMONIALS.length;

  const handlePrev = () => {
    setStartIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setStartIndex((prev) => (prev + 1) % total);
  };

  // Rotate array starting at startIndex so all 3 slots stay visible on desktop
  const orderedItems = Array.from({ length: total }, (_, idx) => {
    return TESTIMONIALS[(startIndex + idx) % total];
  });

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="border-t border-white/5 bg-brand-section-alt py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeader
            eyebrow={TESTIMONIALS_HEADER.eyebrow}
            heading={TESTIMONIALS_HEADER.heading}
            headingId="testimonials-heading"
          />

          <p className="font-mono text-[11px] uppercase tracking-wider text-brand-muted">
            Placeholder cards — editable in{" "}
            <code className="text-brand-accent">src/data/testimonials.ts</code>
          </p>
        </div>

        {/* Carousel Region */}
        <div
          ref={carouselRef}
          role="region"
          aria-roledescription="carousel"
          aria-label="Client testimonials"
          className="relative mt-10"
        >
          <div className="flex items-center gap-3 sm:gap-4">
            {/* Previous Slide Magnetic Button */}
            <MagneticButton strength={0.35}>
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous testimonial"
                className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-brand-surface text-brand-accent transition-colors hover:border-brand-accent hover:bg-brand-accent-btn hover:text-white"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
            </MagneticButton>

            {/* 3-Card Grid on Desktop, 2 on Tablet, 1 on Mobile */}
            <div className="grid flex-1 grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {orderedItems.map((item, idx) => (
                <motion.article
                  key={`${item.id}-${startIndex}`}
                  initial={
                    shouldReduceMotion ? false : { opacity: 0.7, scale: 0.98 }
                  }
                  animate={{ opacity: 1, scale: 1 }}
                  whileHover={
                    shouldReduceMotion
                      ? undefined
                      : {
                          y: -6,
                          borderColor: "rgba(255, 107, 26, 0.35)",
                        }
                  }
                  transition={CARD_SPRING_TRANSITION}
                  className={`testimonial-card flex flex-col justify-between rounded-xl border p-6 ${
                    idx === 1 ? "hidden md:flex" : idx === 2 ? "hidden lg:flex" : "flex"
                  } ${
                    item.isPlaceholder
                      ? "border-dashed border-white/20 bg-brand-surface/80"
                      : "border-white/10 bg-brand-surface"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <Quote
                        className="h-5 w-5 text-brand-accent/80"
                        aria-hidden="true"
                      />
                      {item.isPlaceholder && (
                        <span className="rounded-full border border-brand-border-accent bg-brand-accent/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-brand-accent">
                          Placeholder
                        </span>
                      )}
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-brand-text-secondary">
                      &ldquo;{item.quote}&rdquo;
                    </p>
                  </div>

                  <div className="mt-6 border-t border-white/10 pt-4">
                    {/* Star Row with Spring Entrance */}
                    <div
                      className="flex items-center gap-1"
                      aria-label={
                        item.rating
                          ? `Rated ${item.rating} out of 5 stars`
                          : "Rating pending real testimonial"
                      }
                    >
                      {[1, 2, 3, 4, 5].map((star, starIdx) => {
                        const filled =
                          item.rating !== null && star <= item.rating;
                        return (
                          <motion.span
                            key={star}
                            initial={
                              shouldReduceMotion
                                ? false
                                : { opacity: 0, scale: 0 }
                            }
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{
                              delay: shouldReduceMotion
                                ? 0
                                : 0.15 + starIdx * 0.06,
                              type: "spring",
                              stiffness: 400,
                              damping: 20,
                            }}
                          >
                            <Star
                              className={`h-3.5 w-3.5 ${
                                filled
                                  ? "fill-brand-accent text-brand-accent"
                                  : "text-white/25"
                              }`}
                              aria-hidden="true"
                            />
                          </motion.span>
                        );
                      })}
                    </div>

                    <div className="mt-3 flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-brand-bg text-brand-muted">
                        <UserRound className="h-4 w-4" aria-hidden="true" />
                      </div>
                      <div>
                        <p className="font-display text-sm font-bold text-white">
                          {item.authorLabel}
                        </p>
                        <p className="text-xs text-brand-muted">
                          {item.roleLabel}
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>

            {/* Next Slide Magnetic Button */}
            <MagneticButton strength={0.35}>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next testimonial"
                className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-brand-surface text-brand-accent transition-colors hover:border-brand-accent hover:bg-brand-accent-btn hover:text-white"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </MagneticButton>
          </div>

          {/* Pagination Dots */}
          <div className="mt-7 flex items-center justify-center gap-2.5">
            {TESTIMONIALS.map((item, idx) => {
              const isActive = idx === startIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setStartIndex(idx)}
                  aria-label={`Show testimonial slide ${idx + 1}`}
                  aria-current={isActive ? "true" : undefined}
                  className={`h-2.5 cursor-pointer rounded-full transition-all duration-200 ${
                    isActive
                      ? "w-7 bg-brand-accent"
                      : "w-2.5 bg-white/25 hover:bg-white/45"
                  }`}
                />
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
