---
title: "Static sites are faster than your app, and that is fine"
description: "Why a build step beats a server for publishing, and where the trade-off actually bites."
pubDate: 2026-12-02
category: "Web"
tags: ["Astro", "Performance", "Cloudflare"]
heroImage: "/images/articles/static-sites-are-faster-than-you-think.jpg"
heroAlt: "Diagram of a static site build pipeline"
author: "Mr Salih"
generator: human
---

Serving a pre-rendered HTML file is hard to beat. There is no query, no render, no cache
miss on a database. The CDN hands over bytes it already has.

## The honest trade-off

Static generation is not free — it moves cost from request time to build time. That is a
good trade for a publication:

- Content changes a few times a day, not a few thousand times a second.
- Every page can be cached at the edge indefinitely.
- There is no server to keep patched, no runtime to exploit.

It is a bad trade for dashboards and anything personalised per request.

## What it costs

For a site of this size, the answer is nothing. Build minutes and bandwidth stay inside
free tiers, and the output is a folder of files that any host can serve.
