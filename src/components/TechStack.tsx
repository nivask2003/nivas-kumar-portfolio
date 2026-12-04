"use client";

import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  SiBootstrap,
  SiElementor,
  SiGit,
  SiGoogleanalytics,
  SiGoogletagmanager,
  SiHtml5,
  SiJavascript,
  SiMeta,
  SiMysql,
  SiPhp,
  SiReact,
  SiWoo,
  SiWordpress,
} from "react-icons/si";
import { FaCss3Alt } from "react-icons/fa6";
import { ShieldCheck } from "lucide-react";
import {
  SKILLS_HEADER,
  TECH_STACK,
  TOOLING_CHIPS,
  type TechItem,
  type ToolChip,
} from "@/data/skills";
import { CARD_SPRING_TRANSITION, gsap, scalePop, staggerContainer } from "@/lib/animations";
import { SectionHeader } from "./SectionHeader";

const TECH_ICON_MAP: Record<TechItem["iconKey"], typeof SiWordpress> = {
  wordpress: SiWordpress,
  elementor: SiElementor,
  woocommerce: SiWoo,
  html5: SiHtml5,
  css3: FaCss3Alt,
  javascript: SiJavascript,
  php: SiPhp,
  mysql: SiMysql,
  react: SiReact,
  bootstrap: SiBootstrap,
};

const TOOL_ICON_MAP: Record<ToolChip["iconKey"], typeof SiGit> = {
  analytics: SiGoogleanalytics,
  gtm: SiGoogletagmanager,
  metapixel: SiMeta,
  git: SiGit,
  hosting: ShieldCheck,
};

export function TechStack() {
  const listRef = useRef<HTMLUListElement>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!listRef.current) return;
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const tiles = listRef.current?.querySelectorAll(".tech-tile");
      if (!tiles || tiles.length === 0) return;

      gsap.fromTo(
        tiles,
        { opacity: 0, y: 26, scale: 0.92 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.6,
          stagger: 0.045,
          ease: "back.out(1.4)",
          scrollTrigger: {
            trigger: listRef.current,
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
      id="skills"
      aria-labelledby="skills-heading"
      className="border-t border-white/5 bg-brand-section py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={SKILLS_HEADER.eyebrow}
          heading={SKILLS_HEADER.heading}
          headingId="skills-heading"
        />

        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-brand-text-secondary">
          {SKILLS_HEADER.subtitle}
        </p>

        {/* Primary 10-Tile Brand Icon Row */}
        <ul
          ref={listRef}
          className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-5 lg:grid-cols-10"
        >
          {TECH_STACK.map((tech) => {
            const Icon = TECH_ICON_MAP[tech.iconKey];
            return (
              <motion.li
                key={tech.name}
                whileHover={
                  shouldReduceMotion
                    ? undefined
                    : {
                        y: -6,
                        borderColor: "rgba(255, 107, 26, 0.45)",
                        boxShadow: "0 12px 30px rgba(0,0,0,0.4)",
                      }
                }
                transition={CARD_SPRING_TRANSITION}
                className="tech-tile group flex flex-col items-center justify-center rounded-xl border border-white/10 bg-brand-surface px-3 py-5 text-center transition-colors duration-200 hover:bg-brand-surface-elevated"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-white/[0.03] transition-transform duration-200 group-hover:scale-110">
                  <Icon
                    className="h-7 w-7"
                    style={{ color: tech.brandColor }}
                    aria-hidden="true"
                  />
                </div>
                <span className="mt-3 text-xs font-semibold text-brand-text-secondary group-hover:text-white">
                  {tech.name}
                </span>
              </motion.li>
            );
          })}
        </ul>

        {/* Secondary Analytics & DevOps Chips */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-40px" }}
          variants={staggerContainer}
          className="mt-7 flex flex-wrap items-center gap-3"
        >
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-brand-muted">
            Analytics &amp; Ops:
          </span>
          {TOOLING_CHIPS.map((chip) => {
            const Icon = TOOL_ICON_MAP[chip.iconKey];
            return (
              <motion.span
                key={chip.name}
                variants={scalePop}
                whileHover={
                  shouldReduceMotion
                    ? undefined
                    : { y: -2, borderColor: "rgba(255, 107, 26, 0.45)" }
                }
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-brand-surface px-3.5 py-1.5 text-xs font-medium text-brand-text-secondary"
              >
                <Icon
                  className="h-3.5 w-3.5 text-brand-accent"
                  aria-hidden="true"
                />
                <span>{chip.name}</span>
              </motion.span>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
