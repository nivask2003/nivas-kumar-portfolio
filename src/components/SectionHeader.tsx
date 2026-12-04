"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/animations";

interface SectionHeaderProps {
  eyebrow: string;
  heading: string;
  align?: "left" | "center";
  headingId?: string;
}

export function SectionHeader({
  eyebrow,
  heading,
  align = "left",
  headingId,
}: SectionHeaderProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const targets = containerRef.current?.querySelectorAll(".reveal-text-line");
      if (!targets || targets.length === 0) return;

      gsap.fromTo(
        targets,
        { opacity: 0, y: 34, skewY: 2.5 },
        {
          opacity: 1,
          y: 0,
          skewY: 0,
          duration: 0.85,
          stagger: 0.12,
          ease: "expo.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 88%",
            once: true,
          },
        }
      );
    });

    return () => mm.revert();
  }, []);

  return (
    <div
      ref={containerRef}
      className={align === "center" ? "text-center" : "text-left"}
    >
      <div className="overflow-hidden">
        <p className="reveal-text-line font-mono text-xs font-semibold uppercase tracking-[0.22em] text-brand-accent">
          {eyebrow}
        </p>
      </div>
      <div className="overflow-hidden pb-1.5">
        <h2
          id={headingId}
          className="reveal-text-line mt-2 font-display text-3xl font-extrabold leading-[1.15] tracking-tight text-white sm:text-4xl"
        >
          {heading}
        </h2>
      </div>
    </div>
  );
}
