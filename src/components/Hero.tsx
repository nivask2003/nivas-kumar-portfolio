"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowDown, ArrowRight, Download } from "lucide-react";
import { HERO_CONTENT, SITE_CONFIG } from "@/data/site";
import { gsap } from "@/lib/animations";
import { MagneticButton } from "./MagneticButton";
import { SocialIcons } from "./SocialIcons";

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const leftColumnRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  // Scroll-driven depth parallax across Hero visual layers
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const portraitYRaw = useTransform(scrollYProgress, [0, 1], [0, -64]);
  const portraitY = useSpring(portraitYRaw, { stiffness: 90, damping: 22 });

  const diamondYRaw = useTransform(scrollYProgress, [0, 1], [0, -32]);
  const diamondScale = useTransform(scrollYProgress, [0, 1], [1, 0.92]);

  const cardFloatYRaw = useTransform(scrollYProgress, [0, 1], [0, -90]);
  const cardFloatY = useSpring(cardFloatYRaw, { stiffness: 80, damping: 20 });

  // GSAP blur-fade stagger on Hero text blocks on initial load
  useEffect(() => {
    if (!leftColumnRef.current) return;
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const blocks = leftColumnRef.current?.querySelectorAll(".hero-animate-line");
      if (!blocks || blocks.length === 0) return;

      gsap.fromTo(
        blocks,
        { opacity: 0, y: 38, filter: "blur(8px)" },
        {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          duration: 0.95,
          stagger: 0.11,
          ease: "expo.out",
          delay: 0.15,
        }
      );
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="home"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden bg-brand-bg hero-grid-pattern pb-20 pt-10 sm:pb-24 sm:pt-14 lg:pb-28 lg:pt-16"
    >
      {/* Breathing Ambient Orange Glow Orbs */}
      <motion.div
        aria-hidden="true"
        animate={
          shouldReduceMotion
            ? undefined
            : { scale: [1, 1.12, 1], opacity: [0.75, 1, 0.75] }
        }
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute right-[8%] top-[12%] h-[420px] w-[420px] rounded-full bg-brand-accent/15 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-hero-radial"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Left Column: GSAP Staggered Headline, Intro, Magnetic CTAs, Socials */}
          <div ref={leftColumnRef} className="min-w-0 lg:col-span-6">
            {/* Eyebrow Tag */}
            <div className="hero-animate-line inline-flex max-w-full items-center gap-2.5 rounded-full border border-white/10 bg-brand-surface/80 px-3.5 py-1.5">
              <span
                aria-hidden="true"
                className="h-2 w-2 shrink-0 rounded-full bg-brand-accent shadow-[0_0_8px_#FF6B1A]"
              />
              <span className="truncate font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-brand-text-secondary sm:text-[11px] sm:tracking-[0.2em]">
                {HERO_CONTENT.eyebrow}
              </span>
            </div>

            {/* 3-line Display Headline */}
            <h1
              id="hero-heading"
              className="mt-6 font-display text-[2.45rem] font-black uppercase leading-[0.95] tracking-tight text-white sm:text-6xl xl:text-[4.5rem]"
            >
              <span className="hero-animate-line block">
                {HERO_CONTENT.headlineLines[0]}
              </span>
              <span className="hero-animate-line block text-brand-accent">
                {HERO_CONTENT.headlineLines[1]}
              </span>
              <span className="hero-animate-line block">
                {HERO_CONTENT.headlineLines[2]}
              </span>
            </h1>

            {/* Intro Paragraph */}
            <p className="hero-animate-line mt-6 max-w-xl text-base leading-relaxed text-brand-muted sm:text-lg">
              {HERO_CONTENT.intro}
            </p>

            {/* Primary & Secondary Magnetic CTAs */}
            <div className="hero-animate-line mt-8 flex flex-wrap items-center gap-4">
              <MagneticButton>
                <a
                  href={HERO_CONTENT.primaryCta.href}
                  className="inline-flex min-h-[48px] cursor-pointer items-center gap-2.5 rounded-md bg-brand-accent-btn px-6 py-3 text-xs font-bold uppercase tracking-wider text-white shadow-orange-glow transition-colors duration-200 hover:bg-brand-accent-hover"
                >
                  <span>{HERO_CONTENT.primaryCta.label}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </MagneticButton>

              <MagneticButton>
                <a
                  href={HERO_CONTENT.secondaryCta.href}
                  download
                  className="inline-flex min-h-[48px] cursor-pointer items-center gap-2.5 rounded-md border border-white/20 bg-brand-surface/70 px-6 py-3 text-xs font-bold uppercase tracking-wider text-white transition-colors duration-200 hover:border-brand-accent hover:text-brand-accent"
                >
                  <span>{HERO_CONTENT.secondaryCta.label}</span>
                  <Download className="h-4 w-4" aria-hidden="true" />
                </a>
              </MagneticButton>
            </div>

            {/* Social Links */}
            <div className="hero-animate-line mt-10">
              <p className="mb-3 font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-brand-muted">
                Let&apos;s Connect
              </p>
              <SocialIcons />
            </div>
          </div>

          {/* Right Column: Parallax Diamond Frame + Portrait + Floating Code Card + Availability Badge */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex min-w-0 flex-col items-center justify-center lg:col-span-6"
          >
            <div className="relative flex w-full max-w-[590px] flex-col items-center justify-center py-4 sm:py-6 lg:-ml-4 lg:items-start">
              {/* Portrait + Diamond Stage */}
              <div className="relative flex items-center justify-center">
                {/* Parallax Glowing Rotated Orange Diamond Frames */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
                >
                  <motion.div
                    style={
                      shouldReduceMotion
                        ? undefined
                        : { y: diamondYRaw, scale: diamondScale }
                    }
                  >
                    <div className="h-[220px] w-[220px] rotate-45 rounded-xl border-[3px] border-brand-accent bg-gradient-to-br from-brand-accent/20 via-transparent to-brand-accent/10 shadow-orange-glow-lg sm:h-[325px] sm:w-[325px] xl:h-[345px] xl:w-[345px]" />
                  </motion.div>
                </div>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
                >
                  <motion.div
                    style={
                      shouldReduceMotion
                        ? undefined
                        : { y: diamondYRaw, scale: diamondScale }
                    }
                  >
                    <div className="h-[248px] w-[248px] rotate-45 rounded-xl border border-brand-accent/30 sm:h-[365px] sm:w-[365px] xl:h-[385px] xl:w-[385px]" />
                  </motion.div>
                </div>

                {/* Parallax Portrait Container */}
                <motion.div
                  style={shouldReduceMotion ? undefined : { y: portraitY }}
                  className="relative z-10 aspect-[9/10] w-[310px] max-w-full overflow-hidden sm:w-[400px] lg:w-[430px] xl:w-[460px]"
                >
                  <div
                    className="relative h-full w-full"
                    style={{
                      WebkitMaskImage:
                        "linear-gradient(to bottom, #000 78%, transparent 100%)",
                      maskImage:
                        "linear-gradient(to bottom, #000 78%, transparent 100%)",
                    }}
                  >
                    <Image
                      src={SITE_CONFIG.heroPhotoPath}
                      alt={SITE_CONFIG.photoAlt}
                      fill
                      priority
                      sizes="(max-width: 640px) 310px, (max-width: 1024px) 400px, 460px"
                      className="object-contain object-bottom drop-shadow-[0_14px_32px_rgba(0,0,0,0.75)]"
                    />
                  </div>
                </motion.div>
              </div>

              {/* Floating Code Snippet Card with Scroll Parallax */}
              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, x: 20, y: -12 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ duration: 0.65, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
                style={shouldReduceMotion ? undefined : { y: cardFloatY }}
                aria-label="Developer profile code snippet"
                className="relative z-20 mt-4 w-full rounded-xl border border-brand-border-accent bg-brand-surface/95 p-3.5 font-mono text-[11px] leading-relaxed shadow-card-dark backdrop-blur-md sm:absolute sm:right-0 sm:top-4 sm:mt-0 sm:w-[244px] xl:-right-4"
              >
                <div className="mb-2 flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-2 w-2 rounded-full bg-brand-accent/80" />
                  <span className="h-2 w-2 rounded-full bg-white/25" />
                  <span className="h-2 w-2 rounded-full bg-white/25" />
                </div>
                <pre className="overflow-x-auto whitespace-pre-wrap break-words text-[11px] leading-5">
                  <code>
                    <span className="text-brand-accent">const</span>{" "}
                    <span className="text-sky-300">
                      {HERO_CONTENT.codeCard.variableName}
                    </span>{" "}
                    <span className="text-white/70">=</span>{" "}
                    <span className="text-white/80">{"{"}</span>
                    {"\n"}
                    {HERO_CONTENT.codeCard.entries.map((entry) => (
                      <span key={entry.key}>
                        {"  "}
                        <span className="text-amber-300">{entry.key}</span>
                        <span className="text-white/60">: </span>
                        <span className="text-emerald-300">
                          &quot;{entry.value}&quot;
                        </span>
                        <span className="text-white/50">,</span>
                        {"\n"}
                      </span>
                    ))}
                    <span className="text-white/80">{"};"}</span>
                  </code>
                </pre>
              </motion.div>

              {/* Floating Availability Badge */}
              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.38, ease: [0.16, 1, 0.3, 1] }}
                className="relative z-20 mt-3 w-full rounded-xl border border-white/15 bg-brand-surface/95 px-4 py-3 shadow-card-dark backdrop-blur-md sm:absolute sm:bottom-6 sm:right-6 sm:mt-0 sm:w-auto lg:right-10"
              >
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-brand-muted">
                    {HERO_CONTENT.availabilityBadge.prefix}
                  </span>
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 rounded-full bg-brand-accent"
                  />
                </div>
                <p className="mt-0.5 font-display text-sm font-extrabold uppercase tracking-wider text-white">
                  {HERO_CONTENT.availabilityBadge.label}
                </p>
                <p className="font-mono text-[10px] text-brand-text-secondary">
                  {HERO_CONTENT.availabilityBadge.sublabel}
                </p>
                <div
                  aria-hidden="true"
                  className="hatch-orange mt-2 h-2 w-full rounded-sm"
                />
              </motion.div>
            </div>

            {/* Scroll Indicator */}
            <a
              href="#about"
              aria-label="Scroll to About section"
              className="mt-4 inline-flex items-center gap-2 text-brand-muted transition-colors hover:text-brand-accent lg:absolute lg:-right-2 lg:bottom-0 lg:flex-col"
            >
              <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.25em] lg:[writing-mode:vertical-rl]">
                Scroll
              </span>
              <span className="flex h-7 w-4 items-start justify-center rounded-full border border-white/30 p-1">
                <motion.span
                  animate={shouldReduceMotion ? undefined : { y: [0, 8, 0] }}
                  transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
                  className="h-1.5 w-1 rounded-full bg-brand-accent"
                />
              </span>
              <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
