"use client";

import { useCallback, useEffect, useState } from "react";

const RECENT_KEY = "toolkitpro:recent-tools";
const FAVORITES_KEY = "toolkitpro:favorite-tools";
const SYNC_EVENT = "toolkitpro:storage-sync";
const MAX_RECENT = 8;

function readList(key: string): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === "string") : [];
  } catch {
    return [];
  }
}

function writeList(key: string, items: string[]) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(key, JSON.stringify(items));
    window.dispatchEvent(new Event(SYNC_EVENT));
  } catch {
    /* ignore storage quota errors */
  }
}

export function recordRecentTool(slug: string) {
  const prev = readList(RECENT_KEY).filter((s) => s !== slug);
  writeList(RECENT_KEY, [slug, ...prev].slice(0, MAX_RECENT));
}

export function toggleFavoriteTool(slug: string): boolean {
  const prev = readList(FAVORITES_KEY);
  const exists = prev.includes(slug);
  const next = exists ? prev.filter((s) => s !== slug) : [slug, ...prev].slice(0, 24);
  writeList(FAVORITES_KEY, next);
  return !exists;
}

export function useToolPreferences() {
  const [recent, setRecent] = useState<string[]>([]);
  const [favorites, setFavorites] = useState<string[]>([]);

  const refresh = useCallback(() => {
    setRecent(readList(RECENT_KEY));
    setFavorites(readList(FAVORITES_KEY));
  }, []);

  useEffect(() => {
    refresh();
    window.addEventListener(SYNC_EVENT, refresh);
    window.addEventListener("storage", refresh);
    return () => {
      window.removeEventListener(SYNC_EVENT, refresh);
      window.removeEventListener("storage", refresh);
    };
  }, [refresh]);

  return {
    recent,
    favorites,
    toggleFavorite: (slug: string) => toggleFavoriteTool(slug),
    isFavorite: (slug: string) => favorites.includes(slug),
  };
}
