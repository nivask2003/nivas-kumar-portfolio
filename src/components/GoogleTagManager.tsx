"use client";

import { useEffect } from "react";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

interface GoogleTagManagerProps {
  containerId: string;
}

/**
 * Loads Google Tag Manager off the critical initial-load path to protect mobile TBT/LCP,
 * triggering immediately on first user interaction or after an idle window following page load.
 */
export function GoogleTagManager({ containerId }: GoogleTagManagerProps) {
  useEffect(() => {
    window.dataLayer = window.dataLayer || [];
    if (typeof window.gtag !== "function") {
      window.gtag = function gtag(...args: unknown[]) {
        window.dataLayer?.push(args);
      };
    }
    window.gtag("js", new Date());

    let loaded = false;
    let fallbackTimer: ReturnType<typeof setTimeout> | undefined;

    const loadScript = () => {
      if (loaded) return;
      loaded = true;
      cleanup();

      const script = document.createElement("script");
      script.async = true;
      script.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(containerId)}`;
      document.head.appendChild(script);
    };

    const scheduleAfterLoad = () => {
      fallbackTimer = setTimeout(() => {
        if ("requestIdleCallback" in window) {
          window.requestIdleCallback(loadScript, { timeout: 2000 });
        } else {
          loadScript();
        }
      }, 3800);
    };

    const interactionEvents: Array<keyof WindowEventMap> = [
      "pointerdown",
      "keydown",
      "scroll",
      "touchstart",
    ];

    const cleanup = () => {
      if (fallbackTimer) {
        clearTimeout(fallbackTimer);
        fallbackTimer = undefined;
      }
      interactionEvents.forEach((evt) => {
        window.removeEventListener(evt, loadScript);
      });
      window.removeEventListener("load", scheduleAfterLoad);
    };

    interactionEvents.forEach((evt) => {
      window.addEventListener(evt, loadScript, { once: true, passive: true });
    });

    if (document.readyState === "complete") {
      scheduleAfterLoad();
    } else {
      window.addEventListener("load", scheduleAfterLoad, { once: true });
    }

    return cleanup;
  }, [containerId]);

  return null;
}
