import { NavigationError } from '@angular/router';

const KEY = 'fliks-stale-chunk-reload';

/** A page cached before a deploy points at chunks the deploy removed: load the fresh page, once per URL. */
export function reloadOnStaleChunk({ error, url }: NavigationError): void {
  if (typeof location === 'undefined' || !isStaleChunk(error)) return;
  if (sessionStorage.getItem(KEY) === url) return;
  sessionStorage.setItem(KEY, url);
  if (url === location.pathname + location.search + location.hash) location.reload();
  else location.assign(url);
}

export function isStaleChunk(error: unknown): boolean {
  const message = error instanceof Error ? error.message : String(error);
  return /Failed to fetch dynamically imported module|error loading dynamically imported module|Importing a module script failed/.test(message);
}
