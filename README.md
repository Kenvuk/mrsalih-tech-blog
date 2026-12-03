# mrsalih-tech-blog
Tech, AI and digital trends publication

---

A static technology publication built with **Astro 5**, hosted on **Cloudflare
Pages**, edited through **Pages CMS**, and designed to accept articles from an
automated pipeline without the two ever overwriting each other.

## Stack

| Layer | Choice |
|---|---|
| Framework | Astro 5 (content collections, zero JS by default) |
| Hosting | Cloudflare Pages |
| Content | Markdown + a Zod-validated schema |
| CMS | Pages CMS (`.pages.yml`) |
| Search | Build-time JSON index, client-side |
| Automation | n8n (separate workflow, not in this repo) |

## Local development

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # static output in dist/
npm run preview  # serve the build
```

Node 22+ is required.

## Project layout

```
astro.config.mjs          site URL, sitemap integration
.pages.yml                Pages CMS schema — must mirror the Zod schema
public/                   robots.txt, favicon, images
src/content.config.ts     Zod schema — the contract for every writer
src/content/blog/         articles as Markdown
src/layouts/Base.astro    head, SEO/JSON-LD, header, footer, design tokens
src/components/           shared UI
src/pages/                routes
```

## Writing an article

Create `src/content/blog/YYYY-MM-DD-slug.md`:

```yaml
---
title: "Article title"                    # max 120 chars
description: "One or two sentences."      # max 200 chars
pubDate: 2026-12-03
category: "AI"
tags: ["AI agents", "Automation"]
heroImage: "/images/slug.svg"
heroAlt: "Description of the image"
author: "Salih Howto"
generator: human                          # human | n8n
sources:                                  # required for automated articles
  - title: "Source name"
    url: "https://example.com/article"
topicKey: "stable-kebab-identifier"       # duplicate prevention
---
```

Or use Pages CMS in the browser — it writes the same file.

**Malformed frontmatter fails the build** rather than publishing broken markup.

## Two rules that matter

1. **`.pages.yml` and `src/content.config.ts` must agree.** A field present in the
   schema but missing from `.pages.yml` is silently dropped when a human saves in
   the CMS. Check parity before changing either.
2. **Dates are UTC.** `2026-12-03` parses as UTC midnight; display formatting uses
   `timeZone: 'UTC'` so the printed date matches the written date.

## Deployment

Cloudflare Pages, connected to this repository:

- Build command: `npm run build`
- Output directory: `dist`
- Node version: 22

Every push to `main` deploys. Nothing is deployed from any other branch.

## License

Content © the author. Site code is available for reference.
