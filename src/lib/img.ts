import { existsSync } from 'node:fs';
import { join } from 'node:path';

/** WebP variants generated for article hero JPEGs (-640.webp and -1200.webp).
 *  Returns null when the variants are missing, so the <img> JPEG is used instead of a broken <picture>. */
export function heroSrcSet(path: string | undefined | null): { sm: string; lg: string } | null {
  if (!path) return null;
  const m = /^(.*)\.jpe?g$/i.exec(path);
  if (!m) return null;
  const sm = `${m[1]}-640.webp`;
  const lg = `${m[1]}-1200.webp`;
  const root = process.cwd();
  const has = (p: string) => {
    try { return existsSync(join(root, 'public', p.replace(/^\//, ''))); } catch { return false; }
  };
  if (!has(sm) || !has(lg)) return null;
  return { sm, lg };
}
