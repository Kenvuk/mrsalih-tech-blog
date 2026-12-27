export type Tone = 'lime' | 'cyan' | 'magenta' | 'violet';

/** Deterministic accent per desk, so colour carries meaning across the site. */
export function toneFor(category: string): Tone {
  const c = category.toLowerCase();
  if (/relat|love|dating|people|psych|sex|family/.test(c)) return 'magenta';
  if (/web|tech|software|cloud|dev|code/.test(c)) return 'cyan';
  if (/policy|law|business|security|privacy/.test(c)) return 'violet';
  return 'lime';
}

export const hexFor: Record<Tone, string> = {
  lime: '#c8ff3d',
  cyan: '#46e6ff',
  magenta: '#ff4d9d',
  violet: '#8f5bff',
};

export const slugify = (s: string) => s.toLowerCase().replace(/\s+/g, '-');
