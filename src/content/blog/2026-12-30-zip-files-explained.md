---
title: "ZIP files: what they actually contain, and when they still help"
description: "A ZIP is a tiny catalogue plus compressed data, and it has been the same since 1989. What DEFLATE compresses well, what it does not, and why local ZIP tools are safer."
pubDate: 2026-12-30
category: "Technology"
tags: ["ZIP", "Compression", "Files", "Tools"]
author: "Mr Salih"
generator: human
tldr:
  - "A ZIP is a catalogue of entries — name, size, CRC checksum, method — followed by the data."
  - "Text, CSV, JSON and HTML compress to a fraction; JPEG, PNG and video barely shrink."
  - "ZIP creation and extraction are pure CPU work, so they can run inside the browser tab with no upload."
  - "Password-protected ZIPs need special handling and are not read by browser tools."
faq:
  - q: "How do I zip files without installing anything?"
    a: "Use the ZIP Files tool on this site: pick Create ZIP, drop the files, name the archive and download it. Or choose Extract ZIP to open an archive and download its contents. Everything runs in the browser with fflate, a small JavaScript compression library."
  - q: "Why does a ZIP containing photos barely get smaller?"
    a: "JPEG and PNG files are already compressed. DEFLATE can only find repeated byte sequences, and image data has almost none left. You save the Zipping overhead of a few percent at most — the point of the ZIP is bundling many files into one, not shrinking photos."
  - q: "Is there a size limit?"
    a: "No server-side limit, because there is no server: the archive is built from files already on your disk, so the ceiling is the memory your browser tab can use. A few hundred megabytes is fine on a desktop; phones are tighter."
---

The ZIP format is older than the World Wide Web and has outlived every challenger. Its design is almost boring on purpose: a central directory at the end of the file lists every entry with its name, sizes, a CRC-32 checksum and the compression method; each entry's data follows. Readers jump to the directory, then seek to whatever entry they need. That simplicity is why every operating system, phone and cloud drive opens ZIPs without thinking about it.

## What compression actually does

The common method inside ZIPs is DEFLATE, a combination of LZ77 (find repeated byte sequences and point back to them) and Huffman coding (give frequent symbols shorter codes). Text-like data — CSV exports, JSON, source code, HTML, logs — compresses very well because patterns repeat. Already-compressed data — JPEG photos, PNG images, MP4 video, other zips — has high entropy by construction and barely moves. That is why zipping a folder of photos saves almost nothing while zipping a folder of documents can shrink it by 80–90%. The measuring instrument is the CRC-32 in the catalogue: every entry carries one so corruption can be detected after transfer.

## When zipping still makes sense

- **Bundling** attachments for an email, a form that takes a single file, or a client delivery.
- **Archiving** a set of documents so they stay together and the folder name is preserved.
- **Reducing** the size of text-heavy data before sending it somewhere.
- **Downloading many files** from a site that offers them as one archive.

When it does not: sending one PDF (compress the PDF itself is rarely useful), or "compressing photos" — use an image compressor that re-encodes pixels instead.

## Why run it in the browser

ZIP tools online all work the same way: you upload the archive, they upload it back. That round trip is both a privacy cost — contracts, invoices and ID scans pass through a stranger's server — and a practical limit: upload caps, slow connections, waiting. Compression is just CPU and memory, so it can happen in the tab. The <a href="/tools/zip-files/">ZIP Files tool</a> uses fflate, a tiny pure-JavaScript library, to create archives (DEFLATE level 6) and read existing ones, listing each entry with sizes and letting you download files individually or all at once. Because there is no server, there is no upload limit — only how much memory your browser is willing to give the page.

One caveat: password-protected archives cannot be opened here. Encryption in ZIPs comes in several incompatible flavours and this tool never handles passwords at all.
