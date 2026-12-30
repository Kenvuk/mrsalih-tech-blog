/** WebP variants generated for every article hero JPEG (-640.webp and -1200.webp). */
export function heroSrcSet(path: string | undefined | null): { sm: string; lg: string } | null {
  if (!path) return null;
  const m = /^(.*)\.jpe?g$/i.exec(path);
  if (!m) return null;
  return { sm: `${m[1]}-640.webp`, lg: `${m[1]}-1200.webp` };
}
