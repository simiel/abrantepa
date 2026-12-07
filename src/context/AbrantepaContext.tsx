"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { ARCHIVE_ITEMS, ArchiveItem, PricingTier, PRICING_TIERS } from "@/data/catalog";

interface AbrantepaContextValue {
  savedIds: string[];
  toggleSaved: (id: string) => void;
  isSaved: (id: string) => boolean;
  savedDrawerOpen: boolean;
  setSavedDrawerOpen: (open: boolean) => void;
  lightboxIndex: number | null;
  openLightboxById: (id: string) => void;
  closeLightbox: () => void;
  stepLightbox: (delta: number) => void;
  activeLightboxItem: ArchiveItem | null;
  checkoutTier: PricingTier | null;
  openCheckout: (tierId?: string) => void;
  closeCheckout: () => void;
}

const AbrantepaContext = createContext<AbrantepaContextValue | null>(null);

const STORAGE_KEY = "abrantepa_saved_moments_v1";

export function AbrantepaProvider({ children }: { children: React.ReactNode }) {
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [savedDrawerOpen, setSavedDrawerOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [checkoutTier, setCheckoutTier] = useState<PricingTier | null>(null);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) setSavedIds(parsed);
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  const toggleSaved = (id: string) => {
    setSavedIds((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  const isSaved = (id: string) => savedIds.includes(id);

  const openLightboxById = (id: string) => {
    const idx = ARCHIVE_ITEMS.findIndex((item) => item.id === id);
    if (idx !== -1) setLightboxIndex(idx);
  };

  const closeLightbox = () => setLightboxIndex(null);

  const stepLightbox = (delta: number) => {
    setLightboxIndex((prev) => {
      if (prev === null) return null;
      return (prev + delta + ARCHIVE_ITEMS.length) % ARCHIVE_ITEMS.length;
    });
  };

  const openCheckout = (tierId = "vault") => {
    const found = PRICING_TIERS.find((t) => t.id === tierId) ?? PRICING_TIERS[1];
    setCheckoutTier(found);
  };

  const closeCheckout = () => setCheckoutTier(null);

  const activeLightboxItem = lightboxIndex !== null ? ARCHIVE_ITEMS[lightboxIndex] : null;

  return (
    <AbrantepaContext.Provider
      value={{
        savedIds,
        toggleSaved,
        isSaved,
        savedDrawerOpen,
        setSavedDrawerOpen,
        lightboxIndex,
        openLightboxById,
        closeLightbox,
        stepLightbox,
        activeLightboxItem,
        checkoutTier,
        openCheckout,
        closeCheckout,
      }}
    >
      {children}
    </AbrantepaContext.Provider>
  );
}

export function useAbrantepa() {
  const ctx = useContext(AbrantepaContext);
  if (!ctx) throw new Error("useAbrantepa must be used within AbrantepaProvider");
  return ctx;
}
