---
title: "How QR codes are decoded, and why an image scanner beats a camera sometimes"
description: "QR codes are not just a picture of a link: finder patterns, a perspective correction, Reed–Solomon error correction. What the decoder does, and when a screenshot needs it."
pubDate: 2026-12-30
category: "Technology"
tags: ["QR Code", "Encoding", "Privacy", "Tools"]
author: "Mr Salih"
generator: human
tldr:
  - "A QR decoder finds three corner squares, flattens the perspective and samples a grid of modules."
  - "Reed–Solomon error correction lets a code survive smudges, blur and up to about 30 percent damage."
  - "Screenshots, PDFs and photos of codes cannot be pointed at a camera — an image decoder reads them in place."
  - "A scanned link can point anywhere; always read the destination before opening it."
faq:
  - q: "How do I read a QR code from a screenshot on my computer?"
    a: "Take the screenshot, open the QR Code Scanner page on this site and paste it with Ctrl+V (or drop / choose the file). The decoded text or link appears under the preview, in your browser, with nothing uploaded."
  - q: "Why does a QR code still scan after being scratched or blurred?"
    a: "QR codes carry Reed–Solomon error-correction data alongside the payload. Depending on the error-correction level chosen when the code was made, roughly 7 to 30 percent of the modules can be unreadable and the decoder still recovers the exact content."
  - q: "Can a QR code be dangerous?"
    a: "The code itself is just text — usually a URL. The risk is where it points or what it asks you to do. Read the full address shown by the scanner before opening it; stickers placed over legitimate payment codes are a known way to redirect people."
---

A QR code looks like noise until a reader snaps it into focus, and the way it does that is one of the neatest pieces of applied mathematics in everyday life. It is worth knowing what happens between pointing a phone at a square of black and white blocks and seeing a website open.

## The structure: finders, grid and error correction

Three large squares sit in three corners of every QR code. The decoder scans the image for that distinctive one-to-one-three ratio pattern along lines of pixels and uses the three centres to compute a homography — a perspective transform that maps the photographed parallelogram back onto a flat, square grid. The fourth corner has a smaller alignment square that helps on large versions. Once the grid is known, each module is sampled as dark or light, giving a bitstream.

The bitstream starts with mode indicators and format information that says how the data is laid out and which error-correction level was used. Then comes the payload, interleaved with Reed–Solomon check bytes. Those check bytes are the reason a code still works when a sticker covers a corner or a phone camera softens the edges: the decoder solves a small system that locates corrupt modules and reconstructs them, up to roughly 7 percent of modules at the lowest level and about 30 percent at the highest. After correction the data is de-interleaved and decoded: a URL or plain text, a Wi-Fi network string (`WIFI:T:WPA;S:…`), a phone number, a vCard contact.

## When the camera is the wrong tool

Phone cameras read codes through the viewfinder, which is perfect for a poster on a wall and useless for the cases that come up on a computer: a code in a PDF invoice, a screenshot a colleague sent in a chat, a picture of a ticket you already took, a code on your own monitor for testing. You cannot point a camera at the same screen you are working on without awkward angles and reflections. An image-based decoder skips the camera: take the file as it is, draw it to a canvas, read the pixels, decode. That is exactly what the QR Code Scanner on this site does with jsQR, a pure JavaScript library small enough to bundle.

## The inverted case, and why it matters

Dark mode changed a lot of screenshots. Many QR codes rendered in an app are light modules on a dark background — the inverse of what the standard expects. A simple decoder reports "no code found". The scanner retries with the bit values flipped, which covers those screenshots, and it accepts photos with a reasonable amount of perspective because the grid detection is designed for that.

## Read before you open

A QR code carries text; it does not carry trust. The payload might be `https://example.com/track?ref=9283` announced by a friendly-looking card, and a sticker with a different code over a restaurant payment QR is one of the more common fraud stories of recent years. Because the decoder is just reading data, the right interface shows the exact contents first and offers an Open button next to the URL that was actually encoded — no automatic navigation, no auto-connect to a Wi-Fi network, no automatic contact save.

## Privacy of the image itself

A scanned code can be personal: an e-ticket with a passenger name, an invoice, a one-time login link, a Wi-Fi password. Uploading that image to a web service to find out what it says is backwards. An in-browser decoder never sends the picture anywhere; the page is static, and once loaded it can decode offline. That also makes it work on locked-down machines where installing another app is not an option.
