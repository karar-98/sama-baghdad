import type { ActivePage } from '../types/siteContent';

const HREF_TO_PAGE: Record<string, ActivePage> = {
  '#/gallery': 'gallery',
  '#/about': 'about',
  '#/complexes': 'complexes',
};

/** Resolve an internal hash route href (e.g. `#/complexes`) to its page key, or null for home sections. */
export function resolvePageFromHref(href: string): ActivePage | null {
  return HREF_TO_PAGE[href] ?? null;
}
