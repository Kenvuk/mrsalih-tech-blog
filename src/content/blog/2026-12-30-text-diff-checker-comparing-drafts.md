---
title: "Comparing two texts without uploading them: how line diffs actually work"
description: "What a diff tool does with two versions of a text, why insertions do not break the comparison, when to ignore whitespace, and why drafts and contracts belong on your own machine."
pubDate: 2026-12-30
category: "Web"
tags: ["Text Diff", "Editing", "Developer Tools", "Privacy"]
author: "Mr Salih"
generator: human
tldr:
  - "A line diff splits both texts into lines and reports what was added, removed or left unchanged."
  - "Longest-common-subsequence matching keeps a new paragraph from making the rest of the file look changed."
  - "Ignore whitespace and ignore case affect only the comparison, not the text you see."
  - "Diffing local text keeps contracts, drafts and configs out of a third-party server."
faq:
  - q: "How do I compare two versions of a text?"
    a: "Paste the old version on the left and the new one on the right of the Text Diff Checker and press Compare. Each line is marked as unchanged, added or removed, with line numbers for both sides, and a status line counts them."
  - q: "Does re-indenting show as a change?"
    a: "By default yes, because the characters differ. Turn on Ignore whitespace to collapse runs of spaces and tabs before comparing, and re-indented lines stop appearing as changes; the output still shows them as you typed them."
  - q: "Why does a single inserted paragraph not mark everything after it as changed?"
    a: "The comparison uses longest common subsequence matching, not position-by-position equality. It finds the longest run of identical lines that can be matched in order and reports only the gap as added, so the rest of the document lines up again."
---

Two versions of the same document are almost never different everywhere. They are different in three places: a sentence rewritten here, a paragraph added there, a clause deleted at the end. Finding those three places by eye is slow, and worse, it is the kind of slow that makes people skip the comparison. A diff tool turns it into a glance: unchanged lines grey, additions green, removals red.

## The idea behind a line diff

The tool cuts both texts into lines and asks a small optimisation question: what is the longest sequence of lines that appears in the same order in both texts? That sequence is the common core — everything not in it is what changed. The classic algorithm answers it with a table: for every pair of positions it stores the length of the longest common suffix starting there, then walks the table from the top producing the edit script.

Because matching is about order, not position, inserting a paragraph does not shift the meaning of every line below it. The inserted block is marked as added and the next identical line snaps back into place. That is the property that makes diffs readable, and it is the reason the output looks like `git diff` rather than a highlight of every line that moved down by one.

## Removals come before additions

Inside a changed block the convention is removals first, then additions. A line edited in place therefore shows as a red line immediately followed by a green one — the old sentence and its replacement. This is how patch files and every code review tool lay it out, and it makes scanning a long block quick: look for the paired red/green to see where a thought was rewritten.

## Whitespace, case and the size limit

Two options cover most disagreements that are not real: Ignore whitespace collapses runs of spaces and tabs, which removes noise from re-indentation and trailing spaces; Ignore case treats `Hello` and `hello` as equal. Both normalise only for the comparison — the rows still display your original characters, so you never lose the spelling you typed.

Exact matching needs a table of lines × lines. That is instant up to about two thousand lines on each side and grows quadratically after that, so the tool caps the exact comparison there and falls back to a position-by-position pass, telling you it did. For whole repositories a terminal tool is the right choice; for an article draft, a contract or a config file it is never the constraint.

## Why the comparison should stay on your device

The texts people compare are private more often than not: a contract someone sent, a statement of purpose, a configuration file with credentials, source under an NDA. Sending both versions to a web service means that service now holds them. The Text Diff Checker on this site is a static page — the comparison runs in the browser tab, nothing is transmitted after the page loads, and it keeps working offline. Copy the `+`/`−` report into a message or ticket when you need to share the result.

## Where it helps in practice

Writers use it to see exactly what an editor changed in a draft they thought they knew. Translators compare two revisions of a passage. Developers review a patch without cloning a repository. And anyone who receives a "revised" version of an agreement they already signed can confirm in ten seconds whether the change is a comma or a clause.
