"use client";

import { useEffect, useState } from "react";
import { Download, Share, Smartphone, X } from "lucide-react";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

const DISMISS_KEY = "nivas-pwa-install-dismissed";

export function InstallAppBanner() {
  const [deferredPrompt, setDeferredPrompt] =
    useState<BeforeInstallPromptEvent | null>(null);
  const [isIosSafari, setIsIosSafari] = useState(false);
  const [dismissed, setDismissed] = useState(true);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const alreadyDismissed = window.localStorage.getItem(DISMISS_KEY) === "1";
    const isStandalone =
      window.matchMedia("(display-mode: standalone)").matches ||
      (window.navigator as { standalone?: boolean }).standalone === true;

    if (alreadyDismissed || isStandalone) {
      setDismissed(true);
      return;
    }

    // Detect iPhone/iPad Safari so we can show Add-to-Home-Screen steps
    const ua = window.navigator.userAgent;
    const isIos = /iPad|iPhone|iPod/.test(ua);
    const isSafari = /Safari/.test(ua) && !/CriOS|FxiOS|EdgiOS/.test(ua);
    if (isIos && isSafari) {
      setIsIosSafari(true);
      setDismissed(false);
    }

    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
      setDismissed(false);
    };

    window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
    return () => {
      window.removeEventListener(
        "beforeinstallprompt",
        handleBeforeInstallPrompt
      );
    };
  }, []);

  const handleDismiss = () => {
    setDismissed(true);
    window.localStorage.setItem(DISMISS_KEY, "1");
  };

  const handleInstall = async () => {
    if (!deferredPrompt) return;
    await deferredPrompt.prompt();
    const result = await deferredPrompt.userChoice;
    if (result.outcome === "accepted") {
      setDismissed(true);
      window.localStorage.setItem(DISMISS_KEY, "1");
    }
    setDeferredPrompt(null);
  };

  if (dismissed || (!deferredPrompt && !isIosSafari)) {
    return null;
  }

  return (
    <aside
      aria-label="Install portfolio app"
      className="mx-4 mb-4 rounded-2xl border border-brand-border-accent bg-brand-surface p-3.5 shadow-card-dark md:hidden"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-start gap-3">
          <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-brand-border-accent bg-brand-accent/15 text-brand-accent">
            <Smartphone className="h-5 w-5" aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <p className="font-display text-sm font-bold text-white">
              Add to Home Screen
            </p>
            {deferredPrompt ? (
              <p className="mt-0.5 text-xs leading-relaxed text-brand-muted">
                Install Nivas Kumar&apos;s portfolio as an app for fast offline access.
              </p>
            ) : (
              <p className="mt-0.5 text-xs leading-relaxed text-brand-muted">
                On iPhone: tap{" "}
                <Share
                  className="mx-0.5 inline h-3.5 w-3.5 text-brand-accent"
                  aria-hidden="true"
                />{" "}
                <strong>Share</strong>, then choose{" "}
                <strong>&ldquo;Add to Home Screen&rdquo;</strong>.
              </p>
            )}
          </div>
        </div>

        <button
          type="button"
          onClick={handleDismiss}
          aria-label="Dismiss install prompt"
          className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-lg text-brand-muted hover:text-white"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      {deferredPrompt && (
        <button
          type="button"
          onClick={() => void handleInstall()}
          className="mt-3 inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-brand-accent-btn px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition-transform active:scale-98"
        >
          <Download className="h-4 w-4" aria-hidden="true" />
          <span>Install App</span>
        </button>
      )}
    </aside>
  );
}
