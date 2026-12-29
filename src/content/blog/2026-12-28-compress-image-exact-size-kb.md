---
title: "How to compress a photo to an exact size in kilobytes without ruining it"
description: "Upload forms ask for 100 KB or 200 KB and most compressors leave you guessing. Here is how target-size compression works, and how to get under a limit with the least damage."
pubDate: 2026-12-28
category: "Web"
tags: ["Image Compression", "WebP", "JPEG", "File Size", "Tools"]
heroImage: "/images/articles/compress-image-exact-size-kb.jpg"
heroAlt: "A thick stack of photographs squeezed through a brass roller into one thin print, with COMPRESS on the band."
author: "Mr Salih"
generator: human
tldr:
  - "A target-size compressor searches quality settings and, when needed, shrinks the pixel dimensions until the file fits the limit you typed."
  - "WebP is normally a quarter to a third smaller than JPEG at the same visible quality."
  - "The biggest savings come from width, not from the quality slider. A 4000 pixel photo rarely needs to stay 4000 pixels wide."
  - "Keep the original. Every compression is destructive once you save over the file."
faq:
  - q: "How do I compress an image to 100 KB?"
    a: "Open the image compressor, drop your photo, choose Target file size and type 100. The tool tries quality levels from 92 percent down and, if the picture is still too heavy, reduces its width in steps until the file fits under 100 KB. You see the new size and dimensions before you download."
  - q: "Why does my photo get blurry when I compress it hard?"
    a: "A JPEG at very low quality throws away fine detail in blocks of pixels, so edges turn mushy. A better trade is to keep quality around 80 percent and reduce the pixel width instead. A 1600 pixel wide photo at quality 80 usually looks better than a 4000 pixel photo at quality 40, and it is smaller."
  - q: "Is it safe to compress photos in a browser tool?"
    a: "It is safer than uploading. The page reads the file with the browser's own file API and re-encodes it in memory, so the picture never goes over a network. There is no server copy, no queue and no account."
  - q: "Does converting to WebP break anything?"
    a: "Every current browser displays WebP. The cases where it fails are old upload forms and desktop software that only accept JPG or PNG. When a form says JPEG, pick JPEG in the tool. Otherwise WebP gives the smallest file."
  - q: "Can I compress a PNG screenshot without turning it into a blurry JPEG?"
    a: "Yes. Choose WebP as the output format: it keeps sharp text and transparency while being much smaller than PNG. Only fall back to PNG when you need lossless pixels, knowing the file will stay large."
---

A passport portal asks for 100 KB. A job application caps photos at 200 KB. A marketplace rejects anything over 1 MB. The form never explains how to reach the number, and the quality slider in most photo editors does not tell you what size the result will be until after you have saved it.

Working from the limit backwards is easier, and that is what the [image compressor](/tools/image-compressor/) on this site does.

## What target-size compression actually does

The file size of a JPEG or WebP depends on three things: the pixel dimensions, the quality setting, and how busy the picture is. Noise and grass compress badly. A plain wall compresses to almost nothing. A compressor that only moves the quality slider is guessing, because the same quality number gives very different sizes on two different photos.

So the tool does a short search instead. It encodes your image at 92 percent quality. If that is already under your limit, done. If not, it tries quality settings between 30 and 92 percent, keeping the best one that fits. If even the lowest quality leaves the file over the limit, it scales the image down by 20 percent and repeats.

A test on this site makes the difference concrete: a 1.39 MB noisy JPEG, 1600 by 1000 pixels, dropped into the compressor with a 200 KB limit came out at 199 KB, 819 by 512 pixels, quality 83.

## Why shrinking dimensions beats crushing quality

Human eyes forgive a smaller image more than a badly encoded one. JPEG compression divides the picture into 8 by 8 pixel blocks and throws away detail inside each block. At quality 40 those blocks show up as smears around text and soft halos around branches and hair. At quality 80 they are invisible, and the file is still small if the width is reasonable.

Phone cameras produce 4000 pixel wide photos because the sensor is big, not because any screen needs that. For email, chat and almost every web page, 1600 pixels wide is plenty. That one change often cuts the file by 80 percent before any quality setting is touched.

## Which format to pick

At the same visible quality, WebP is typically 25 to 35 percent smaller than JPEG and keeps transparency. JPEG remains the safest choice when a form or an older program demands it. PNG is lossless, which is good for logos and screenshots but terrible for photos: it has no quality dial, and a photographic PNG can be several times larger than the original JPEG.

The compressor defaults to WebP and lets you switch to JPEG or PNG per batch. If the destination portal lists JPG only, choose JPEG and set the target to about 85 percent of the stated limit, because some portals round up or add bytes of their own.

## Steps that cover most upload forms

1. Drop the images into the compressor.
2. Choose Target file size and type the limit in kilobytes.
3. Pick the format the form accepts.
4. Optional: type a maximum width, for example 1600, if the photo is straight from a phone.
5. Check the new size next to each file, then download each one or all of them as a ZIP.

The ZIP is assembled in your browser too, so the batch never leaves your machine.

## The habit worth keeping

Keep the original file somewhere safe. Compression is destructive: once you save over a photo at 200 KB, the detail you removed does not come back. If you need to submit the same photo to two places with different limits, compress from the master copy each time rather than compressing the compressed result.

For more on when to move between formats, see the guide to [JPG, PNG and WebP](/blog/2026-12-28-jpg-png-webp-which-format-when/), or open the [converter](/tools/image-converter/) and the [metadata remover](/tools/remove-metadata/).
