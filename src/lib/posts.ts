import type { CollectionEntry } from 'astro:content';
import { LOCALES, baseId, langOf, type Lang } from '../i18n/ui';

export type Post = CollectionEntry<'blog'>;

export const keyOf = (p: Post) => p.data.translationKey || baseId(p.id);

export const isEn = (p: Post) => langOf(p.data) === 'en';

/** URL of a post in its own language */
export function urlOf(p: Post, site: URL | undefined): string {
  const lang = langOf(p.data);
  const base = baseId(p.id);
  const path = lang === 'en' ? `/blog/${base}/` : `/${lang}/blog/${base}/`;
  return new URL(path, site).toString();
}

export interface Alt { hreflang: string; href: string }

/** The full hreflang cluster for a post: English + every translation that exists. */
export function alternatesFor(post: Post, all: Post[], site: URL | undefined): Alt[] {
  const key = keyOf(post);
  const cluster = all.filter((p) => !p.data.draft && keyOf(p) === key);
  const alts: Alt[] = [];
  for (const lang of LOCALES) {
    const hit = cluster.find((p) => langOf(p.data) === lang);
    if (hit) alts.push({ hreflang: lang, href: urlOf(hit, site) });
  }
  if (alts.length > 1) {
    const en = alts.find((a) => a.hreflang === 'en');
    if (en) alts.push({ hreflang: 'x-default', href: en.href });
  }
  return alts;
}

export function langPath(lang: string): string {
  return lang === 'en' ? '/' : `/${lang}/`;
}
