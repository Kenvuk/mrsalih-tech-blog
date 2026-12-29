
/** Shared helpers for shareable result cards (canvas -> PNG -> Web Share or download). */
export const INKS: Record<string, string> = {
  vermilion: '#c2401f',
  cobalt: '#1e49b8',
  plum: '#8a2b5f',
  olive: '#5f6a1f',
  ink: '#17140e',
};
const PAPER = '#f1ebdd';

export function downloadBlob(blob: Blob, filename: string) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 6000);
}

export async function shareBlob(blob: Blob, filename: string, text: string): Promise<'shared' | 'downloaded' | 'cancelled'> {
  const file = new File([blob], filename, { type: 'image/png' });
  const nav = navigator as Navigator & { canShare?: (d: ShareData) => boolean };
  if (nav.canShare && nav.canShare({ files: [file] }) && typeof navigator.share === 'function') {
    try {
      await navigator.share({ files: [file], text });
      return 'shared';
    } catch (e) {
      if ((e as Error).name === 'AbortError') return 'cancelled';
    }
  }
  downloadBlob(blob, filename);
  return 'downloaded';
}

function wrap(ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let line = '';
  for (const w of words) {
    const test = line ? line + ' ' + w : w;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = w;
    } else line = test;
  }
  if (line) lines.push(line);
  return lines;
}

export interface CardOpts {
  kicker: string;
  headline: string;
  sub?: string;
  foot?: string;
  ink?: string;
  portrait?: boolean;
}

/** Draw a print-style paper card: paper ground, ink rules, big headline, accent band. */
export function makeShareCard(o: CardOpts): Promise<Blob> {
  const W = 1080;
  const H = o.portrait ? 1350 : 1080;
  const ink = o.ink || INKS.ink;
  const c = document.createElement('canvas');
  c.width = W;
  c.height = H;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = PAPER;
  ctx.fillRect(0, 0, W, H);
  // sparse print grain
  ctx.fillStyle = 'rgba(23,20,14,0.035)';
  let seed = 7;
  const rnd = () => ((seed = (seed * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff);
  for (let i = 0; i < 900; i++) ctx.fillRect(Math.floor(rnd() * W), Math.floor(rnd() * H), 2, 2);
  // margins & top rule
  const M = 78;
  ctx.strokeStyle = ink;
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(M, M);
  ctx.lineTo(W - M, M);
  ctx.stroke();
  // kicker
  ctx.fillStyle = ink;
  ctx.textBaseline = 'alphabetic';
  ctx.font = '700 30px "Space Grotesk", sans-serif';
  ctx.save();
  ctx.letterSpacing = '6px';
  ctx.fillText(o.kicker.toUpperCase(), M, M + 62);
  ctx.restore();
  // brand top right
  ctx.font = '700 30px "Space Grotesk", sans-serif';
  const brand = 'mrsalih';
  ctx.fillText(brand, W - M - ctx.measureText(brand).width, M + 62);
  // headline: fit lines
  const maxW = W - M * 2;
  let size = o.headline.length <= 12 ? 190 : o.headline.length <= 26 ? 132 : 104;
  let lines: string[] = [];
  for (;;) {
    ctx.font = `800 ${size}px "Space Grotesk", sans-serif`;
    lines = wrap(ctx, o.headline, maxW);
    if (lines.length * size * 1.02 <= (H - 430) || size <= 56) break;
    size -= 8;
  }
  const blockH = lines.length * size * 1.04;
  let y = M + 150 + Math.max(0, (H - M - 200 - blockH - M - 150) / 3);
  ctx.fillStyle = ink;
  for (const ln of lines) {
    y += size * 0.86;
    ctx.fillText(ln, M, y);
    y += size * 0.18;
  }
  // sub
  if (o.sub) {
    ctx.font = '400 42px "Newsreader", Georgia, serif';
    ctx.fillStyle = ink;
    const subLines = wrap(ctx, o.sub, maxW);
    let sy = y + size * 0.3;
    for (const s of subLines.slice(0, 3)) { ctx.fillText(s, M, sy); sy += 54; }
  }
  // accent band with foot
  const bandH = 150;
  ctx.fillStyle = ink;
  ctx.fillRect(0, H - bandH, W, bandH);
  ctx.fillStyle = PAPER;
  ctx.font = '800 58px "Space Grotesk", sans-serif';
  const foot = (o.foot || 'mrsalih.top').toUpperCase();
  ctx.save();
  ctx.letterSpacing = '2px';
  ctx.fillText(foot, M, H - bandH / 2 + 20);
  ctx.restore();
  ctx.font = '600 30px "Space Grotesk", sans-serif';
  ctx.globalAlpha = 0.75;
  ctx.fillText('mrsalih.top', W - M - ctx.measureText('mrsalih.top').width, H - bandH / 2 + 12);
  ctx.globalAlpha = 1;
  return new Promise((res) => c.toBlob((b) => res(b as Blob), 'image/png'));
}

export async function waitFonts() {
  try {
    if (document.fonts) {
      await Promise.all([
        (document.fonts as FontFaceSet).load('800 100px "Space Grotesk"'),
        (document.fonts as FontFaceSet).load('400 42px "Newsreader"'),
        (document.fonts as FontFaceSet).load('700 30px "Anton"').catch(() => null),
      ]);
    }
  } catch { /* fonts optional */ }
}
