"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  ArrowRight,
  Briefcase,
  CheckCircle2,
  ChevronUp,
  GraduationCap,
} from "lucide-react";
import { ABOUT_CONTENT, SITE_CONFIG } from "@/data/site";
import {
  CARD_SPRING_TRANSITION,
  ScrollTrigger,
  gsap,
  slideInRight,
} from "@/lib/animations";
import { MagneticButton } from "./MagneticButton";
import { SectionHeader } from "./SectionHeader";

export function About() {
  const [showTimeline, setShowTimeline] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const checklistRef = useRef<HTMLUListElement>(null);
  const timelineLineRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  // Parallax image & angled backdrop depth + scroll-driven card zoom-in
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"],
  });

  const portraitYRaw = useTransform(scrollYProgress, [0, 1], [10, -10]);
  const portraitY = useSpring(portraitYRaw, { stiffness: 100, damping: 24 });
  const backdropYRaw = useTransform(scrollYProgress, [0, 1], [-10, 10]);
  const cardScaleRaw = useTransform(scrollYProgress, [0, 0.45], [0.96, 1]);
  const cardScale = useSpring(cardScaleRaw, { stiffness: 120, damping: 24 });

  // GSAP ScrollTrigger staggered reveal on the 8-item checklist
  useEffect(() => {
    if (!checklistRef.current) return;
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const items = checklistRef.current?.querySelectorAll("li");
      if (!items || items.length === 0) return;

      gsap.fromTo(
        items,
        { opacity: 0, x: -18 },
        {
          opacity: 1,
          x: 0,
          duration: 0.55,
          stagger: 0.06,
          ease: "power3.out",
          scrollTrigger: {
            trigger: checklistRef.current,
            start: "top 86%",
            once: true,
          },
        }
      );
    });

    return () => mm.revert();
  }, []);

  // GSAP scrubbed timeline draw line + refresh downstream ScrollTriggers when toggled
  useEffect(() => {
    const refreshId = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 480);

    if (!showTimeline || !timelineLineRef.current) {
      return () => window.clearTimeout(refreshId);
    }

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      if (!timelineLineRef.current) return;
      gsap.fromTo(
        timelineLineRef.current,
        { scaleY: 0, transformOrigin: "top center" },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: timelineLineRef.current,
            start: "top 85%",
            end: "bottom 35%",
            scrub: 0.8,
          },
        }
      );
    });

    return () => {
      window.clearTimeout(refreshId);
      mm.revert();
    };
  }, [showTimeline]);

  return (
    <section
      ref={sectionRef}
      id="about"
      aria-labelledby="about-heading"
      className="border-t border-white/5 bg-brand-section py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left: Parallax Photo + Angled Orange Backdrop + Experience Badge + Signature */}
          <motion.div
            ref={cardRef}
            style={shouldReduceMotion ? undefined : { scale: cardScale }}
            className="relative mx-auto w-full min-w-0 max-w-[540px] lg:col-span-6"
          >
            <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-brand-surface px-4 pb-0 pt-4 sm:px-6 sm:pt-5">
              {/* Parallax Angled Orange Geometric Backdrop */}
              <motion.div
                aria-hidden="true"
                style={shouldReduceMotion ? undefined : { y: backdropYRaw }}
                className="pointer-events-none absolute -left-8 top-6 h-[84%] w-[66%]"
              >
                <div className="h-full w-full -rotate-12 rounded-2xl bg-gradient-to-br from-brand-accent via-brand-accent-btn to-orange-900/40 opacity-90" />
              </motion.div>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute right-4 top-4 h-16 w-16 rounded-full bg-brand-accent/15 blur-xl"
              />

              <div className="relative z-10 grid grid-cols-12 items-end gap-2 sm:gap-3">
                {/* Parallax Portrait Frame */}
                <div className="col-span-8">
                  <motion.div
                    style={shouldReduceMotion ? undefined : { y: portraitY }}
                    className="relative aspect-square w-full overflow-hidden"
                  >
                    <div
                      className="relative h-full w-full"
                      style={{
                        WebkitMaskImage:
                          "linear-gradient(to bottom, #000 84%, transparent 100%)",
                        maskImage:
                          "linear-gradient(to bottom, #000 84%, transparent 100%)",
                      }}
                    >
                      <Image
                        src={SITE_CONFIG.photoPath}
                        alt={SITE_CONFIG.aboutPhotoAlt}
                        fill
                        sizes="(max-width: 768px) 280px, 380px"
                        className="origin-bottom scale-[1.06] object-contain object-bottom drop-shadow-[0_12px_28px_rgba(0,0,0,0.65)]"
                      />
                    </div>
                  </motion.div>
                </div>

                {/* Years Experience Badge & Signature */}
                <div className="col-span-4 flex flex-col justify-between pb-5 sm:pb-6">
                  <div>
                    <p className="font-display text-4xl font-black leading-none text-brand-accent sm:text-5xl">
                      {ABOUT_CONTENT.badgeNumber}
                    </p>
                    <p className="mt-2 font-mono text-[11px] font-bold uppercase leading-snug tracking-wider text-white">
                      {ABOUT_CONTENT.badgeLabel}
                    </p>
                  </div>

                  {/* Signature Image */}
                  <div className="mt-6">
                    <Image
                      src={SITE_CONFIG.signaturePath}
                      alt={SITE_CONFIG.signatureAlt}
                      width={1024}
                      height={341}
                      sizes="(max-width: 768px) 120px, 165px"
                      className="h-auto w-full max-w-[165px] object-contain"
                    />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Heading, Summary, 2-column Checklist, Magnetic More About Me Button */}
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            variants={slideInRight}
            className="min-w-0 lg:col-span-6"
          >
            <SectionHeader
              eyebrow={ABOUT_CONTENT.eyebrow}
              heading={ABOUT_CONTENT.heading}
              headingId="about-heading"
            />

            <p className="mt-5 text-base leading-relaxed text-brand-muted">
              {ABOUT_CONTENT.summary}
            </p>

            {/* 2-column 8-item Checklist */}
            <ul
              ref={checklistRef}
              className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2"
            >
              {ABOUT_CONTENT.checklist.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2.5 text-sm font-medium text-brand-text-secondary"
                >
                  <CheckCircle2
                    className="h-4 w-4 shrink-0 text-brand-accent"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            {/* More About Me Magnetic Toggle Button + Dedicated Page Link */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <MagneticButton>
                <button
                  type="button"
                  onClick={() => setShowTimeline((prev) => !prev)}
                  aria-expanded={showTimeline}
                  aria-controls="experience-education-panel"
                  className="inline-flex min-h-[46px] cursor-pointer items-center gap-2.5 rounded-md border border-brand-border-accent bg-brand-surface px-6 py-3 text-xs font-bold uppercase tracking-wider text-white transition-colors duration-200 hover:border-brand-accent hover:bg-brand-accent-btn"
                >
                  <span>
                    {showTimeline
                      ? "Hide Experience & Education"
                      : "More About Me"}
                  </span>
                  {showTimeline ? (
                    <ChevronUp className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  )}
                </button>
              </MagneticButton>

              <Link
                href="/about"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-md border border-white/15 px-5 py-3 text-xs font-bold uppercase tracking-wider text-brand-text-secondary transition-colors hover:border-brand-accent hover:text-white"
              >
                <span>Full Developer Profile</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Expandable Experience & Education Timeline */}
        <AnimatePresence initial={false}>
          {showTimeline && (
            <motion.div
              id="experience-education-panel"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="overflow-hidden"
            >
              <div className="mt-12 grid gap-6 border-t border-white/10 pt-10 lg:grid-cols-12">
                {/* Agency Experience (with GSAP scrubbed vertical draw line) */}
                <div className="lg:col-span-8">
                  <div className="mb-5 flex items-center gap-2.5">
                    <Briefcase
                      className="h-4 w-4 text-brand-accent"
                      aria-hidden="true"
                    />
                    <h3 className="font-display text-lg font-bold uppercase tracking-wide text-white">
                      Work Experience
                    </h3>
                  </div>

                  <div className="relative pl-5">
                    <div
                      ref={timelineLineRef}
                      aria-hidden="true"
                      className="absolute bottom-2 left-1.5 top-2 w-[2px] rounded-full bg-gradient-to-b from-brand-accent via-brand-accent/60 to-transparent"
                    />
                    <div className="grid gap-4">
                      {ABOUT_CONTENT.experiences.map((exp) => (
                        <motion.article
                          key={`${exp.company}-${exp.period}`}
                          whileHover={
                            shouldReduceMotion
                              ? undefined
                              : {
                                  y: -4,
                                  borderColor: "rgba(255, 107, 26, 0.45)",
                                }
                          }
                          transition={CARD_SPRING_TRANSITION}
                          className="corner-cut-card relative rounded-xl border border-white/10 bg-brand-surface p-5"
                        >
                          <span
                            aria-hidden="true"
                            className="absolute -left-[22px] top-6 h-2.5 w-2.5 rounded-full border-2 border-brand-accent bg-brand-bg"
                          />
                          <div className="flex flex-wrap items-baseline justify-between gap-2 pr-5">
                            <h4 className="font-display text-base font-bold text-white">
                              {exp.role}{" "}
                              <span className="text-brand-accent">
                                | {exp.company}
                              </span>
                            </h4>
                            <span className="font-mono text-xs text-brand-muted">
                              {exp.period}
                            </span>
                          </div>
                          <ul className="mt-3 space-y-1.5 text-sm text-brand-muted">
                            {exp.highlights.map((bullet) => (
                              <li key={bullet} className="flex gap-2">
                                <span
                                  aria-hidden="true"
                                  className="mt-2 h-1 w-1 shrink-0 rounded-full bg-brand-accent"
                                />
                                <span>{bullet}</span>
                              </li>
                            ))}
                          </ul>
                        </motion.article>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Education */}
                <div className="lg:col-span-4">
                  <div className="mb-5 flex items-center gap-2.5">
                    <GraduationCap
                      className="h-4 w-4 text-brand-accent"
                      aria-hidden="true"
                    />
                    <h3 className="font-display text-lg font-bold uppercase tracking-wide text-white">
                      Education
                    </h3>
                  </div>

                  <motion.article
                    whileHover={
                      shouldReduceMotion
                        ? undefined
                        : { y: -4, borderColor: "rgba(255, 107, 26, 0.45)" }
                    }
                    transition={CARD_SPRING_TRANSITION}
                    className="corner-cut-card rounded-xl border border-white/10 bg-brand-surface p-5"
                  >
                    <span className="font-mono text-xs font-semibold text-brand-accent">
                      {ABOUT_CONTENT.education.period}
                    </span>
                    <h4 className="mt-2 font-display text-base font-bold text-white">
                      {ABOUT_CONTENT.education.degree}
                    </h4>
                    <p className="mt-1.5 text-sm text-brand-muted">
                      {ABOUT_CONTENT.education.institution}
                    </p>
                  </motion.article>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
