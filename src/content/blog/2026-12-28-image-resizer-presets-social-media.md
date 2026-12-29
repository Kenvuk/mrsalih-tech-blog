---
title: "The image sizes Instagram, YouTube and forms actually ask for"
description: "Every platform wants a different number of pixels. A plain table of the sizes that matter, when to crop, when to pad, and why the tiny differences break uploads."
pubDate: 2026-12-28
category: "Web"
tags: ["Image Resize", "Instagram", "YouTube", "Social Media", "Tools"]
heroImage: "/images/articles/image-resizer-presets-social-media.jpg"
heroAlt: "A large square photo being trimmed down to smaller framed prints of different shapes, with RESIZE on the band."
author: "Mr Salih"
generator: human
tldr:
  - "A square post is 1080x1080, a story or TikTok is 1080x1920, a YouTube thumbnail is 1280x720."
  - "Cover crops the overflow so nothing is left empty; contain pads the photo and never cuts anything."
  - "A 35x45 mm passport photo at 300 dpi is 413x531 pixels."
  - "Upload portals often also enforce a KB limit: resize first, then compress."
faq:
  - q: "What size is an Instagram post?"
    a: "A square feed post is 1080 by 1080 pixels. Portrait posts are 1080 by 1350 and stories or Reels are 1080 by 1920. Instagram scales whatever you give it, but starting at these sizes keeps the picture sharp and avoids unexpected crops."
  - q: "What size is a YouTube thumbnail?"
    a: "1280 by 720 pixels, 16:9, and under 2 MB. The resizer's YouTube thumbnail preset sets the pixels; run the result through the image compressor if the file is heavier than 2 MB."
  - q: "Should I crop or pad when resizing?"
    a: "Crop (Cover) when the subject fills the frame and the platform shows the whole rectangle. Pad (Contain) when cutting anything off would be wrong, for example a document scan or a group photo. Padding adds a background colour around the image."
  - q: "Why did my passport photo get rejected?"
    a: "Usually for a size mix-up: forms in millimetres (35 by 45 mm) need 413 by 531 pixels at 300 dpi, or they ask for a KB range. Resize to the pixels first, then compress under the KB limit."
---

Most upload boxes and platforms never tell you the number until they reject the file. Here are the ones that come up again and again, and how to reach them in a few seconds with the [image resizer](/tools/image-resizer/).

## The short table

| Where | Pixels |
|---|---|
| Instagram square post | 1080 × 1080 |
| Instagram portrait post | 1080 × 1350 |
| Instagram story / Reels / TikTok | 1080 × 1920 |
| YouTube thumbnail | 1280 × 720 (under 2 MB) |
| Open Graph / X link card | 1200 × 630 |
| X header | 1500 × 500 |
| Facebook cover | 820 × 312 |
| LinkedIn banner | 1584 × 396 |
| Passport photo 35×45 mm at 300 dpi | 413 × 531 |
| HD wallpaper | 1920 × 1080 |

## Crop or pad

Two numbers are rarely the same shape as your photo. When a platform must show the whole rectangle, the photo has to fill it: that is **Cover**, which scales the picture until it covers the frame and trims the surplus from the longer side. When nothing may be lost, **Contain** fits the whole picture inside and fills the leftover strips with a colour you choose, white by default.

A portrait photo thrown into a square crop loses the top or bottom; a landscape photo in a square loses its sides. Look at the preview before you download.

## The KB limit after the pixel limit

A resized image can still be too heavy. A 1080 pixel square JPEG from a recent phone is often 400 to 900 KB, while some portals cap uploads at 200 KB. Resize first, then run the output through the [image compressor](/tools/image-compressor/) with the KB target the form states. Doing it in that order keeps more detail than compressing first.

## Why resizing in the browser

Resizing is just drawing the decoded picture onto a canvas of the target size and encoding it again. That runs in milliseconds on your own device, needs no upload, and private photos never leave the machine. If you also need a different file format, the [converter](/tools/image-converter/) handles that; if the photo came from a phone, strip its location with the [metadata remover](/tools/remove-metadata/) before sharing.
