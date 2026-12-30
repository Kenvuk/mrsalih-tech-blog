---
title: "Why your iPhone photos are HEIC, and why JPG is still the safe bet"
description: "HEIF with HEVC halves photo size — and breaks uploads, Windows viewers and older editors. What HEIC actually is, when to convert, and how to keep full resolution."
pubDate: 2026-12-30
category: "Technology"
tags: ["HEIC", "JPEG", "iPhone", "Images", "Tools"]
author: "Mr Salih"
generator: human
tldr:
  - "HEIC is HEIF with HEVC compression; iPhones use it because it roughly halves file size versus JPG."
  - "Windows needs an extra codec, many web forms reject it, and older editors cannot open it."
  - "Converting to JPG keeps the exact pixel dimensions; quality 0.92 is visually lossless for photos."
  - "Conversion can happen in the browser with libheif compiled to WebAssembly — no upload."
faq:
  - q: "Is HEIC better than JPG?"
    a: "Technically yes for storage: at the same visual quality a HEIC is about half the size of a JPEG, and it can store depth, HDR and image sequences. Compatibility is where it loses: JPEG is accepted by essentially every device, form and printer, while HEIC needs HEVC support that many Windows installs, Android builds and web apps lack."
  - q: "Does converting HEIC to JPG reduce resolution?"
    a: "No. The HEIC is decoded to its full pixels and re-encoded at the same width and height. Only the compression changes — with the quality slider at 0.92 the loss is invisible in normal viewing; at 0.7 the file is smaller but fine texture softens slightly."
  - q: "Can I keep HEIC on the iPhone and still share JPG?"
    a: "Yes: Settings → Camera → Formats → Most Compatible makes the phone capture JPEG directly. The catch is that you lose the storage advantage and some features like depth maps. Converting on demand — for the photos you actually send — is the usual middle ground."
---

Every photo an iPhone has taken since 2017 is a HEIC file. It looks like an ordinary image until you try to do something with it on a non-Apple device: Windows Photos asks for a paid codec, an upload form says the file type is not allowed, an old Photoshop refuses to open it, and a colleague on Android sees a blank thumbnail. The photo is perfectly fine. The container is the problem.

## What HEIC actually is

HEIC is not a new kind of picture format so much as a box. HEIF — High Efficiency Image File Format — is a container that can hold still images, image sequences, depth maps and metadata. Inside the box, the actual pixels are compressed with HEVC, the same codec used for 4K video on phones. That is why the file is small: at the same perceived quality, HEVC needs roughly half the bits of the JPEG compression from 1992. It is a genuine engineering win, which is why Apple and many Android cameras use it by default.

The cost is that reading it requires a real HEVC decoder. Apple devices have one in the system. Windows requires the HEVC Video Extensions package, and a browser cannot display HEIC in an `<img>` tag at all. JPEG, by contrast, is decoded by literally everything made in the last thirty years.

## When you should convert

- **Sending to someone who is not on Apple hardware** — a JPG always opens.
- **Uploading to forms, listings, portals, print shops** — many accept only JPG or PNG.
- **Editing in a tool that predates HEIF** — most older Photoshop/Lightroom versions, plenty of web editors.
- **Attaching to email or a CMS** — plenty of mail clients still choke on `.heic`.

When you do not need to: inside your own Apple ecosystem, HEIC is smaller and keeps extra data. Turning on Settings → Camera → Formats → Most Compatible makes the camera save JPEG directly if that suits your workflow better.

## What conversion does — and does not do

The right conversion decodes HEIC to full-resolution pixels with a real HEVC decoder (libheif), then encodes them to JPEG with the quality you choose. Pixel dimensions do not change: a 4032 × 3024 iPhone photo becomes a 4032 × 3024 JPG. At 0.92 the difference is invisible; at 0.7 you start to see softness in foliage and hair, which is fine when the target is a chat app that recompresses anyway. A rare HEIC with transparency gets white behind it, since JPEG has no alpha channel.

## Converting without uploading your photos

Most quick online converters receive the photo — including your face, your home and the GPS coordinates some cameras still write into metadata. The browser is now capable of doing the whole job locally: WebAssembly builds of libheif decode HEIC at near-native speed inside the tab. The <a href="/tools/heic-to-jpg/">HEIC to JPG tool</a> on this site does exactly that, photo by photo, and it never sends a byte. If you also need a specific size for a form, convert first, then use the <a href="/tools/image-resizer/">Image Resizer</a> and the <a href="/tools/image-compressor/">Image Compressor</a>.
