const storageKey = "cairnline:saved-for-later";

export function readSavedForLater(): string[] {
  const saved = window.localStorage.getItem(storageKey);
  return saved ? (JSON.parse(saved) as string[]) : [];
}

export function writeSavedForLater(productSlugs: string[]) {
  window.localStorage.setItem(storageKey, JSON.stringify(productSlugs));
}
