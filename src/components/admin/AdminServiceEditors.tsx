"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ExternalLink,
  Loader2,
  Plus,
  RotateCcw,
  Save,
  Trash2,
} from "lucide-react";
import type { ServicePageData } from "@/data/servicePages";
import type { ServiceItem } from "@/data/services";
import type { CmsSectionKey } from "@/lib/cmsStore";

interface AdminServiceEditorsProps {
  serviceCards: ServiceItem[];
  servicePages: ServicePageData[];
  saving: boolean;
  onSaveSection: (
    section: CmsSectionKey,
    items: ServiceItem[] | ServicePageData[]
  ) => Promise<void>;
  onResetSection: (section: CmsSectionKey) => Promise<void>;
}

const ICON_OPTIONS: ServiceItem["icon"][] = [
  "wordpress",
  "elementor",
  "ecommerce",
  "speed",
  "seo",
  "analytics",
];

function linesToArray(text: string): string[] {
  return text
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
}

export function AdminServiceEditors({
  serviceCards,
  servicePages,
  saving,
  onSaveSection,
  onResetSection,
}: AdminServiceEditorsProps) {
  const [subTab, setSubTab] = useState<"pages" | "cards">("pages");
  const [selectedPageSlug, setSelectedPageSlug] = useState<string>(
    servicePages[0]?.slug ?? ""
  );
  const [selectedCardId, setSelectedCardId] = useState<string>(
    serviceCards[0]?.id ?? ""
  );

  const activePage =
    servicePages.find((p) => p.slug === selectedPageSlug) ?? servicePages[0];
  const activeCard =
    serviceCards.find((c) => c.id === selectedCardId) ?? serviceCards[0];

  const [pageDraft, setPageDraft] = useState<ServicePageData | null>(
    activePage ?? null
  );
  const [cardDraft, setCardDraft] = useState<ServiceItem | null>(
    activeCard ?? null
  );

  const handleSelectPage = (slug: string) => {
    setSelectedPageSlug(slug);
    const found = servicePages.find((p) => p.slug === slug);
    if (found) setPageDraft(structuredClone(found));
  };

  const handleSelectCard = (id: string) => {
    setSelectedCardId(id);
    const found = serviceCards.find((c) => c.id === id);
    if (found) setCardDraft(structuredClone(found));
  };

  const savePageDraft = async () => {
    if (!pageDraft) return;
    const nextPages = servicePages.map((p) =>
      p.slug === pageDraft.slug ? pageDraft : p
    );
    await onSaveSection("servicePages", nextPages);
  };

  const saveCardDraft = async () => {
    if (!cardDraft) return;
    const exists = serviceCards.some((c) => c.id === cardDraft.id);
    const nextCards = exists
      ? serviceCards.map((c) => (c.id === cardDraft.id ? cardDraft : c))
      : [...serviceCards, cardDraft];
    await onSaveSection("serviceCards", nextCards);
  };

  const handleAddCard = () => {
    const newCard: ServiceItem = {
      id: `service-${Date.now()}`,
      title: "New Service Card",
      description: "Describe the service scope clearly.",
      href: "/services/wordpress-development",
      ctaLabel: "Explore Service",
      icon: "wordpress",
    };
    setSelectedCardId(newCard.id);
    setCardDraft(newCard);
  };

  const handleDeleteCard = async (id: string) => {
    if (serviceCards.length <= 1) return;
    const nextCards = serviceCards.filter((c) => c.id !== id);
    await onSaveSection("serviceCards", nextCards);
    if (nextCards[0]) {
      setSelectedCardId(nextCards[0].id);
      setCardDraft(structuredClone(nextCards[0]));
    }
  };

  return (
    <div className="space-y-6">
      {/* Sub-mode Toggle */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex rounded-xl border border-white/10 bg-brand-bg p-1">
          <button
            type="button"
            onClick={() => setSubTab("pages")}
            className={`min-h-[40px] cursor-pointer rounded-lg px-4 py-2 text-xs font-bold transition-colors ${
              subTab === "pages"
                ? "bg-brand-accent-btn text-white"
                : "text-brand-muted hover:text-white"
            }`}
          >
            Dedicated Service Pages ({servicePages.length})
          </button>
          <button
            type="button"
            onClick={() => setSubTab("cards")}
            className={`min-h-[40px] cursor-pointer rounded-lg px-4 py-2 text-xs font-bold transition-colors ${
              subTab === "cards"
                ? "bg-brand-accent-btn text-white"
                : "text-brand-muted hover:text-white"
            }`}
          >
            Homepage Service Cards ({serviceCards.length})
          </button>
        </div>

        <button
          type="button"
          disabled={saving}
          onClick={() =>
            void onResetSection(
              subTab === "pages" ? "servicePages" : "serviceCards"
            )
          }
          className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-lg border border-white/15 bg-brand-surface px-3.5 py-2 text-xs font-semibold text-brand-text-secondary transition-colors hover:border-brand-accent hover:text-white disabled:opacity-50"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Reset Section to Defaults</span>
        </button>
      </div>

      {subTab === "pages" && pageDraft ? (
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Selector List */}
          <div className="space-y-2 lg:col-span-4">
            {servicePages.map((srv) => (
              <button
                key={srv.slug}
                type="button"
                onClick={() => handleSelectPage(srv.slug)}
                className={`flex w-full cursor-pointer flex-col rounded-xl border p-3.5 text-left transition-colors ${
                  selectedPageSlug === srv.slug
                    ? "border-brand-accent bg-brand-accent/10"
                    : "border-white/10 bg-brand-surface hover:border-white/25"
                }`}
              >
                <span className="font-mono text-[10px] uppercase tracking-wider text-brand-accent">
                  {srv.path}
                </span>
                <span className="mt-1 font-display text-sm font-bold text-white">
                  {srv.navLabel}
                </span>
              </button>
            ))}
          </div>

          {/* Service Page Form */}
          <div className="space-y-4 rounded-2xl border border-white/10 bg-brand-surface p-5 lg:col-span-8">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
              <div>
                <h3 className="font-display text-lg font-bold text-white">
                  Edit {pageDraft.navLabel}
                </h3>
                <p className="font-mono text-xs text-brand-muted">
                  Route: {pageDraft.path}
                </p>
              </div>
              <Link
                href={pageDraft.path}
                target="_blank"
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-white/15 bg-brand-bg px-3 py-1.5 text-xs font-semibold text-brand-accent hover:border-brand-accent"
              >
                <span>View Live</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-semibold text-brand-text-secondary">
                  Nav Label
                </label>
                <input
                  type="text"
                  value={pageDraft.navLabel}
                  onChange={(e) =>
                    setPageDraft({ ...pageDraft, navLabel: e.target.value })
                  }
                  className="min-h-[44px] w-full rounded-lg border border-white/15 bg-brand-input px-3 py-2 text-base text-white md:text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-brand-text-secondary">
                  Eyebrow Tag
                </label>
                <input
                  type="text"
                  value={pageDraft.eyebrow}
                  onChange={(e) =>
                    setPageDraft({ ...pageDraft, eyebrow: e.target.value })
                  }
                  className="min-h-[44px] w-full rounded-lg border border-white/15 bg-brand-input px-3 py-2 text-base text-white md:text-sm"
                />
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-brand-text-secondary">
                H1 Headline
              </label>
              <input
                type="text"
                value={pageDraft.h1}
                onChange={(e) =>
                  setPageDraft({ ...pageDraft, h1: e.target.value })
                }
                className="min-h-[44px] w-full rounded-lg border border-white/15 bg-brand-input px-3 py-2 text-base text-white md:text-sm"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-brand-text-secondary">
                Hero Summary
              </label>
              <textarea
                rows={3}
                value={pageDraft.heroSummary}
                onChange={(e) =>
                  setPageDraft({ ...pageDraft, heroSummary: e.target.value })
                }
                className="w-full rounded-lg border border-white/15 bg-brand-input px-3 py-2 text-base text-white md:text-sm"
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-semibold text-brand-text-secondary">
                  SEO Title (&lt; 60 chars)
                </label>
                <input
                  type="text"
                  value={pageDraft.seoTitle}
                  onChange={(e) =>
                    setPageDraft({ ...pageDraft, seoTitle: e.target.value })
                  }
                  className="min-h-[44px] w-full rounded-lg border border-white/15 bg-brand-input px-3 py-2 text-base text-white md:text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-brand-text-secondary">
                  Service Type
                </label>
                <input
                  type="text"
                  value={pageDraft.serviceType}
                  onChange={(e) =>
                    setPageDraft({ ...pageDraft, serviceType: e.target.value })
                  }
                  className="min-h-[44px] w-full rounded-lg border border-white/15 bg-brand-input px-3 py-2 text-base text-white md:text-sm"
                />
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-brand-text-secondary">
                Meta Description (&lt; 155 chars)
              </label>
              <textarea
                rows={2}
                value={pageDraft.metaDescription}
                onChange={(e) =>
                  setPageDraft({
                    ...pageDraft,
                    metaDescription: e.target.value,
                  })
                }
                className="w-full rounded-lg border border-white/15 bg-brand-input px-3 py-2 text-base text-white md:text-sm"
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-semibold text-brand-text-secondary">
                  Who It Is For (1 item per line)
                </label>
                <textarea
                  rows={5}
                  value={pageDraft.whoItIsFor.join("\n")}
                  onChange={(e) =>
                    setPageDraft({
                      ...pageDraft,
                      whoItIsFor: linesToArray(e.target.value),
                    })
                  }
                  className="w-full rounded-lg border border-white/15 bg-brand-input px-3 py-2 text-base text-white md:text-xs"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-brand-text-secondary">
                  What Is Included (1 item per line)
                </label>
                <textarea
                  rows={5}
                  value={pageDraft.whatsIncluded.join("\n")}
                  onChange={(e) =>
                    setPageDraft({
                      ...pageDraft,
                      whatsIncluded: linesToArray(e.target.value),
                    })
                  }
                  className="w-full rounded-lg border border-white/15 bg-brand-input px-3 py-2 text-base text-white md:text-xs"
                />
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-brand-text-secondary">
                Timeline Note
              </label>
              <textarea
                rows={2}
                value={pageDraft.timelineNote}
                onChange={(e) =>
                  setPageDraft({ ...pageDraft, timelineNote: e.target.value })
                }
                className="w-full rounded-lg border border-white/15 bg-brand-input px-3 py-2 text-base text-white md:text-sm"
              />
            </div>

            <div className="flex justify-end border-t border-white/10 pt-4">
              <button
                type="button"
                disabled={saving}
                onClick={() => void savePageDraft()}
                className="inline-flex min-h-[46px] cursor-pointer items-center gap-2 rounded-lg bg-brand-accent-btn px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-white shadow-orange-glow transition-colors hover:bg-brand-accent-hover disabled:opacity-60"
              >
                {saving ? (
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                ) : (
                  <Save className="h-4 w-4" aria-hidden="true" />
                )}
                <span>Save Service Page</span>
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="space-y-2.5 lg:col-span-4">
            <button
              type="button"
              onClick={handleAddCard}
              className="flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-brand-border-accent bg-brand-accent/10 px-4 py-2.5 text-xs font-bold text-brand-accent transition-colors hover:bg-brand-accent-btn hover:text-white"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              <span>Add Homepage Service Card</span>
            </button>

            {serviceCards.map((card) => (
              <button
                key={card.id}
                type="button"
                onClick={() => handleSelectCard(card.id)}
                className={`flex w-full cursor-pointer flex-col rounded-xl border p-3.5 text-left transition-colors ${
                  selectedCardId === card.id
                    ? "border-brand-accent bg-brand-accent/10"
                    : "border-white/10 bg-brand-surface hover:border-white/25"
                }`}
              >
                <span className="font-mono text-[10px] uppercase text-brand-accent">
                  {card.icon} · {card.href}
                </span>
                <span className="mt-1 font-display text-sm font-bold text-white">
                  {card.title}
                </span>
              </button>
            ))}
          </div>

          {cardDraft && (
            <div className="space-y-4 rounded-2xl border border-white/10 bg-brand-surface p-5 lg:col-span-8">
              <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-3">
                <h3 className="font-display text-lg font-bold text-white">
                  {serviceCards.some((c) => c.id === cardDraft.id)
                    ? `Edit "${cardDraft.title}"`
                    : "New Homepage Service Card"}
                </h3>
                {serviceCards.some((c) => c.id === cardDraft.id) &&
                  serviceCards.length > 1 && (
                    <button
                      type="button"
                      disabled={saving}
                      onClick={() => void handleDeleteCard(cardDraft.id)}
                      className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-lg border border-red-500/40 bg-red-500/10 px-3 py-1.5 text-xs font-semibold text-red-300 hover:bg-red-500/20"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Delete</span>
                    </button>
                  )}
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-brand-text-secondary">
                    Card Title
                  </label>
                  <input
                    type="text"
                    value={cardDraft.title}
                    onChange={(e) =>
                      setCardDraft({ ...cardDraft, title: e.target.value })
                    }
                    className="min-h-[44px] w-full rounded-lg border border-white/15 bg-brand-input px-3 py-2 text-base text-white md:text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-brand-text-secondary">
                    Icon Style
                  </label>
                  <select
                    value={cardDraft.icon}
                    onChange={(e) =>
                      setCardDraft({
                        ...cardDraft,
                        icon: e.target.value as ServiceItem["icon"],
                      })
                    }
                    className="min-h-[44px] w-full rounded-lg border border-white/15 bg-brand-input px-3 py-2 text-base text-white md:text-sm"
                  >
                    {ICON_OPTIONS.map((icon) => (
                      <option key={icon} value={icon}>
                        {icon}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-brand-text-secondary">
                  Description
                </label>
                <textarea
                  rows={3}
                  value={cardDraft.description}
                  onChange={(e) =>
                    setCardDraft({ ...cardDraft, description: e.target.value })
                  }
                  className="w-full rounded-lg border border-white/15 bg-brand-input px-3 py-2 text-base text-white md:text-sm"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-brand-text-secondary">
                    Target Link
                  </label>
                  <input
                    type="text"
                    value={cardDraft.href}
                    onChange={(e) =>
                      setCardDraft({ ...cardDraft, href: e.target.value })
                    }
                    className="min-h-[44px] w-full rounded-lg border border-white/15 bg-brand-input px-3 py-2 text-base text-white md:text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-brand-text-secondary">
                    CTA Label
                  </label>
                  <input
                    type="text"
                    value={cardDraft.ctaLabel}
                    onChange={(e) =>
                      setCardDraft({ ...cardDraft, ctaLabel: e.target.value })
                    }
                    className="min-h-[44px] w-full rounded-lg border border-white/15 bg-brand-input px-3 py-2 text-base text-white md:text-sm"
                  />
                </div>
              </div>

              <div className="flex justify-end border-t border-white/10 pt-4">
                <button
                  type="button"
                  disabled={saving}
                  onClick={() => void saveCardDraft()}
                  className="inline-flex min-h-[46px] cursor-pointer items-center gap-2 rounded-lg bg-brand-accent-btn px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-white shadow-orange-glow hover:bg-brand-accent-hover disabled:opacity-60"
                >
                  {saving ? (
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  ) : (
                    <Save className="h-4 w-4" aria-hidden="true" />
                  )}
                  <span>Save Service Card</span>
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
