---
title: "PDF pages as images: when you need JPG, and what DPI really means"
description: "A PDF stores instructions, not pixels. Turning a page into an image means choosing a resolution — here is what 72, 150 and 300 DPI actually produce."
pubDate: 2026-12-30
category: "Web"
tags: ["PDF", "Images", "DPI", "Tools"]
author: "Mr Salih"
generator: human
tldr:
  - "PDF is a print format measured in points, 72 per inch — not a picture."
  - "DPI sets how many pixels each point becomes: at 300 DPI an A4 page is 2480 × 3508 pixels."
  - "JPG suits photos and normal pages; PNG is sharper for small text and line art."
  - "pdf.js renders pages entirely in the browser, so private PDFs never leave the device."
faq:
  - q: "How do I convert a PDF page to a JPG?"
    a: "Drop the PDF into the PDF to Images tool, choose JPG and a resolution, and press Convert. Each page is rendered to a canvas by pdf.js inside your browser and offered as a thumbnail with a Download button; 'Download all' packs them in a ZIP."
  - q: "What resolution should I use for printing?"
    a: "300 DPI, which gives about 2480 × 3508 pixels for A4. For screens and sharing 150 DPI is plenty and files are four times smaller; 72 DPI is one pixel per point and useful for quick previews only."
  - q: "Can I convert only certain pages?"
    a: "Yes — type a range like 1-3,7 into the Pages field. Pages are numbered in file order starting from 1, not by whatever page number is printed on them."
---

There are two formats that both get called "the document" and behave nothing alike. A PDF is a page description: text with font references, vector lines, embedded images, transparency, written for a page measured in points where one inch is 72 points. A JPG is a grid of coloured pixels. Converting PDF to images means asking a renderer to read the drawing instructions and paint them onto a pixel grid — and the size of that grid is the only real decision you make.

## The number that matters: DPI

DPI — dots per inch — is the scale factor between points and pixels. At 72 DPI, one PDF point is one pixel and a page renders exactly as it would fill a 100% zoom window. At 150 DPI, every point becomes about 2.08 pixels. At 300 DPI it is 4.17 pixels, which turns an A4 page (595 × 842 points) into 2480 × 3508 pixels — a standard print-quality image. File size grows with the square of that factor: 150 → 300 DPI means roughly four times the pixels, so budget for bigger JPEGs and a few extra seconds per page.

## JPG or PNG

- **JPG** for nearly everything: text pages, scans, photos, invoices. Compression is lossy but at quality 0.9 you cannot tell; files are small.
- **PNG** when exactness matters: screenshots of text, line art, diagrams, anything with sharp edges or flat colours. Bigger, but no ringing artefacts around letters.

## When converting pages is the right move

Form portals that only accept images, slide decks that need a page as a picture, chat sharing ("send me page 3"), previews for a document list, a signature page that has to be filled in an app that handles images only. When the target still accepts PDF, keeping PDF is better: text stays selectable and searchable. If you need the opposite direction — several photos into one PDF — the <a href="/tools/image-to-pdf/">Images to PDF tool</a> does that, and <a href="/tools/pdf-merge-split/">Merge &amp; Split</a> rearranges the pages.

## Privacy: the renderer runs in your tab

The engine that renders this site's <a href="/tools/pdf-to-images/">PDF to Images tool</a> is pdf.js, Mozilla's open-source PDF renderer used inside Firefox, compiled for the browser. It reads the file from your disk, draws each page onto a canvas and hands the pixels to your browser's own JPEG/PNG encoder. Nothing is uploaded — which matters because the PDFs people convert for images tend to be statements, contracts and passports. The same tool downloads single pages or packs them all into a ZIP with a few lines of JavaScript.
