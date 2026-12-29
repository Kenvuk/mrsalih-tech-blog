/**
 * Client-side image helpers for /tools/. Everything here runs inside the
 * visitor's browser: no network calls, no uploads, no server.
 */

export const fmtBytes = (n: number): string => {
  if (!isFinite(n) || n < 0) return '';
  if (n < 1024) return n + ' B';
  if (n < 1024 * 1024) return (n / 1024).toFixed(n < 10240 ? 1 : 0) + ' KB';
  return (n / 1024 / 1024).toFixed(2) + ' MB';
};

export type Decoded = ImageBitmap | HTMLImageElement;

export function decodeImage(file: Blob): Promise<Decoded> {
  if (typeof createImageBitmap === 'function') {
    const anyOpts = { imageOrientation: 'from-image' } as ImageBitmapOptions;
    return createImageBitmap(file, anyOpts).catch(() =>
      createImageBitmap(file).catch(() => decodeWithImg(file)),
    );
  }
  return decodeWithImg(file);
}

function decodeWithImg(file: Blob): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => { URL.revokeObjectURL(url); resolve(img); };
    img.onerror = () => { URL.revokeObjectURL(url); reject(new Error('This file could not be decoded as an image.')); };
    img.src = url;
  });
}

export interface CanvasOpts { maxW?: number; maxH?: number; scale?: number; fill?: string; }

/** Draw a decoded image on a new canvas, optionally capped in size / scaled. */
export function toCanvas(src: Decoded, opts: CanvasOpts = {}): HTMLCanvasElement {
  const w0 = (src as ImageBitmap).width;
  const h0 = (src as ImageBitmap).height;
  let w = w0;
  let h = h0;
  if (opts.scale) { w = Math.round(w0 * opts.scale); h = Math.round(h0 * opts.scale); }
  if (opts.maxW && w > opts.maxW) { const r = opts.maxW / w; w = opts.maxW; h = Math.round(h * r); }
  if (opts.maxH && h > opts.maxH) { const r = opts.maxH / h; h = opts.maxH; w = Math.round(w * r); }
  w = Math.max(1, w);
  h = Math.max(1, h);
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d')!;
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  if (opts.fill) { ctx.fillStyle = opts.fill; ctx.fillRect(0, 0, w, h); }
  ctx.drawImage(src as CanvasImageSource, 0, 0, w, h);
  return c;
}

export function downscale(canvas: HTMLCanvasElement, scale: number, fill?: string): HTMLCanvasElement {
  const w = Math.max(1, Math.round(canvas.width * scale));
  const h = Math.max(1, Math.round(canvas.height * scale));
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d')!;
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  if (fill) { ctx.fillStyle = fill; ctx.fillRect(0, 0, w, h); }
  ctx.drawImage(canvas, 0, 0, w, h);
  return c;
}

export function encode(canvas: HTMLCanvasElement, mime: string, quality?: number): Promise<Blob> {
  return new Promise((resolve, reject) => {
    canvas.toBlob((b) => (b ? resolve(b) : reject(new Error('The browser could not encode this image.'))), mime, quality);
  });
}

export interface TargetResult {
  blob: Blob;
  quality: number;
  scale: number;
  width: number;
  height: number;
  missed: boolean;
}

/** Highest quality (JPEG/WebP) that lands under targetBytes; shrink the image if needed. */
export async function compressToTarget(
  canvas: HTMLCanvasElement,
  mime: string,
  targetBytes: number,
  fill?: string,
): Promise<TargetResult> {
  const search = async (c: HTMLCanvasElement) => {
    const top = await encode(c, mime, 0.92);
    if (top.size <= targetBytes) return { blob: top, quality: 0.92 };
    let lo = 0.3;
    let hi = 0.92;
    let best: { blob: Blob; quality: number } | null = null;
    for (let i = 0; i < 5; i++) {
      const mid = (lo + hi) / 2;
      const b = await encode(c, mime, mid);
      if (b.size <= targetBytes) { best = { blob: b, quality: mid }; lo = mid; } else { hi = mid; }
    }
    return best;
  };

  let scale = 1;
  let c = canvas;
  for (let step = 0; step < 4; step++) {
    const hit = await search(c);
    if (hit) return { blob: hit.blob, quality: hit.quality, scale, width: c.width, height: c.height, missed: false };
    scale *= 0.8;
    c = downscale(canvas, scale, fill);
  }
  const blob = await encode(c, mime, 0.25);
  return { blob, quality: 0.25, scale, width: c.width, height: c.height, missed: blob.size > targetBytes };
}

export function mimeFor(name: string, fallback = 'image/jpeg'): string {
  const n = name.toLowerCase();
  if (n.endsWith('.png')) return 'image/png';
  if (n.endsWith('.webp')) return 'image/webp';
  if (n.endsWith('.jpg') || n.endsWith('.jpeg')) return 'image/jpeg';
  if (n.endsWith('.avif')) return 'image/avif';
  if (n.endsWith('.gif')) return 'image/gif';
  return fallback;
}

export function extFor(mime: string): string {
  if (mime === 'image/png') return 'png';
  if (mime === 'image/webp') return 'webp';
  return 'jpg';
}

export function baseName(name: string): string {
  return name.replace(/\.[^.]+$/, '') || 'image';
}

export function downloadBlob(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 30000);
}

/* ── minimal ZIP writer (stored entries, no compression) ─────────────────── */

const CRC_TABLE = (() => {
  const t = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    t[n] = c >>> 0;
  }
  return t;
})();

export function crc32(u8: Uint8Array): number {
  let c = 0xffffffff;
  for (let i = 0; i < u8.length; i++) c = CRC_TABLE[(c ^ u8[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

export async function zipStore(entries: { name: string; blob: Blob }[]): Promise<Blob> {
  const enc = new TextEncoder();
  const parts: Uint8Array[] = [];
  const central: Uint8Array[] = [];
  let offset = 0;
  for (const e of entries) {
    const data = new Uint8Array(await e.blob.arrayBuffer());
    const name = enc.encode(e.name);
    const crc = crc32(data);
    const local = new Uint8Array(30 + name.length);
    const dv = new DataView(local.buffer);
    dv.setUint32(0, 0x04034b50, true);
    dv.setUint16(4, 20, true);
    dv.setUint32(14, crc, true);
    dv.setUint32(18, data.length, true);
    dv.setUint32(22, data.length, true);
    dv.setUint16(26, name.length, true);
    local.set(name, 30);
    parts.push(local, data);
    const cd = new Uint8Array(46 + name.length);
    const cv = new DataView(cd.buffer);
    cv.setUint32(0, 0x02014b50, true);
    cv.setUint16(4, 20, true);
    cv.setUint16(6, 20, true);
    cv.setUint32(16, crc, true);
    cv.setUint32(20, data.length, true);
    cv.setUint32(24, data.length, true);
    cv.setUint16(28, name.length, true);
    cv.setUint32(42, offset, true);
    cd.set(name, 46);
    central.push(cd);
    offset += local.length + data.length;
  }
  const cdSize = central.reduce((a, b) => a + b.length, 0);
  const end = new Uint8Array(22);
  const ev = new DataView(end.buffer);
  ev.setUint32(0, 0x06054b50, true);
  ev.setUint16(8, entries.length, true);
  ev.setUint16(10, entries.length, true);
  ev.setUint32(12, cdSize, true);
  ev.setUint32(16, offset, true);
  return new Blob([...parts, ...central, end], { type: 'application/zip' });
}

/* ── metadata reading & lossless stripping ───────────────────────────────── */

export interface ExifInfo {
  make?: string;
  model?: string;
  software?: string;
  dateTime?: string;
  orientation?: number;
  gps?: boolean;
}

export interface MetaReport {
  format: 'JPEG' | 'PNG' | 'WebP' | 'other';
  blocks: string[];
  exif: ExifInfo | null;
}

function parseTiff(dv: DataView, base: number): ExifInfo {
  const info: ExifInfo = {};
  const le = dv.getUint16(base) === 0x4949;
  const g16 = (o: number) => dv.getUint16(o, le);
  const g32 = (o: number) => dv.getUint32(o, le);
  if (g16(base + 2) !== 42) return info;
  const readStr = (type: number, count: number, valOff: number) => {
    if (type !== 2) return undefined;
    const p = count > 4 ? base + g32(valOff) : valOff;
    let s = '';
    for (let i = 0; i < count - 1 && p + i < dv.byteLength; i++) {
      const c = dv.getUint8(p + i);
      if (c >= 32 && c < 127) s += String.fromCharCode(c);
    }
    return s.trim() || undefined;
  };
  const ifd0 = base + g32(base + 4);
  const n = g16(ifd0);
  let gpsPtr = 0;
  for (let i = 0; i < n; i++) {
    const e = ifd0 + 2 + i * 12;
    const id = g16(e);
    const type = g16(e + 2);
    const count = g32(e + 4);
    const valOff = e + 8;
    if (id === 0x010f) info.make = readStr(type, count, valOff);
    else if (id === 0x0110) info.model = readStr(type, count, valOff);
    else if (id === 0x0131) info.software = readStr(type, count, valOff);
    else if (id === 0x0132) info.dateTime = readStr(type, count, valOff);
    else if (id === 0x0112) info.orientation = g16(valOff);
    else if (id === 0x8825) gpsPtr = base + g32(valOff);
  }
  if (gpsPtr > 0 && gpsPtr + 2 < dv.byteLength) {
    const gn = g16(gpsPtr);
    info.gps = gn > 0;
  }
  return info;
}

function jpegExif(u8: Uint8Array, dv: DataView): ExifInfo | null {
  if (u8[0] !== 0xff || u8[1] !== 0xd8) return null;
  let off = 2;
  while (off + 4 <= u8.length) {
    if (u8[off] !== 0xff) break;
    const m = u8[off + 1];
    if (m === 0xda) break;
    const len = dv.getUint16(off + 2);
    if (len < 2) break;
    if (m === 0xe1 && off + 10 <= u8.length) {
      const sig = String.fromCharCode(u8[off + 4], u8[off + 5], u8[off + 6], u8[off + 7]);
      if (sig === 'Exif') return parseTiff(dv, off + 10);
    }
    off += 2 + len;
  }
  return null;
}

function chunkTag(b: Uint8Array, o: number, n: number): string {
  let s = '';
  for (let i = 0; i < n; i++) s += String.fromCharCode(b[o + i]);
  return s;
}

export function inspectMetadata(buf: ArrayBuffer, name = ''): MetaReport {
  const u8 = new Uint8Array(buf);
  const dv = new DataView(buf);
  const lower = name.toLowerCase();

  if (u8[0] === 0xff && u8[1] === 0xd8) {
    const blocks: string[] = [];
    const exif = jpegExif(u8, dv);
    let off = 2;
    while (off + 4 <= u8.length) {
      if (u8[off] !== 0xff) break;
      const m = u8[off + 1];
      if (m === 0xda) break;
      const len = dv.getUint16(off + 2);
      if (len < 2) break;
      if (m === 0xe1 && chunkTag(u8, off + 4, 4) === 'http') blocks.push('XMP');
      else if (m === 0xe1) blocks.push('EXIF');
      else if (m === 0xe2 && chunkTag(u8, off + 4, 4) === 'ICC_') blocks.push('ICC colour profile');
      else if (m === 0xed) blocks.push('IPTC / Photoshop');
      else if (m === 0xfe) blocks.push('Comment');
      else if (m >= 0xe3 && m <= 0xef) blocks.push('APP' + (m - 0xe0));
      off += 2 + len;
    }
    return { format: 'JPEG', blocks: Array.from(new Set(blocks)), exif };
  }
  if (u8[0] === 0x89 && chunkTag(u8, 1, 3) === 'PNG') {
    const blocks: string[] = [];
    let off = 8;
    while (off + 12 <= u8.length) {
      const len = dv.getUint32(off);
      const type = chunkTag(u8, off + 4, 4);
      if (['tEXt', 'zTXt', 'iTXt', 'eXIf', 'tIME', 'pHYs', 'gAMA', 'cHRM', 'sRGB', 'iCCP', 'bKGD'].includes(type) && type !== 'pHYs') blocks.push(type);
      off += 12 + len;
    }
    return { format: 'PNG', blocks: Array.from(new Set(blocks)), exif: null };
  }
  if (chunkTag(u8, 0, 4) === 'RIFF' && chunkTag(u8, 8, 4) === 'WEBP') {
    const blocks: string[] = [];
    let off = 12;
    while (off + 8 <= u8.length) {
      const tag = chunkTag(u8, off, 4);
      const len = dv.getUint32(off + 4, true);
      if (tag === 'EXIF') blocks.push('EXIF');
      else if (tag === 'XMP ') blocks.push('XMP');
      else if (tag === 'ICCP') blocks.push('ICC colour profile');
      off += 8 + len + (len % 2);
    }
    return { format: 'WebP', blocks: Array.from(new Set(blocks)), exif: null };
  }
  if (lower.endsWith('.avif') || lower.endsWith('.heic') || lower.endsWith('.heif') || chunkTag(u8, 4, 4) === 'ftyp') {
    return { format: 'other', blocks: ['container metadata (EXIF / XMP boxes)'], exif: null };
  }
  return { format: 'other', blocks: [], exif: null };
}

export interface StripResult {
  out: ArrayBuffer;
  removed: string[];
  orientation: number;
  lossless: boolean;
}

/**
 * Remove metadata without re-encoding pixels where the format allows it.
 * For JPEGs with a rotation tag the caller should re-encode instead so the
 * photo keeps its upright orientation.
 */
export function stripMetadata(buf: ArrayBuffer): StripResult {
  const u8 = new Uint8Array(buf);
  const dv = new DataView(buf);
  const removed: string[] = [];

  if (u8[0] === 0xff && u8[1] === 0xd8) {
    const exif = jpegExif(u8, dv);
    const orientation = exif?.orientation || 1;
    const parts: Uint8Array[] = [u8.subarray(0, 2)];
    let off = 2;
    let scanStart = -1;
    while (off + 4 <= u8.length) {
      if (u8[off] !== 0xff) break;
      const m = u8[off + 1];
      if (m === 0xda) { scanStart = off; break; }
      const len = dv.getUint16(off + 2);
      if (len < 2) break;
      const seg = u8.subarray(off, off + 2 + len);
      const isApp = m >= 0xe0 && m <= 0xef;
      const isCom = m === 0xfe;
      const isIcc = m === 0xe2 && chunkTag(u8, off + 4, 4) === 'ICC_';
      const keep = !isCom && (!isApp || m === 0xe0 || isIcc);
      if (keep) parts.push(seg);
      else {
        if (m === 0xe1 && chunkTag(u8, off + 4, 4) === 'http') removed.push('XMP');
        else if (m === 0xe1) removed.push('EXIF');
        else if (m === 0xed) removed.push('IPTC / Photoshop');
        else if (m === 0xfe) removed.push('Comment');
        else if (m >= 0xe2 && m <= 0xef) removed.push('APP' + (m - 0xe0) + ' block');
      }
      off += 2 + len;
    }
    if (scanStart < 0) throw new Error('JPEG scan data not found');
    parts.push(u8.subarray(scanStart));
    const total = parts.reduce((a, b) => a + b.length, 0);
    const out = new Uint8Array(total);
    let p = 0;
    for (const part of parts) { out.set(part, p); p += part.length; }
    return { out: out.buffer, removed: Array.from(new Set(removed)), orientation, lossless: orientation === 1 };
  }

  if (u8[0] === 0x89 && chunkTag(u8, 1, 3) === 'PNG') {
    const drop = new Set(['tEXt', 'zTXt', 'iTXt', 'eXIf', 'tIME']);
    const parts: Uint8Array[] = [u8.subarray(0, 8)];
    let off = 8;
    while (off + 12 <= u8.length) {
      const len = dv.getUint32(off);
      const type = chunkTag(u8, off + 4, 4);
      if (type === 'IEND') { parts.push(u8.subarray(off)); off = u8.length; break; }
      if (!drop.has(type)) parts.push(u8.subarray(off, off + 12 + len));
      else removed.push(type);
      off += 12 + len;
    }
    const total = parts.reduce((a, b) => a + b.length, 0);
    const out = new Uint8Array(total);
    let p = 0;
    for (const part of parts) { out.set(part, p); p += part.length; }
    return { out: out.buffer, removed: Array.from(new Set(removed)), orientation: 1, lossless: true };
  }

  if (chunkTag(u8, 0, 4) === 'RIFF' && chunkTag(u8, 8, 4) === 'WEBP') {
    const parts: Uint8Array[] = [u8.subarray(0, 12)];
    let off = 12;
    while (off + 8 <= u8.length) {
      const tag = chunkTag(u8, off, 4);
      const len = dv.getUint32(off + 4, true);
      const size = 8 + len + (len % 2);
      if (tag === 'EXIF' || tag === 'XMP ') { removed.push(tag.trim()); off += size; continue; }
      let chunk = u8.subarray(off, Math.min(u8.length, off + size));
      if (tag === 'VP8X' && len >= 1) {
        const copy = new Uint8Array(chunk);
        copy[8] = copy[8] & ~(0x08 | 0x04); // clear EXIF & XMP flags
        chunk = copy;
      }
      parts.push(chunk);
      off += size;
    }
    const total = parts.reduce((a, b) => a + b.length, 0);
    const out = new Uint8Array(total);
    let p = 0;
    for (const part of parts) { out.set(part, p); p += part.length; }
    new DataView(out.buffer).setUint32(4, out.length - 8, true); // RIFF size
    return { out: out.buffer, removed: Array.from(new Set(removed)), orientation: 1, lossless: true };
  }

  throw new Error('Unsupported format for lossless stripping.');
}
