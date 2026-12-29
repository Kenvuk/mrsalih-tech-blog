---
title: "Decorated names for Bulgarian and Russian profiles: the styles people actually use"
description: "Flowers, brackets, stars and the Latin-mirror trick that makes a Cyrillic name look the same with different letters. What each style is, and the one catch with Unicode symbols."
pubDate: 2026-12-28
category: "Web"
tags: ["Names", "Cyrillic", "Bulgarian", "Russian", "Unicode", "Tools"]
heroImage: "/images/articles/cyrillic-name-generator-decorated-names.jpg"
heroAlt: "A name card framed by paper flowers, stars and brackets cut from coloured paper, with NAMES printed on the band."
author: "Mr Salih"
generator: human
tldr:
  - "Decorative names are plain Unicode text: ordinary letters wrapped in symbols like ✿, ✧, ꧁꧂ or ★彡…彡★."
  - "Spacing and dotting letters (И·в·а·н) keeps the exact spelling and works on every platform."
  - "The Latin-mirror variant replaces А В Е К М Н О Р С Т Х У with identical-looking Latin letters."
  - "Some older fonts render exotic brackets as boxes; pick a simpler style if compatibility matters."
faq:
  - q: "How do I make a decorated name for Instagram or a game?"
    a: "Open the name generator, type the name in Cyrillic, and copy any of the 22 generated styles from the list. Use the Bulgarian or Russian tab only to get local sample names; the styles are the same for both languages."
  - q: "What is the Latin look variant?"
    a: "Twelve Cyrillic letters have exact Latin lookalikes (А В Е К М Н О Р С Т Х У). The variant swaps them for the Latin characters, so the name looks unchanged but is typed with different letters; useful when a platform says the name is taken."
  - q: "Why does a symbol show as a square on my computer?"
    a: "Decorative symbols come from Unicode blocks that not every font includes. Phones and modern browsers are fine; older Windows fonts or some terminals may show a box for the more unusual brackets and stars."
  - q: "Is my name sent to a server?"
    a: "No, the generator is a small script on the page and the text never leaves the browser."
---

Display names on games, chats and social apps accept more than letters. People decorate them with flowers, brackets, stars and hearts, or space the letters out. The [Bulgarian and Russian name generator](/tools/name-generator/) produces the common styles from a single input.

## What the styles actually are

None of this is magic. There is no bold or script font for Cyrillic in Unicode the way there is for Latin; you cannot turn a Russian name into fancy blackletter by changing its characters. What people call beautiful names are ordinary Cyrillic letters plus two tricks:

1. **Symbol decoration.** Add characters from other blocks before, after or between the letters: ✿ ❀ ✧ ✦ ★ ♡ † ꧁ ꧂ ༺ ༻. The popular pattern `★彡 name 彡★` uses katakana and a star; `⋆｡°✩ name ✩°｡⋆` uses a string of small geometric marks.
2. **Spacing and separators.** Putting spaces, middle dots or star dots between letters (`И·в·а·н`) makes a name stand out while every character stays a normal letter.

A third trick is unique to Cyrillic: twelve capital letters look exactly like Latin ones. Replacing А with A, В with B, Е with E and so on keeps the appearance but changes the underlying text, which is why some platforms treat «Анна» with Cyrillic А and «Анна» with Latin A as two different names.

## Picking a style that suits the platform

For maximum compatibility use spacing, dotted or case variants: every device draws them. Flower and bracket styles are safe on modern phones and browsers. The heavy bracket styles (꧁꧂, ༺༻) look the best in my view but are the likeliest to fall back to empty boxes on old fonts. If a platform rejects a name, try the next style down the list.

## For Bulgarian and Russian alike

The Bulgarian and Russian tabs just swap the sample names (София, Анна) and the placeholder; the Cyrillic letters are the same. Names written in Latin letters pass through unchanged, so you can decorate those too.

## How it is built

The generator maps the input string through a list of style functions (case, spacing, wrapping, Latin mirror) and prints one row per style with a copy button and a Copy all. It runs entirely in the browser, so the name you type never goes anywhere. For text work in the other direction, the [Arabic tashkeel remover](/tools/arabic-tashkeel/) and the rest of the [tools page](/tools/) wait one click away.
