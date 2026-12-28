export type Tone = 'lime' | 'cyan' | 'magenta' | 'violet';

/** Deterministic accent per desk, so colour carries meaning across the site. */
export function toneFor(category: string): Tone {
  const c = category.toLowerCase();
  if (/psych|relat|love|dating|people|sex|family/.test(c)) return 'magenta';
  if (/open source|open-source|github|repo|licen[cs]e/.test(c)) return 'violet';
  if (/web|tech|software|cloud|dev|code/.test(c)) return 'cyan';
  if (/policy|law|business|security|privacy/.test(c)) return 'violet';
  return 'lime';
}

export const hexFor: Record<Tone, string> = {
  lime: '#c2401f',
  cyan: '#1e49b8',
  magenta: '#8a2b5f',
  violet: '#5f6a1f',
};

export const slugify = (s: string) =>
  s.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-+|-+$/g, '') || 'x';
