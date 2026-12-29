---
title: "How to merge or split a PDF without uploading it to a random website"
description: "Joining PDFs and pulling out page ranges is simple once you know the two operations. Why it usually needs no upload, and the one case it cannot preserve: signatures."
pubDate: 2026-12-28
category: "Web"
tags: ["PDF", "Privacy", "Tools", "Merge PDF", "Split PDF"]
heroImage: "/images/articles/merge-split-pdf-without-uploading.jpg"
heroAlt: "A stack of paper documents being clipped together into one folder, with loose single sheets sliding out, and PDF on the band."
author: "Mr Salih"
generator: human
tldr:
  - "Merging copies the pages of several PDFs into one new document in the order you set."
  - "Splitting extracts pages you name, like 1-3,5, into one PDF or one file per page in a ZIP."
  - "Running it in the browser means the contract or invoice never sits on a free website's server."
  - "Copying pages changes the bytes, so digital signatures stop matching; keep signed originals."
faq:
  - q: "How do I combine two PDFs into one?"
    a: "Open the PDF tool, drop both files in the Merge tab, order them with the arrows and press Merge and download. The result contains every page of the first file followed by every page of the second."
  - q: "How do I extract specific pages from a PDF?"
    a: "On the Split tab, drop the PDF and type the page list, for example 1-3,5 or 8- for pages 8 to the end. Pick selected pages in one PDF for a single shorter file, or each page as its own PDF to get a ZIP of single pages."
  - q: "Is an online PDF merger safe?"
    a: "Only as safe as the site. Upload-based tools keep a copy on their server, at least temporarily. This tool runs a JavaScript PDF library inside your browser, so the file bytes never leave your device and the result is written in memory."
  - q: "Why does my signed PDF stop being valid after merging?"
    a: "A digital signature covers the exact bytes of the original file. Copying pages into a new document changes those bytes, so the signature no longer matches. Keep signed PDFs untouched and merge the unsigned copies."
---

Contracts, invoices, bank statements, ID scans. They arrive as PDFs and they are the last files you should hand to a website you have never heard of. Merging and splitting a PDF is a small local operation, and the [merge and split tool](/tools/pdf-merge-split/) now does it in the browser.

## Merging: one document from many

Drop two or more files into the Merge tab. Each row shows the number of pages and the position; the up and down arrows change the order and the cross removes a file. Pressing Merge copies the pages of every file into a new document, in the order shown, and downloads it as `merged.pdf`.

Common uses: a cover letter in front of a CV, receipts in front of an expense form, a signed page in front of a contract you cannot sign again, monthly statements collapsed into one.

## Splitting: taking out what you need

The Split tab takes one PDF and a page list. `1-3,5` selects pages 1, 2, 3 and 5. A dash at the end, `8-`, means page 8 to the last page. `all` selects everything, which is useful with the "each page as its own PDF" mode.

- **Selected pages in one PDF** produces one shorter file, named with the pages you chose.
- **Each page as its own PDF** writes one file per selected page and packs them into a ZIP, built locally.

## What it will not do

It does not compress scans, run OCR on images, remove passwords or edit the text. Files with a password that blocks opening are rejected with an error message. And as said above: signed PDFs are not preserved, because a signature is tied to the original bytes.

## Why this belongs in the browser

The PDF format is complicated, but the two operations here only read page objects and write new ones. A library compiled to JavaScript does that on your machine, which removes the upload step entirely: no server copy of a document that might include your national ID number, no queue, no account. The page works offline after loading too.

If your PDF is really a pile of scans that ended up too heavy, the [image compressor](/tools/image-compressor/) handles the pictures and the [converter](/tools/image-converter/) switches the format. More tools are on the [tools page](/tools/).
