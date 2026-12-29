---
title: "A favicon is seven files now. What to ship so your tab icon stops looking broken"
description: "Browsers, iPhones and Android home screens each want a different icon file. Why a single favicon.ico is not enough any more, and how to generate the whole set from one image."
pubDate: 2026-12-28
category: "Web"
tags: ["Favicon", "Web Design", "ICO", "Manifest", "Tools"]
heroImage: "/images/articles/favicon-set-what-to-ship.jpg"
heroAlt: "A small square tile icon enlarged into a row of progressively bigger tiles, with FAVICON printed on the band."
author: "Mr Salih"
generator: human
tldr:
  - "Favicon.ico covers old clients; PNG icons at 16, 32, 48, 180, 192 and 512 cover browsers, iOS and Android."
  - "A web manifest with the 192 and 512 icons makes Android home screen shortcuts work."
  - "Design for 16 pixels: bold shapes survive, text and gradients turn to mud."
  - "Browsers cache favicons hard; hard reload or a new tab to see a replacement."
faq:
  - q: "What files does a complete favicon set contain?"
    a: "At minimum favicon.ico (16, 32 and 48 pixel images inside), PNG files at 16, 32 and 48 pixels, a 180 pixel apple-touch-icon, plus 192 and 512 pixel icons and a site.webmanifest that references them. An SVG that embeds the PNG helps crisp rendering."
  - q: "How do I generate all of them from one logo?"
    a: "Use the favicon generator: drop a square image of 512 pixels or more, choose crop or pad, and download the ZIP. It contains the ICO, every PNG size, the SVG, the manifest and the head snippet to paste into your HTML."
  - q: "Why is my favicon still the old one?"
    a: "Browsers cache favicons aggressively. After replacing files, hard reload (Ctrl+Shift+R) or open a private window; some browsers only refresh after a full restart."
  - q: "Does the favicon affect SEO?"
    a: "Not rankings directly, but Google shows the site icon next to results in mobile search and in tabs. A clear icon and a matching manifest make a site look maintained, which helps click-through."
---

Right-click any big site and you will find seven or eight icon files, not one. That is not bloat for its own sake: each device asks for a different size and shape, and a site that only ships favicon.ico ends up with a stretched icon on an iPhone home screen and a blank tile on Android. The [favicon generator](/tools/favicon-generator/) builds the whole set from one square image.

## The set, and who reads what

- **favicon.ico** with 16, 32 and 48 pixel images inside. Older browsers and Windows shortcuts still ask for it.
- **PNG icons at 16, 32 and 48** linked with `<link rel="icon">`. Modern browsers prefer these.
- **apple-touch-icon.png at 180 pixels.** iPhone and iPad home screen shortcut, shown as-is with no transparency.
- **192 and 512 pixel PNG icons plus site.webmanifest.** Android's install prompt and home screen icon come from the manifest.
- **favicon.svg.** A vector wrapper around the crisp icon; browsers that support favicons as SVG pick it first.

## Design for the smallest size

The 16 pixel icon is the one people actually see most, sitting in a tab with fifteen neighbours. Bold shapes win: a thick letter, a simple two-colour logo, a solid tile. Hairlines and small text vanish. Use the preview strip in the generator to check how your artwork looks shrunk to 16 and 32 pixels before you commit.

## Wiring it up

Paste the head snippet on every page and put the files in the root folder of the site. The snippet points to `/favicon.ico`, the PNGs, the Apple touch icon and `/site.webmanifest`. The manifest is JSON: name, short name, the 192 and 512 icons, theme colour and background colour.

Then remember the cache. Browsers keep icons for hours; a hard refresh or a private window is the only honest way to check your change.

## Why generate in the browser

A favicon generator reads one image and runs the resizing for seven sizes, so the work happens in a fraction of a second on a canvas. Nothing, including an unreleased logo, needs to leave your computer, and the ICO and ZIP are constructed by code right there in the page. If your source image needs resizing to a square first, the [image resizer](/tools/image-resizer/) does that; the [compressor](/tools/image-compressor/) keeps the final PNGs light.
