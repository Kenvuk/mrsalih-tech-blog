---
title: "Arabic tashkeel: why vocalised text breaks search, and how to clean or add it"
description: "Harakat help a child read and break database matching. What tashkeel, tatweel and digits do to search, how to strip them, and how to add them back in the browser."
pubDate: 2026-12-28
category: "Technology"
tags: ["Arabic", "Tashkeel", "Search", "Text", "Tools"]
heroImage: "/images/articles/remove-arabic-tashkeel-for-search.jpg"
heroAlt: "Arabic letter shapes arranged on ruled paper strips with small diacritic marks being brushed off, with TASHKEEL on the band."
author: "Mr Salih"
generator: human
tldr:
  - "Tashkeel (harakat) are vocalisation marks; a search for a plain word misses the vocalised copy because the bytes differ."
  - "Tatweel, the letter-stretching character, breaks matching just as badly as the diacritics."
  - "Strip marks before indexing, making slugs, hashtags or comparing text; keep the vocalised original for religious or educational use."
  - "Removal is not reversible, so copy first."
  - "The same page also adds tashkeel: a 22 MB model runs in the browser and vocalises plain Arabic text."
faq:
  - q: "How do I remove tashkeel from Arabic text?"
    a: "Open the Arabic tashkeel remover, paste the text, and the cleaned version appears immediately in the second box. Copy it with the button. Tatweel removal is on by default; alef normalisation and digit conversion are optional switches."
  - q: "Which characters are removed?"
    a: "Fatha, damma, kasra, sukun, shadda, the tanween forms, superscript alef (U+0670), the Quranic annotation marks (U+06D6 to U+06ED) and extended marks (U+0610 to U+061A). Ordinary letters and hamza remain unless you enable alef normalisation."
  - q: "What is tatweel?"
    a: "The kashida character (ـ U+0640) that stretches a letter's connection. It looks harmless but makes text different from the same text typed without it, so search and deduplication both fail."
  - q: "Is it safe to paste private Arabic text there?"
    a: "Yes: the conversion is a few regular expressions running in your browser. Nothing is uploaded and the page works offline once loaded."
---

Arabic script writes the consonants with full letters and optionally adds small marks above and below for short vowels and doubling. Those marks, tashkeel or harakat, are essential in the Quran, in poetry and in school books. In a web application they are a bug generator: the same word written with and without harakat is two different strings to every search index, every database comparison and every slug generator.

The [Arabic tashkeel tool](/tools/arabic-tashkeel/) fixes that in one paste — and its Add tashkeel tab does the opposite: it places harakat on plain text with a small neural model that runs on your device, no server involved.

## What exactly is in the way

Three things break Arabic text matching most often:

1. **Harakat** (fatha, damma, kasra, sukun, shadda, tanween). A label stored as مُحَمَّد will not match a user typing محمد.
2. **Tatweel (ـ)**, the letter that only stretches a connection for calligraphy. «كتـــاب» and «كتاب» look nearly the same and compare as different strings, and copying from a PDF often inserts it.
3. **Digit sets.** Arabic-Indic ٠-٩ and the Persian extended forms appear in user input where forms expect 0-9.

A fourth, more careful case is the alef family: أ إ آ are distinct spellings, so collapsing them to ا is convenient for search but changes the word form. The tool keeps that switch off by default.

## A cleaning pass, step by step

Paste the text in the first box. With the default switches it removes the diacritics and tatweel as you type and reports how many marks went, so a big document can be verified at a glance. Switch on alef normalisation for search indexing, and digit conversion when a spreadsheet or a form needs Latin digits.

The typical uses: normalising product names and keywords before building a search index or URL, comparing two copies of a translated document, cleaning hashtags, preparing subtitles or captions for machine processing, or just making a pasted passage readable.

## The one rule to respect

Removal is not reversible: the mark bytes are gone. Keep the original vocalised version if there is any chance you need it (religious text, teaching material, poetry), and clean a copy. If you are building a search pipeline, keep a vocalised column and an index column rather than overwriting the source.

## Local, fast, private

The whole tool is regular expressions in JavaScript on the page you already have open. No upload, no request to a server, works offline. That matters for documents people are cautious about, from internal memos to personal messages.
