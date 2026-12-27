// Generates public/og-default.png (1200x630) — the social card for the site.
// Run from the site root:  node tools/make-og.mjs
import sharp from 'sharp';
import { writeFileSync } from 'node:fs';

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#0d0a1a"/><stop offset="1" stop-color="#04030a"/>
    </linearGradient>
    <radialGradient id="ga" cx="50%" cy="50%" r="50%">
      <stop offset="0" stop-color="#c8ff3d" stop-opacity="0.42"/><stop offset="1" stop-color="#c8ff3d" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="gb" cx="50%" cy="50%" r="50%">
      <stop offset="0" stop-color="#46e6ff" stop-opacity="0.36"/><stop offset="1" stop-color="#46e6ff" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="gc" cx="50%" cy="50%" r="50%">
      <stop offset="0" stop-color="#ff4d9d" stop-opacity="0.34"/><stop offset="1" stop-color="#ff4d9d" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ln" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#c8ff3d"/><stop offset="1" stop-color="#46e6ff"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#bg)"/>
  <circle cx="1060" cy="120" r="330" fill="url(#gb)"/>
  <circle cx="120" cy="560" r="330" fill="url(#ga)"/>
  <circle cx="760" cy="620" r="280" fill="url(#gc)"/>
  <g stroke="#c8ff3d" fill="none" opacity="0.55">
    <ellipse cx="930" cy="300" rx="210" ry="120" stroke-width="1.5" transform="rotate(-18 930 300)"/>
    <ellipse cx="930" cy="300" rx="150" ry="86" stroke-width="1.5" transform="rotate(-18 930 300)"/>
    <ellipse cx="930" cy="300" rx="90" ry="52" stroke="#46e6ff" stroke-width="1.5" transform="rotate(-18 930 300)"/>
  </g>
  <circle cx="930" cy="300" r="9" fill="#c8ff3d"/>
  <rect x="56" y="50" width="168" height="30" rx="6" fill="#c8ff3d" transform="rotate(-2 140 65)"/>
  <text x="70" y="72" font-family="Space Grotesk" font-size="15" font-weight="700" fill="#07060c" letter-spacing="1.6" transform="rotate(-2 140 65)">INDEPENDENT</text>
  <text x="56" y="210" font-family="Space Grotesk" font-size="86" font-weight="700" fill="#f5f3ff" letter-spacing="-4">AI. Relationships.</text>
  <text x="56" y="300" font-family="Space Grotesk" font-size="86" font-weight="700" fill="#c8ff3d" letter-spacing="-4">Technology.</text>
  <text x="58" y="360" font-family="Newsreader" font-style="italic" font-size="30" fill="#a9a3c4">Sourced, human-reviewed reporting — no paywall, no trackers.</text>
  <rect x="56" y="540" width="340" height="3" fill="url(#ln)"/>
  <text x="56" y="582" font-family="Space Grotesk" font-size="26" font-weight="700" fill="#f5f3ff">mrsalih<tspan fill="#a9a3c4" font-weight="400">.top</tspan></text>
  <circle cx="318" cy="573" r="5" fill="#ff4d9d"/>
</svg>`;

await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toFile('public/og-default.png');
console.log('wrote public/og-default.png');
