import type { Metadata } from "next";
import Link from "next/link";
import { Mail, Phone, RefreshCw, WifiOff } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";

export const metadata: Metadata = {
  title: {
    absolute: "Offline | Nivas Kumar Portfolio",
  },
  description: "You appear to be offline. Reconnect to view Nivas Kumar's portfolio.",
  robots: { index: false, follow: false },
};

export default function OfflinePage() {
  return (
    <main
      id="main-content"
      className="flex min-h-screen flex-col items-center justify-center bg-brand-bg px-5 py-12 text-center"
    >
      <div className="corner-cut-card w-full max-w-md rounded-2xl border border-white/10 bg-brand-surface p-7 shadow-card-dark">
        <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-brand-border-accent bg-brand-accent/10 text-brand-accent">
          <WifiOff className="h-7 w-7" aria-hidden="true" />
        </div>

        <h1 className="mt-5 font-display text-2xl font-extrabold text-white">
          You&apos;re Offline
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-brand-muted">
          No internet connection was detected. Once you&apos;re back online, reload to view {SITE_CONFIG.name}&apos;s latest projects and WordPress services.
        </p>

        <div className="mt-6 space-y-2.5 rounded-xl border border-white/10 bg-brand-bg/70 p-4 text-left text-xs text-brand-text-secondary">
          <p className="flex items-center gap-2">
            <Mail className="h-4 w-4 shrink-0 text-brand-accent" aria-hidden="true" />
            <span>{SITE_CONFIG.email}</span>
          </p>
          <p className="flex items-center gap-2">
            <Phone className="h-4 w-4 shrink-0 text-brand-accent" aria-hidden="true" />
            <span>{SITE_CONFIG.phone}</span>
          </p>
        </div>

        <div className="mt-6 flex flex-col gap-3">
          <Link
            href="/"
            className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg bg-brand-accent-btn px-5 py-3 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-brand-accent-hover"
          >
            <RefreshCw className="h-4 w-4" aria-hidden="true" />
            <span>Try Reloading Home</span>
          </Link>
        </div>
      </div>
    </main>
  );
}
