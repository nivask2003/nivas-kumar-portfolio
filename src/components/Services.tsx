"use client";

import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Gauge, Globe, MonitorSmartphone, ShoppingBag } from "lucide-react";
import {
  SERVICES,
  SERVICES_HEADER,
  type ServiceItem,
} from "@/data/services";
import { CARD_SPRING_TRANSITION, gsap } from "@/lib/animations";
import { SectionHeader } from "./SectionHeader";

const SERVICE_ICONS: Record<ServiceItem["icon"], typeof Globe> = {
  wordpress: Globe,
  responsive: MonitorSmartphone,
  ecommerce: ShoppingBag,
  speed: Gauge,
};

export function Services() {
  const gridRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  // GSAP ScrollTrigger staggered card reveal
  useEffect(() => {
    if (!gridRef.current) return;
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const cards = gridRef.current?.querySelectorAll(".service-card");
      if (!cards || cards.length === 0) return;

      gsap.fromTo(
        cards,
        { opacity: 0, y: 42 },
        {
          opacity: 1,
          y: 0,
          duration: 0.75,
          stagger: 0.1,
          ease: "expo.out",
          scrollTrigger: {
            trigger: gridRef.current,
            start: "top 85%",
            once: true,
          },
        }
      );
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="border-t border-white/5 bg-brand-section-alt py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={SERVICES_HEADER.eyebrow}
          heading={SERVICES_HEADER.heading}
          headingId="services-heading"
        />

        <div
          ref={gridRef}
          className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {SERVICES.map((service) => {
            const Icon = SERVICE_ICONS[service.icon];
            return (
              <motion.article
                key={service.id}
                whileHover={
                  shouldReduceMotion
                    ? undefined
                    : {
                        y: -8,
                        borderColor: "rgba(255, 107, 26, 0.45)",
                        boxShadow:
                          "0 20px 50px rgba(0, 0, 0, 0.45), 0 0 0 1px rgba(255, 107, 26, 0.18)",
                      }
                }
                transition={CARD_SPRING_TRANSITION}
                className="service-card corner-cut-card group flex flex-col justify-between rounded-xl border border-white/10 bg-brand-surface p-6 transition-colors duration-200 hover:bg-brand-surface-elevated"
              >
                <div>
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-lg border border-brand-border-accent bg-brand-accent/10 text-brand-accent transition-transform duration-200 group-hover:scale-110">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 font-display text-lg font-bold text-white">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-brand-muted">
                    {service.description}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
