"use client";

import { useEffect, useState } from "react";
import { Eye } from "lucide-react";

interface BlogViewCounterProps {
  slug: string;
}

export function BlogViewCounter({ slug }: BlogViewCounterProps) {
  const [views, setViews] = useState<number | null>(null);
  const [status, setStatus] = useState<"loading" | "ready" | "unconfigured">(
    "loading"
  );

  useEffect(() => {
    let cancelled = false;
    const storageKey = `nivas-blog-viewed-${slug}`;
    const alreadyViewedInTab = (() => {
      try {
        return window.sessionStorage.getItem(storageKey) === "1";
      } catch {
        return false;
      }
    })();

    const run = async () => {
      try {
        const res = alreadyViewedInTab
          ? await fetch(`/api/blog/views?slug=${encodeURIComponent(slug)}`, {
              cache: "no-store",
            })
          : await fetch("/api/blog/views", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ slug }),
            });

        if (!res.ok) {
          if (!cancelled) setStatus("unconfigured");
          return;
        }

        const data = (await res.json()) as {
          configured?: boolean;
          views?: number | null;
        };

        if (cancelled) return;

        if (data.configured && typeof data.views === "number") {
          setViews(data.views);
          setStatus("ready");
          if (!alreadyViewedInTab) {
            try {
              window.sessionStorage.setItem(storageKey, "1");
            } catch {
              // Ignore storage quota errors in restricted browsing modes.
            }
          }
        } else {
          setStatus("unconfigured");
        }
      } catch {
        if (!cancelled) setStatus("unconfigured");
      }
    };

    void run();
    return () => {
      cancelled = true;
    };
  }, [slug]);

  if (status === "loading") {
    return (
      <span className="inline-flex items-center gap-1.5 font-mono text-xs text-brand-muted">
        <Eye className="h-3.5 w-3.5 text-brand-accent" aria-hidden="true" />
        <span>Loading views...</span>
      </span>
    );
  }

  if (status === "unconfigured" || views === null) {
    return (
      <span className="inline-flex items-center gap-1.5 font-mono text-xs text-brand-muted">
        <Eye className="h-3.5 w-3.5 text-brand-accent" aria-hidden="true" />
        <span>Live view tracking ready</span>
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-border-accent bg-brand-accent/10 px-2.5 py-0.5 font-mono text-xs font-semibold text-brand-accent">
      <Eye className="h-3.5 w-3.5" aria-hidden="true" />
      <span>
        {views.toLocaleString("en-IN")} {views === 1 ? "view" : "views"}
      </span>
    </span>
  );
}
