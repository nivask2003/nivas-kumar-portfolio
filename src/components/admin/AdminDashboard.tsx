"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import {
  AlertCircle,
  BookOpen,
  CheckCircle2,
  Database,
  ExternalLink,
  FolderKanban,
  KeyRound,
  Loader2,
  LogOut,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import type { BlogPost } from "@/data/blog";
import type { ProjectItem } from "@/data/projects";
import type { ServicePageData } from "@/data/servicePages";
import type { ServiceItem } from "@/data/services";
import type { CmsPayload, CmsSectionKey, CmsStorageMode } from "@/lib/cmsStore";
import { AdminBlogEditor } from "./AdminBlogEditor";
import { AdminProjectEditor } from "./AdminProjectEditor";
import { AdminServiceEditors } from "./AdminServiceEditors";

interface AdminDashboardProps {
  initialConfigured: boolean;
  initialAuthenticated: boolean;
}

type AdminTab = "services" | "projects" | "blog";

interface ContentResponse extends CmsPayload {
  storageMode: CmsStorageMode;
  viewCounts: Record<string, number>;
  viewCountsConfigured: boolean;
}

export function AdminDashboard({
  initialConfigured,
  initialAuthenticated,
}: AdminDashboardProps) {
  const [configured] = useState(initialConfigured);
  const [authenticated, setAuthenticated] = useState(initialAuthenticated);
  const [password, setPassword] = useState("");
  const [loginLoading, setLoginLoading] = useState(false);
  const [loginError, setLoginError] = useState("");

  const [activeTab, setActiveTab] = useState<AdminTab>("services");
  const [loadingContent, setLoadingContent] = useState(initialAuthenticated);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const [cms, setCms] = useState<ContentResponse | null>(null);
  const [resetTick, setResetTick] = useState(0);

  const loadContent = useCallback(async () => {
    setLoadingContent(true);
    try {
      const res = await fetch("/api/admin/content", { cache: "no-store" });
      if (res.status === 401) {
        setAuthenticated(false);
        return;
      }
      if (!res.ok) {
        throw new Error("Failed to load CMS content.");
      }
      const data = (await res.json()) as ContentResponse;
      setCms((prev) => ({
        ...data,
        viewCounts: data.viewCounts ?? prev?.viewCounts ?? {},
        viewCountsConfigured:
          data.viewCountsConfigured ?? prev?.viewCountsConfigured ?? false,
      }));
    } catch (err) {
      setToast({
        type: "error",
        text: err instanceof Error ? err.message : "Could not load CMS data.",
      });
    } finally {
      setLoadingContent(false);
    }
  }, []);

  useEffect(() => {
    if (authenticated && !cms) {
      void loadContent();
    }
  }, [authenticated, cms, loadContent]);

  const handleLogin = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (loginLoading) return;
    setLoginError("");
    setLoginLoading(true);

    try {
      const res = await fetch("/api/admin/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });

      const data = (await res.json().catch(() => null)) as {
        ok?: boolean;
        error?: string;
      } | null;

      if (!res.ok || !data?.ok) {
        setLoginError(data?.error || "Login failed.");
        return;
      }

      setPassword("");
      setAuthenticated(true);
      await loadContent();
    } catch {
      setLoginError("Network error while signing in.");
    } finally {
      setLoginLoading(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/auth", { method: "DELETE" });
    setAuthenticated(false);
    setCms(null);
    setToast(null);
  };

  const handleSaveSection = async (
    section: CmsSectionKey,
    items: ServiceItem[] | ServicePageData[] | ProjectItem[] | BlogPost[]
  ) => {
    setSaving(true);
    setToast(null);
    try {
      const res = await fetch("/api/admin/content", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ section, items }),
      });

      const data = (await res.json().catch(() => null)) as {
        ok?: boolean;
        storage?: CmsStorageMode;
        error?: string;
      } | null;

      if (!res.ok || !data?.ok) {
        throw new Error(data?.error || "Failed to save changes.");
      }

      setCms((prev) =>
        prev
          ? {
              ...prev,
              storageMode: data.storage ?? prev.storageMode,
              [section]: items,
            }
          : prev
      );

      setToast({
        type: "success",
        text: `Saved & published live (${data.storage === "supabase" ? "Supabase DB" : "Local CMS"}).`,
      });
    } catch (err) {
      setToast({
        type: "error",
        text: err instanceof Error ? err.message : "Failed to save section.",
      });
    } finally {
      setSaving(false);
    }
  };

  const handleResetSection = async (section: CmsSectionKey) => {
    setSaving(true);
    setToast(null);
    try {
      const res = await fetch(
        `/api/admin/content?section=${encodeURIComponent(section)}`,
        { method: "DELETE" }
      );
      const data = (await res.json().catch(() => null)) as
        | (ContentResponse & { ok?: boolean; error?: string })
        | null;

      if (!res.ok || !data?.ok) {
        throw new Error(data?.error || "Failed to reset section.");
      }

      setCms((prev) => ({
        ...data,
        viewCounts: data.viewCounts ?? prev?.viewCounts ?? {},
        viewCountsConfigured:
          data.viewCountsConfigured ?? prev?.viewCountsConfigured ?? false,
      }));
      setResetTick((prev) => prev + 1);
      setToast({
        type: "success",
        text: `Reset ${section} back to repository defaults.`,
      });
    } catch (err) {
      setToast({
        type: "error",
        text: err instanceof Error ? err.message : "Reset failed.",
      });
    } finally {
      setSaving(false);
    }
  };

  if (!authenticated) {
    return (
      <main className="hero-grid-pattern flex min-h-screen items-center justify-center bg-brand-bg px-4 py-12">
        <div className="corner-cut-card w-full max-w-md rounded-2xl border border-white/10 bg-brand-surface p-7 shadow-card-dark">
          <div className="inline-flex items-center gap-2 rounded-full border border-brand-border-accent bg-brand-accent/10 px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-brand-accent">
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Portfolio CMS</span>
          </div>

          <h1 className="mt-4 font-display text-2xl font-extrabold text-white">
            Nivas Admin Sign In
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-brand-muted">
            Customize Services, Projects, and Blog Posts cleanly from one dashboard.
          </p>

          {!configured && (
            <div className="mt-4 rounded-xl border border-amber-500/40 bg-amber-500/10 p-3.5 text-xs leading-relaxed text-amber-200">
              <p className="font-bold">Setup Required:</p>
              <p className="mt-1">
                Set <code className="font-mono text-white">ADMIN_PASSWORD</code> in{" "}
                <code className="font-mono text-white">.env.local</code> (and Vercel Environment Variables) to unlock sign-in.
              </p>
            </div>
          )}

          <form onSubmit={handleLogin} className="mt-5 space-y-4">
            <div>
              <label
                htmlFor="admin-password"
                className="mb-1.5 block text-xs font-semibold text-brand-text-secondary"
              >
                Admin Password
              </label>
              <div className="relative">
                <KeyRound
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-brand-muted"
                  aria-hidden="true"
                />
                <input
                  id="admin-password"
                  type="password"
                  required
                  autoComplete="current-password"
                  placeholder="Enter ADMIN_PASSWORD"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="min-h-[48px] w-full rounded-xl border border-white/15 bg-brand-input py-2.5 pl-10 pr-3.5 text-base text-white placeholder:text-brand-muted/70 focus:border-brand-accent md:text-sm"
                />
              </div>
            </div>

            {loginError && (
              <div
                role="alert"
                className="flex items-start gap-2 rounded-lg border border-red-500/40 bg-red-500/10 p-3 text-xs text-red-200"
              >
                <AlertCircle
                  className="mt-0.5 h-4 w-4 shrink-0"
                  aria-hidden="true"
                />
                <span>{loginError}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={loginLoading || !configured}
              className="inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-brand-accent-btn px-5 py-3 text-xs font-bold uppercase tracking-wider text-white shadow-orange-glow transition-colors hover:bg-brand-accent-hover disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loginLoading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  <span>Signing In...</span>
                </>
              ) : (
                <span>Unlock Admin Panel</span>
              )}
            </button>
          </form>

          <div className="mt-6 border-t border-white/10 pt-4 text-center">
            <Link
              href="/"
              className="font-mono text-xs text-brand-muted transition-colors hover:text-brand-accent"
            >
              ← Return to Portfolio Home
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <div className="min-h-screen bg-brand-bg text-brand-text">
      {/* Top Admin Header */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-brand-bg/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <span className="font-mono text-base font-bold text-brand-accent">
              &lt;/&gt;
            </span>
            <div>
              <h1 className="font-display text-base font-extrabold tracking-wide text-white sm:text-lg">
                NIVAS ADMIN PANEL
              </h1>
              <p className="font-mono text-[10px] text-brand-muted">
                Services · Projects · Blog CMS
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {cms && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-brand-surface px-3 py-1.5 font-mono text-[11px] text-brand-text-secondary">
                <Database className="h-3.5 w-3.5 text-brand-accent" aria-hidden="true" />
                <span>
                  Storage:{" "}
                  {cms.storageMode === "supabase"
                    ? "Supabase DB"
                    : cms.storageMode === "local"
                      ? "Local CMS File"
                      : "Static Defaults"}
                </span>
              </span>
            )}
            <Link
              href="/"
              target="_blank"
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-white/15 bg-brand-surface px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:border-brand-accent hover:text-brand-accent"
            >
              <span>View Site</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
            <button
              type="button"
              onClick={() => void handleLogout()}
              className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-lg border border-red-500/35 bg-red-500/10 px-3.5 py-2 text-xs font-semibold text-red-200 transition-colors hover:bg-red-500/20"
            >
              <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Global Status Toast */}
        {toast && (
          <div
            role="status"
            aria-live="polite"
            className={`mb-6 flex items-center gap-2.5 rounded-xl border p-3.5 text-xs font-medium ${
              toast.type === "error"
                ? "border-red-500/40 bg-red-500/10 text-red-200"
                : "border-emerald-500/40 bg-emerald-500/10 text-emerald-200"
            }`}
          >
            {toast.type === "error" ? (
              <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            ) : (
              <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
            )}
            <span>{toast.text}</span>
          </div>
        )}

        {/* Section Tabs */}
        <div
          role="tablist"
          aria-label="Admin content sections"
          className="mb-6 flex flex-wrap gap-2.5 border-b border-white/10 pb-4"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "services"}
            onClick={() => setActiveTab("services")}
            className={`inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-bold uppercase tracking-wider transition-all ${
              activeTab === "services"
                ? "bg-brand-accent-btn text-white shadow-orange-glow"
                : "border border-white/15 bg-brand-surface text-brand-text-secondary hover:border-brand-accent hover:text-white"
            }`}
          >
            <Wrench className="h-4 w-4" aria-hidden="true" />
            <span>Services</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "projects"}
            onClick={() => setActiveTab("projects")}
            className={`inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-bold uppercase tracking-wider transition-all ${
              activeTab === "projects"
                ? "bg-brand-accent-btn text-white shadow-orange-glow"
                : "border border-white/15 bg-brand-surface text-brand-text-secondary hover:border-brand-accent hover:text-white"
            }`}
          >
            <FolderKanban className="h-4 w-4" aria-hidden="true" />
            <span>Projects ({cms?.projects.length ?? 0})</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "blog"}
            onClick={() => setActiveTab("blog")}
            className={`inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-bold uppercase tracking-wider transition-all ${
              activeTab === "blog"
                ? "bg-brand-accent-btn text-white shadow-orange-glow"
                : "border border-white/15 bg-brand-surface text-brand-text-secondary hover:border-brand-accent hover:text-white"
            }`}
          >
            <BookOpen className="h-4 w-4" aria-hidden="true" />
            <span>Blog Posts ({cms?.blogPosts.length ?? 0})</span>
          </button>
        </div>

        {/* Active Tab Workspace */}
        {loadingContent || !cms ? (
          <div className="flex min-h-[300px] items-center justify-center rounded-2xl border border-white/10 bg-brand-surface">
            <div className="inline-flex items-center gap-2.5 text-sm text-brand-muted">
              <Loader2
                className="h-5 w-5 animate-spin text-brand-accent"
                aria-hidden="true"
              />
              <span>Loading CMS content...</span>
            </div>
          </div>
        ) : activeTab === "services" ? (
          <AdminServiceEditors
            key={`services-${resetTick}`}
            serviceCards={cms.serviceCards}
            servicePages={cms.servicePages}
            saving={saving}
            onSaveSection={handleSaveSection}
            onResetSection={handleResetSection}
          />
        ) : activeTab === "projects" ? (
          <AdminProjectEditor
            key={`projects-${resetTick}`}
            projects={cms.projects}
            saving={saving}
            onSaveSection={handleSaveSection}
            onResetSection={handleResetSection}
          />
        ) : (
          <AdminBlogEditor
            key={`blog-${resetTick}`}
            posts={cms.blogPosts}
            viewCounts={cms.viewCounts}
            viewCountsConfigured={cms.viewCountsConfigured}
            saving={saving}
            onSaveSection={handleSaveSection}
            onResetSection={handleResetSection}
          />
        )}
      </main>
    </div>
  );
}
