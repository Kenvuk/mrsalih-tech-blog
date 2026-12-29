/**
 * Arabic diacritization (tashkeel) that runs in the browser.
 * Ported from ichkil-js (MIT) — model ichkil/ichkil v0.3.0 (MIT), ONNX opset 17.
 * Inference runs on onnxruntime-web (wasm, single thread). Nothing leaves the device.
 */
import * as ort from 'onnxruntime-web/wasm';

const MODEL_URL = '/models/ichkil/model.onnx';
const CONFIG_URL = '/models/ichkil/config.json';
const EXPECTED_SHA256 = '9779e1aca89cebc77a9b92037b7d700c422cdf6c3774d4883f4652f641f3f705';
const CACHE_NAME = 'ichkil-model-v030';

const AR_LETTER_RE = /[\u0621-\u063A\u0641-\u064A]/;
const AR_DIACRITIC_RE = /[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED]/g;
const TATWEEL = '\u0640';
const LABEL_TO_COMBO = [
  '', '', // 0 non-letter, 1 letter carries no diacritic
  '\u064E', // fatha
  '\u064F', // damma
  '\u0650', // kasra
  '\u0652', // sukun
  '\u0651', // shadda
  '\u0651\u064E', // shadda + fatha
  '\u0651\u064F', // shadda + damma
  '\u0651\u0650', // shadda + kasra
  '\u064B', // fathatan
  '\u064C', // dammatan
  '\u064D', // kasratan
  '\u0651\u064B',
  '\u0651\u064C',
  '\u0651\u064D',
];
const CHAR_MAP: Record<string, string> = {
  '\u0671': '\u0627',
  '\u06CC': '\u064A',
  '\u06A9': '\u0643',
  '\u06C1': '\u0647',
  '\u00A0': ' ',
};

function isLetter(ch: string): boolean {
  return ch.length === 1 && AR_LETTER_RE.test(ch);
}
function normalizeText(text: string): string {
  let s = String(text).normalize('NFC');
  s = Array.from(s, (c) => CHAR_MAP[c] ?? c).join('');
  s = s.replace(/[\u200B-\u200F\uFEFF]/g, '');
  return s.replace(/\s+/g, ' ').trim();
}
function stripDiacritics(text: string): string {
  return normalizeText(text).replace(AR_DIACRITIC_RE, '').split(TATWEEL).join('');
}

export interface Diacritizer {
  session: ort.InferenceSession;
  sym2id: Record<string, number>;
  unkId: number;
  numTags: number;
}

let singleton: Promise<Diacritizer> | null = null;

export type Progress = (phase: 'config' | 'download' | 'verify' | 'load', loaded: number, total: number) => void;

async function fetchModel(onProgress?: Progress): Promise<ArrayBuffer> {
  let buf: ArrayBuffer | null = null;
  if (typeof caches !== 'undefined') {
    try {
      const cache = await caches.open(CACHE_NAME);
      const hit = await cache.match(MODEL_URL);
      if (hit) {
        buf = await hit.arrayBuffer();
        onProgress?.('download', buf.byteLength, buf.byteLength);
      }
    } catch { /* cache unavailable */ }
  }
  if (!buf) {
    const res = await fetch(MODEL_URL);
    if (!res.ok) throw new Error(`Model download failed: HTTP ${res.status}`);
    const total = Number(res.headers.get('content-length')) || 22284311;
    if (!res.body) {
      buf = await res.arrayBuffer();
      onProgress?.('download', buf.byteLength, buf.byteLength);
    } else {
      const reader = res.body.getReader();
      const chunks: Uint8Array[] = [];
      let loaded = 0;
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        if (value) { chunks.push(value); loaded += value.length; onProgress?.('download', loaded, total); }
      }
      const all = new Uint8Array(loaded);
      let off = 0;
      for (const c of chunks) { all.set(c, off); off += c.length; }
      buf = all.buffer;
    }
    if (typeof caches !== 'undefined') {
      try {
        const cache = await caches.open(CACHE_NAME);
        await cache.put(MODEL_URL, new Response(buf.slice(0)));
      } catch { /* storage full or blocked: model still works for this visit */ }
    }
  }
  if (!buf || buf.byteLength < 1_000_000) throw new Error('Model file is incomplete.');
  onProgress?.('verify', 0, 0);
  const digest = await crypto.subtle.digest('SHA-256', buf);
  const hex = Array.from(new Uint8Array(digest)).map((b) => b.toString(16).padStart(2, '0')).join('');
  if (hex !== EXPECTED_SHA256) throw new Error('Model checksum mismatch — download was corrupted. Reload to retry.');
  return buf;
}

export function loadDiacritizer(onProgress?: Progress): Promise<Diacritizer> {
  if (singleton) return singleton;
  singleton = (async () => {
    onProgress?.('config', 0, 0);
    const cfgRes = await fetch(CONFIG_URL);
    if (!cfgRes.ok) throw new Error('Model config missing');
    const cfg = await cfgRes.json();
    const model = await fetchModel(onProgress);
    onProgress?.('load', 0, 0);
    const anyOrt = ort as unknown as { env: { wasm: { wasmPaths: string; numThreads: number; proxy: boolean } } };
    anyOrt.env.wasm.wasmPaths = '/ort/';
    anyOrt.env.wasm.numThreads = 1;
    anyOrt.env.wasm.proxy = false;
    const session = await ort.InferenceSession.create(model, {
      executionProviders: ['wasm'],
      graphOptimizationLevel: 'all',
    } as never);
    return {
      session,
      sym2id: cfg.sym2id as Record<string, number>,
      unkId: (cfg.sym2id && cfg.sym2id['<unk>']) ?? 1,
      numTags: Number(cfg.num_tags) || 16,
    };
  })();
  singleton.catch(() => { singleton = null; });
  return singleton;
}

const MAX_CHUNK = 700;

/** Add tashkeel to Arabic text. Preserves paragraph breaks. */
export async function diacritizeText(
  text: string,
  d: Diacritizer,
  onChunk?: (done: number, total: number) => void,
): Promise<string> {
  const paragraphs = String(text).split(/\r?\n/);
  const jobs: string[] = [];
  const map: { p: number; parts: string[] }[] = [];
  for (let p = 0; p < paragraphs.length; p++) {
    const base = stripDiacritics(paragraphs[p]);
    const parts: string[] = [];
    let i = 0;
    while (i < base.length) {
      let end = Math.min(base.length, i + MAX_CHUNK);
      if (end < base.length) {
        const sp = base.lastIndexOf(' ', end);
        if (sp > i) end = sp + 1;
      }
      const chunk = base.slice(i, end);
      parts.push(chunk);
      jobs.push(chunk);
      i = end;
    }
    map.push({ p, parts });
  }
  let done = 0;
  const results: string[] = [];
  for (const chunk of jobs) {
    results.push(await predictChunk(chunk, d));
    done += 1;
    onChunk?.(done, jobs.length);
  }
  const out: string[] = [];
  let k = 0;
  for (let p = 0; p < paragraphs.length; p++) {
    const entry = map[p];
    if (!entry.parts.length) { out.push(paragraphs[p].trim()); continue; }
    let s = '';
    for (let j = 0; j < entry.parts.length; j++) s += results[k++];
    out.push(s);
  }
  return out.join('\n');
}

async function predictChunk(base: string, d: Diacritizer): Promise<string> {
  if (!base) return base;
  const chars = Array.from(base);
  const ids = new BigInt64Array(chars.length);
  for (let i = 0; i < chars.length; i++) ids[i] = BigInt(Object.hasOwn(d.sym2id, chars[i]) ? d.sym2id[chars[i]] : d.unkId);
  const tensor = new ort.Tensor('int64', ids, [1, chars.length]);
  const results = await d.session.run({ input_ids: tensor });
  const logits = results['logits'] ?? results[Object.keys(results)[0]];
  const data = logits.data as Float32Array;
  const num = d.numTags;
  let out = '';
  for (let i = 0; i < chars.length; i++) {
    const ch = chars[i];
    if (isLetter(ch)) {
      const off = i * num;
      let best = 0;
      let bestV = -Infinity;
      for (let k = 0; k < num; k++) {
        const v = data[off + k];
        if (v > bestV) { bestV = v; best = k; }
      }
      out += ch + (LABEL_TO_COMBO[best] ?? '');
    } else {
      out += ch;
    }
  }
  return out;
}
