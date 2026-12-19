import { useSyncExternalStore } from "react";

export const MAX_COMPARED = 4;

const storageKey = "compared-products";
const serverSnapshot: string[] = [];
const listeners = new Set<() => void>();
let comparedSlugs: string[] = [];
let loaded = false;

function setCompared(next: string[]) {
  comparedSlugs = next;
  window.localStorage.setItem(storageKey, JSON.stringify(next));
  for (const listener of listeners) {
    listener();
  }
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  if (!loaded) {
    loaded = true;
    const saved = window.localStorage.getItem(storageKey);
    if (saved !== null) {
      comparedSlugs = JSON.parse(saved) as string[];
      listener();
    }
  }
  return () => {
    listeners.delete(listener);
  };
}

export function useComparedSlugs(): string[] {
  return useSyncExternalStore(
    subscribe,
    () => comparedSlugs,
    () => serverSnapshot,
  );
}

export function toggleCompared(slug: string) {
  if (comparedSlugs.includes(slug)) {
    setCompared(comparedSlugs.filter((item) => item !== slug));
  } else if (comparedSlugs.length < MAX_COMPARED) {
    setCompared([...comparedSlugs, slug]);
  }
}

export function removeCompared(slug: string) {
  setCompared(comparedSlugs.filter((item) => item !== slug));
}

export function replaceCompared(slugs: string[]) {
  setCompared(slugs.slice(0, MAX_COMPARED));
}

export function clearCompared() {
  setCompared([]);
}
