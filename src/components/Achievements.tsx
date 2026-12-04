"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import {
  Building2,
  Code2,
  Cpu,
  Globe2,
  MonitorCheck,
} from "lucide-react";
import {
  ACHIEVEMENTS,
  ACHIEVEMENTS_HEADER,
  type AchievementItem,
} from "@/data/achievements";
import { gsap } from "@/lib/animations";
import { SectionHeader } from "./SectionHeader";

const ACHIEVEMENT_ICONS: Record<AchievementItem["icon"], typeof Code2> = {
  experience: Code2,
  companies: Building2,
  websites: Globe2,
  technologies: Cpu,
  responsive: MonitorCheck,
};

function AnimatedCounter({
  value,
  suffix,
}: {
  value: number;
  suffix: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const shouldReduceMotion = useReducedMotion();
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (shouldReduceMotion) {
      setDisplayValue(value);
      return;
    }

    const durationMs = 950;
    const startTime = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - startTime) / durationMs, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.round(eased * value));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [inView, shouldReduceMotion, value]);

  return (
    <span ref={ref} aria-label={`${value}${suffix}`}>
      {displayValue}
      {suffix}
    </span>
  );
}

export function Achievements() {
  const stripRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!stripRef.current) return;
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const items = stripRef.current?.querySelectorAll(".achievement-stat");
      if (!items || items.length === 0) return;

      gsap.fromTo(
        items,
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.09,
          ease: "power3.out",
          scrollTrigger: {
            trigger: stripRef.current,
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
      id="achievements"
      aria-labelledby="achievements-heading"
      className="border-t border-white/5 bg-brand-section py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={ACHIEVEMENTS_HEADER.eyebrow}
          heading={ACHIEVEMENTS_HEADER.heading}
          headingId="achievements-heading"
        />

        <div
          ref={stripRef}
          className="mt-10 grid grid-cols-1 divide-y divide-white/10 rounded-2xl border border-white/10 bg-brand-surface/70 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-5 lg:divide-x"
        >
          {ACHIEVEMENTS.map((item) => {
            const Icon = ACHIEVEMENT_ICONS[item.icon];
            return (
              <motion.div
                key={item.id}
                whileHover={shouldReduceMotion ? undefined : { y: -4 }}
                transition={{ type: "spring", stiffness: 300, damping: 24 }}
                className="achievement-stat flex flex-col items-center justify-center px-5 py-8 text-center"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-full border border-brand-border-accent bg-brand-accent/10 text-brand-accent">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <p className="mt-4 font-display text-4xl font-black tracking-tight text-brand-accent">
                  <AnimatedCounter value={item.value} suffix={item.suffix} />
                </p>
                <p className="mt-2 text-xs font-medium text-brand-text-secondary">
                  {item.label}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
