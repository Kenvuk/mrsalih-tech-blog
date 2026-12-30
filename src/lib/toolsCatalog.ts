export interface ToolMeta { slug: string; href: string; name: string; blurb: string; cat: string; icon: string }
export const TOOL_CATS: { id: string; label: string }[] = [{"id": "all", "label": "All"}, {"id": "images", "label": "Images"}, {"id": "docs", "label": "PDF & documents"}, {"id": "text", "label": "Text & names"}, {"id": "web", "label": "Web & dev"}, {"id": "everyday", "label": "Everyday"}];
export const TOOLS: ToolMeta[] = [
 {
  "slug": "image-compressor",
  "href": "/tools/image-compressor/",
  "name": "Image Compressor",
  "blurb": "Shrink JPG, PNG and WebP to an exact size in KB, or pick a quality. Batch queue and ZIP download.",
  "cat": "images",
  "icon": "compress"
 },
 {
  "slug": "image-converter",
  "href": "/tools/image-converter/",
  "name": "Image Converter",
  "blurb": "Convert JPG to PNG, PNG to JPG, or anything to WebP, keeping transparency where allowed.",
  "cat": "images",
  "icon": "convert"
 },
 {
  "slug": "image-resizer",
  "href": "/tools/image-resizer/",
  "name": "Image Resizer",
  "blurb": "Presets for Instagram, YouTube, Open Graph, passport photos, plus custom width and height.",
  "cat": "images",
  "icon": "resize"
 },
 {
  "slug": "remove-metadata",
  "href": "/tools/remove-metadata/",
  "name": "Remove Photo Metadata",
  "blurb": "See the EXIF, GPS and camera data in a photo, then strip it.",
  "cat": "images",
  "icon": "shield"
 },
 {
  "slug": "color-palette",
  "href": "/tools/color-palette/",
  "name": "Color Palette Extractor",
  "blurb": "Six dominant colours from any image with hex, RGB, HSL and CSS variables.",
  "cat": "images",
  "icon": "droplet"
 },
 {
  "slug": "image-to-pdf",
  "href": "/tools/image-to-pdf/",
  "name": "Images to PDF",
  "blurb": "JPG, PNG and WebP into one PDF: reorder pages, A4, Letter or fit-to-image, margins.",
  "cat": "docs",
  "icon": "imagefile"
 },
 {
  "slug": "pdf-merge-split",
  "href": "/tools/pdf-merge-split/",
  "name": "Merge and Split PDF",
  "blurb": "Join several PDFs into one, or extract page ranges into a PDF or a ZIP of single pages.",
  "cat": "docs",
  "icon": "file"
 },
 {
  "slug": "favicon-generator",
  "href": "/tools/favicon-generator/",
  "name": "Favicon Generator",
  "blurb": "One square image to favicon.ico, PNG icons 16 to 512 px, SVG, a web manifest and the HTML snippet.",
  "cat": "web",
  "icon": "grid"
 },
 {
  "slug": "qr-code-generator",
  "href": "/tools/qr-code-generator/",
  "name": "QR Code Generator",
  "blurb": "A link or text to a QR code: PNG for screens, vector SVG for print, no tracking redirect.",
  "cat": "web",
  "icon": "qr"
 },
 {
  "slug": "json-formatter",
  "href": "/tools/json-formatter/",
  "name": "JSON Formatter",
  "blurb": "Pretty-print, minify, validate and sort JSON keys, with the error line and column shown.",
  "cat": "web",
  "icon": "braces"
 },
 {
  "slug": "base64",
  "href": "/tools/base64/",
  "name": "Base64 Encoder / Decoder",
  "blurb": "UTF-8 safe encode and decode, with a URL-safe alphabet and Arabic and emoji support.",
  "cat": "web",
  "icon": "binary"
 },
 {
  "slug": "password-generator",
  "href": "/tools/password-generator/",
  "name": "Password Generator",
  "blurb": "Random passwords from the browser cryptographic source, with length, symbols and a strength meter.",
  "cat": "everyday",
  "icon": "key"
 },
 {
  "slug": "arabic-tashkeel",
  "href": "/tools/arabic-tashkeel/",
  "name": "Arabic Tashkeel",
  "blurb": "Add tashkeel with a private model in your browser, or strip harakat and tatweel for search.",
  "cat": "text",
  "icon": "arabic"
 },
 {
  "slug": "name-generator",
  "href": "/tools/name-generator/",
  "name": "Name Generator (BG/RU)",
  "blurb": "Decorated Bulgarian and Russian names: flowers, stars, brackets, spacing and a Latin-lookalike style.",
  "cat": "text",
  "icon": "sparkle"
 },
 {
  "slug": "fancy-text",
  "href": "/tools/fancy-text/",
  "name": "Fancy Text Generator",
  "blurb": "25 Unicode text styles for bios and names: bold, script, fraktur, circled, upside down, zalgo.",
  "cat": "text",
  "icon": "star"
 },
 {
  "slug": "word-counter",
  "href": "/tools/word-counter/",
  "name": "Word and Character Counter",
  "blurb": "Words, characters, sentences, reading and speaking time, and repeated keywords as you type.",
  "cat": "text",
  "icon": "count"
 },
 {
  "slug": "case-converter",
  "href": "/tools/case-converter/",
  "name": "Case Converter",
  "blurb": "UPPERCASE, lowercase, Sentence case, Title Case, camelCase, snake_case and kebab-case.",
  "cat": "text",
  "icon": "type"
 },
 {
  "slug": "age-calculator",
  "href": "/tools/age-calculator/",
  "name": "Age Calculator",
  "blurb": "Exact age in years, months and days from a birth date, age on any date and next birthday.",
  "cat": "everyday",
  "icon": "calendar"
 },
 {
  "slug": "text-diff",
  "href": "/tools/text-diff/",
  "name": "Text Diff Checker",
  "blurb": "Compare two texts line by line: additions, removals, both line numbers, ignore whitespace or case.",
  "cat": "text",
  "icon": "diff"
 },
 {
  "slug": "csv-json",
  "href": "/tools/csv-json/",
  "name": "CSV to JSON",
  "blurb": "Convert CSV to JSON and JSON to CSV: delimiter detection, header row, type guessing, preview table.",
  "cat": "web",
  "icon": "table"
 },
 {
  "slug": "qr-scanner",
  "href": "/tools/qr-scanner/",
  "name": "QR Code Scanner",
  "blurb": "Read a QR code from an image or screenshot — drop, pick or paste it. Shown as text before you open anything.",
  "cat": "web",
  "icon": "scan"
 },
 {
  "slug": "invoice-generator",
  "href": "/tools/invoice-generator/",
  "name": "Invoice Generator",
  "blurb": "Fill in your details, items, tax and discount; live totals, preview, print or save as PDF. No account, no watermark.",
  "cat": "everyday",
  "icon": "invoice"
 },
 {
  "slug": "heic-to-jpg",
  "href": "/tools/heic-to-jpg/",
  "name": "HEIC to JPG",
  "blurb": "Convert iPhone HEIC / HEIF photos to JPG in your browser: batch, quality slider, full resolution, no upload.",
  "cat": "images",
  "icon": "heic"
 },
 {
  "slug": "pdf-to-images",
  "href": "/tools/pdf-to-images/",
  "name": "PDF to Images",
  "blurb": "PDF pages to JPG or PNG at 72, 150 or 300 DPI, page ranges, download one or all as a ZIP.",
  "cat": "docs",
  "icon": "pdfimg"
 },
 {
  "slug": "zip-files",
  "href": "/tools/zip-files/",
  "name": "ZIP Files",
  "blurb": "Create a ZIP from several files or extract an archive and download the contents — nothing installed, nothing uploaded.",
  "cat": "web",
  "icon": "zip"
 },
 {
  "slug": "text-to-speech",
  "href": "/tools/text-to-speech/",
  "name": "Text to Speech",
  "blurb": "Let your browser read any text aloud with the voices on your device: language, speed, pitch, pause and resume.",
  "cat": "text",
  "icon": "speak"
 }
];

/** Find a tool by a page pathname like /tools/json-formatter/, /ar/tools/json-formatter/ or /play/word-game/. */
export function toolForPath(pathname: string): ToolMeta | null {
  const clean = pathname.replace(/^\/(ar|fr|ja|bg|ru|es)(?=\/)/, '').replace(/\/$/, '');
  for (const t of TOOLS) {
    const href = t.href.replace(/\/$/, '');
    if (clean === href) return t;
  }
  return null;
}
