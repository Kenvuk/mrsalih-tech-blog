---
title: "JPG, PNG or WebP: what actually changes when you convert a photo"
description: "Converting between JPG, PNG and WebP is easy; knowing which one to pick is the useful part. A plain guide to loss, transparency, text and when each format wins."
pubDate: 2026-12-28
category: "Web"
tags: ["Image Conversion", "JPG", "PNG", "WebP", "Tools"]
heroImage: "/images/articles/jpg-png-webp-which-format-when.jpg"
heroAlt: "Three picture frames passing through a turning door and coming out in different shapes, with CONVERT on the band."
author: "Mr Salih"
generator: human
tldr:
  - "JPEG is small and lossy, PNG is lossless with transparency, WebP is usually smaller than both while keeping transparency."
  - "Converting a JPEG to PNG cannot recover detail the JPEG threw away; it only stops any further loss."
  - "JPEG cannot store transparency. Transparent areas turn white when you save as JPG."
  - "For upload forms, choose the format the form names, and compress from the original master each time."
faq:
  - q: "Is PNG better quality than JPG?"
    a: "PNG is lossless, which means it keeps every pixel exactly as it received it. Whether that matters depends on the source: a photo that was already saved as JPEG has lost detail, and saving it as PNG does not bring it back. For logos, screenshots and text, PNG is clearly sharper at the same size."
  - q: "How do I convert JPG to PNG?"
    a: "Use the image converter on this site: drop the JPG, choose PNG and download the result. The conversion runs inside your browser, so nothing is uploaded and it works offline once the page has loaded."
  - q: "Why did my transparent logo turn white when saved as JPG?"
    a: "JPEG has no alpha channel, so there is nowhere to store transparency. The converter fills transparent pixels with white before saving so the result is not black or garbled. Use PNG or WebP if the transparency needs to stay."
  - q: "Does converting to WebP lose quality?"
    a: "WebP has a lossy mode like JPEG and a lossless mode like PNG. The converter uses lossy WebP at the quality you choose, usually 90 percent, which looks the same as the source in side-by-side tests and is far smaller."
  - q: "Should I convert everything to WebP?"
    a: "For files on a website, yes. For anything you are handing to a form, a print shop or an older desktop program, check what it accepts first: many only take JPG or PNG."
---

The three formats do different jobs, and once that clicks, the question "which one should I convert to" answers itself most of the time.

## The three formats in one paragraph each

**JPEG** exists because photographs compress well when you allow small losses. It splits the image into blocks, transforms the numbers and throws away detail that eyes are least likely to miss. The result is tiny files with no transparency and no sharp text at low quality settings.

**PNG** keeps every pixel exactly. It compresses with a different algorithm that finds repeated patterns instead of discarding data, so line art, screenshots and logos come out crisp. It also has a full alpha channel for transparency. The price is weight: a photo saved as PNG is often three to five times heavier than the same photo as JPEG.

**WebP** was built by Google to cover both camps. It has lossy compression smaller than JPEG and lossless compression smaller than PNG, keeps transparency, and every current browser reads it. Its weakness is the long tail of old software that refuses anything not named .jpg.

## What conversion can and cannot do

A converter changes the container and the encoding. It cannot recover what a previous save threw away. Converting a JPEG to PNG gives you a lossless file that still looks like the JPEG it came from, with a bigger size. Converting a PNG screenshot to JPEG will smear the text slightly unless the quality is high.

That is why it is worth starting from the best copy you have. If your phone saved the photo as JPEG at 92 percent, convert from that original file, not from the copy you already emailed and compressed once.

## Transparency: the trap people hit

Save a logo with a transparent background as JPEG and the white background is not a bug in the converter, it is JPEG. There is no alpha channel to hold the transparency, so the tool fills those pixels with white. If you need transparency, pick PNG or WebP. If a form insists on JPEG, put the logo on the background colour the form wants before converting.

## Text and screenshots

Screenshots of documents, chat messages or code are almost always better as PNG or WebP. JPEG's block-based compression is tuned for photographic gradients, not hard letter edges, and at small sizes the text starts to show a pixel halo. PNG keeps it exact. WebP keeps it sharp at roughly half the size.

| You have | You need | Pick |
|---|---|---|
| JPG photo | A form that demands PNG | PNG |
| PNG screenshot | A smaller file to email | JPEG at 85% or WebP |
| PNG logo with transparency | Keep transparency | PNG or WebP |
| Any image | Smallest size for the web | WebP |
| HEIC photo from an iPhone | A file Windows can open | JPEG |

## Why to convert in the browser

A converter has to decode the image and encode it again, which current browsers do quickly. Doing it on the device means the picture never crosses a network, the result appears immediately, and no copy sits on a server. The [image converter](/tools/image-converter/) here handles JPG, PNG, WebP, GIF and AVIF input in batch, lets you cap the width, and packs multiple results into one ZIP on your machine.

Once a file is the right format, the next problem is usually its size: the [image compressor](/tools/image-compressor/) solves that one by working backwards from the limit a form asks for. And if the photo came from a phone, strip its location data first with the [metadata remover](/tools/remove-metadata/).

## A short checklist

1. Need transparency? PNG or WebP.
2. Need sharp text? PNG or WebP.
3. Need the smallest file for a website? WebP.
4. Being handed to a form or an old program? JPG or PNG, whatever it names.
5. Always convert from the original master, and keep it.
