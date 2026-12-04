"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { SITE_CONFIG } from "@/data/site";
import { ScrollTrigger } from "@/lib/animations";

const CURTAIN_EASE = [0.76, 0, 0.24, 1] as const;

export function Preloader() {
  const [status, setStatus] = useState<"visible" | "exiting" | "done">(
    "visible"
  );
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const prefersReduced =
      shouldReduceMotion ||
      (typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches);

    if (prefersReduced) {
      setStatus("done");
      return;
    }

    let cancelled = false;
    let minBeatTimer = 0;
    let safetyTimer = 0;
    let loadHandler: (() => void) | null = null;

    const triggerExit = () => {
      if (!cancelled) {
        setStatus((prev) => (prev === "visible" ? "exiting" : prev));
      }
    };

    const pageReady =
      document.readyState === "complete"
        ? Promise.resolve()
        : new Promise<void>((resolve) => {
            loadHandler = () => resolve();
            window.addEventListener("load", loadHandler, { once: true });
          });

    const fontsReady =
      "fonts" in document && document.fonts?.ready
        ? document.fonts.ready.then(() => undefined).catch(() => undefined)
        : Promise.resolve();

    const minBrandBeat = new Promise<void>((resolve) => {
      minBeatTimer = window.setTimeout(resolve, 360);
    });

    Promise.all([pageReady, fontsReady, minBrandBeat]).then(triggerExit);

    // Hard safety cap so slow external resources never stall the page
    safetyTimer = window.setTimeout(triggerExit, 1100);

    return () => {
      cancelled = true;
      window.clearTimeout(minBeatTimer);
      window.clearTimeout(safetyTimer);
      if (loadHandler) {
        window.removeEventListener("load", loadHandler);
      }
    };
  }, [shouldReduceMotion]);

  if (status === "done") {
    return null;
  }

  return (
    <AnimatePresence
      onExitComplete={() => {
        setStatus("done");
        ScrollTrigger.refresh();
      }}
    >
      {status === "visible" && (
        <motion.div
          key="site-preloader"
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-[70] select-none overflow-hidden"
        >
          {/* Top Split Shutter */}
          <motion.div
            initial={{ y: "0%" }}
            exit={{
              y: "-100%",
              transition: { duration: 0.45, ease: CURTAIN_EASE },
            }}
            className="absolute inset-x-0 top-0 h-1/2 border-b border-white/[0.06] bg-brand-bg hero-grid-pattern"
          />

          {/* Bottom Split Shutter */}
          <motion.div
            initial={{ y: "0%" }}
            exit={{
              y: "100%",
              transition: { duration: 0.45, ease: CURTAIN_EASE },
            }}
            className="absolute inset-x-0 bottom-0 h-1/2 border-t border-white/[0.06] bg-brand-bg hero-grid-pattern"
          />

          {/* Subtle Center Ambient Glow */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.3 } }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-accent/15 blur-[96px]"
          />

          {/* Minimal Corner-Cut Brand Badge matching Site Card Language */}
          <div className="relative z-10 flex h-full w-full items-center justify-center px-4">
            <motion.div
              initial={{ opacity: 0, y: 14, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{
                opacity: 0,
                scale: 0.95,
                y: -8,
                transition: { duration: 0.28, ease: "easeIn" },
              }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="corner-cut-card w-full max-w-[300px] rounded-2xl border border-white/10 bg-brand-surface/95 px-5 py-5 shadow-card-dark backdrop-blur-md sm:px-6"
            >
              <div className="flex items-center gap-3.5">
                {/* Monogram Badge */}
                <div className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-brand-border-accent bg-brand-accent/10">
                  <motion.span
                    animate={{ rotate: [0, 8, -8, 0] }}
                    transition={{
                      duration: 2.2,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="font-mono text-sm font-bold text-brand-accent"
                  >
                    &lt;/&gt;
                  </motion.span>
                </div>

                {/* Brand Name & Discipline */}
                <div className="min-w-0 text-left">
                  <p className="font-display text-lg font-extrabold tracking-[0.14em] text-white">
                    {SITE_CONFIG.logoText}
                  </p>
                  <p className="font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-brand-muted sm:tracking-[0.18em]">
                    WordPress &amp; Front-End
                  </p>
                </div>
              </div>

              {/* Sleek Hairline Sweep Indicator */}
              <div className="mt-4 h-[2px] w-full overflow-hidden rounded-full bg-white/10">
                <div className="preloader-sweep h-full w-1/2 rounded-full bg-gradient-to-r from-transparent via-brand-accent to-amber-400" />
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
