---
title: "PhotoCraft is an early-alpha Photoshop reimplementation in pure Rust, and it already reads PSDs"
description: "PhotoCraft is an Apache-2.0, clean-room rebuild of Photoshop in pure Rust. It opens real PSD files, runs a GPU compositor and exposes every action as a command, but it is early alpha with a large..."
pubDate: 2026-12-28
category: "Open Source"
tags: ["Open Source", "Rust", "Image Editing", "PSD", "Apache-2.0"]
heroImage: "/images/articles/photocraft-rust-photoshop-reimplementation.jpg"
heroAlt: "Abstract neon-lit stacked translucent planes suggesting image layers on a dark violet background"
author: "Salih Howto"
generator: n8n
topicKey: "gh-storytold-photocraft"
tldr:
  - "PhotoCraft is a clean-room reimplementation of Photoshop written entirely in Rust, licensed Apache-2.0 and hosted at github.com/storytold/photocraft."
  - "It targets real PSD files and claims re-saving keeps the render of 307 of the 309 psd-tools test files."
  - "Its compositor runs on wgpu (Metal, Vulkan, DX12, WebGPU), and every UI action is also a command reachable from a CLI, a JSON channel or an MCP server."
  - "The project labels itself early alpha and carries roughly 9,260 open issues against 86,331 stars, so treat it as a promising working prototype."
  - "It is aimed at people who want a native, offline, scriptable editor and are willing to tolerate rough edges."
faq:
  - q: "Is PhotoCraft really a Photoshop replacement?"
    a: "Not yet. The README describes it as an early alpha clean-room reimplementation of Photoshop, and the project carries around 9,260 open issues. It covers layers, masks, adjustment layers, layer styles, type, vectors and brushes, but the maintainers themselves flag the status as early alpha."
  - q: "What licence is PhotoCraft under?"
    a: "The repository metadata lists Apache-2.0, while the README badge reads MIT OR Apache-2.0. That is a dual-licence arrangement, and you should confirm which terms apply to the files you use before shipping anything derived from it."
  - q: "Can PhotoCraft open Photoshop PSD files?"
    a: "Yes, that is one of its main selling points. The README states that re-saving keeps the render of 307 of the 309 psd-tools test files, which is a concrete and testable claim rather than a marketing line."
  - q: "Does PhotoCraft work offline?"
    a: "Yes. It is a native application written in Rust with a GPU compositor on wgpu, and the README describes it as open source, offline and yours. There is no Electron shell or embedded web view in the core app."
  - q: "What does agent-ready mean for an image editor?"
    a: "Every action in the UI is also a command, so the same engine can be driven from the UI, a CLI, a JSON control channel or an MCP server. That makes it possible to script edits or let an AI agent operate the editor without screen scraping."
  - q: "Which platforms does PhotoCraft run on?"
    a: "The README badges list macOS, Windows, Linux, FreeBSD and Web. The compositor targets Metal, Vulkan, DX12 and WebGPU through wgpu, so the platform list follows from the graphics backend rather than from separate ports."
sources:
  - title: "storytold/photocraft on GitHub"
    url: "https://github.com/storytold/photocraft"
  - title: "PhotoCraft on getartcraft.com"
    url: "https://getartcraft.com/apps/photocraft"
  - title: "ArtCraft"
    url: "https://getartcraft.com/"
  - title: "LayerShop on GitHub"
    url: "https://github.com/SlavomirDurej/layershop"
  - title: "PhotoCraft Online"
    url: "https://photocraftonline.org/"
---

PhotoCraft is a clean-room reimplementation of Adobe Photoshop written entirely in Rust, published under Apache-2.0 at [storytold/photocraft](https://github.com/storytold/photocraft). It matters now because it is one of the few serious attempts to rebuild a professional image editor natively, offline and scriptable, and because its PSD compatibility claim is specific enough to check. The catch is equally specific: the project labels itself early alpha and carries roughly 9,260 open issues against 86,331 stars.

## What PhotoCraft actually is

PhotoCraft describes itself in the README as an open-source, clean-room reimplementation of Adobe Photoshop, rebuilt in pure Rust. The phrase clean-room matters. It means the code was written from scratch against observed behaviour rather than ported from Adobe's source, which is the only defensible way to build a compatible editor without touching proprietary code.

The repository was created on 30 September 2026 and last pushed on 28 December 2026, so this is a project roughly three months old. In that window it has accumulated 86,331 stars and 14,880 forks, numbers that say more about appetite for a Photoshop alternative than about code maturity.

The feature list is not small. Layers, masks, adjustment layers, layer styles, type, vectors, brushes and real PSD files are all named as working. The README counts 19 adjustment layers, including Curves with per-channel editing, Levels with a live histogram, Black and White, Channel Mixer, Gradient Map, Photo Filter, Selective Color and Color Lookup for .cube, .3dl and .look files.

It is worth pausing on what that list implies. Adjustment layers are the part of Photoshop that most clones skip, because they require a document model that can hold non-destructive operations as first-class objects rather than baking pixels. Supporting 19 of them, including the lookup-table family that colourists rely on, means the underlying document model is doing real work rather than approximating a layer stack.

There is a homepage at [getartcraft.com/apps/photocraft](https://getartcraft.com/apps/photocraft), and the project sits inside a wider umbrella called ArtCraft, which the README describes as a community of artists across digital, generative, music and games work. The app icon is an engraved nine-tailed fox on a blue tile, and the package identifier is ai.storyteller.photocraft.

The honest framing is this: PhotoCraft is a working prototype of a very large idea, released early and in public. The README's own status badge says early alpha, and the issue count backs that up.

## How the engine is put together

The central design decision is that PhotoCraft is 100% Rust with no Electron and no embedded web view. The README is blunt about this: a GPU compositor on wgpu, copy-on-write tiles, multithreaded filters, and no waiting.

wgpu is the abstraction layer that lets one compositor target Metal on macOS, Vulkan on Linux and FreeBSD, DX12 on Windows, and WebGPU in the browser. That single choice explains the platform badge list of macOS, Windows, Linux, FreeBSD and Web: the ports follow the graphics backend rather than existing as separate codebases.

Copy-on-write tiles are the mechanism behind live editing. When you stack a Curves adjustment on top of a layer, the engine does not rewrite the original pixels. It tracks new tile versions, which is why the README can say your original pixels never change and mean it literally.

The practical consequence is worth spelling out. Because edits produce new tile versions rather than mutating the base, an adjustment can be toggled, reordered or deleted without a destructive pass over the image, and the cost of a change scales with the tiles actually affected rather than the size of the canvas. That is the same reasoning that makes the non-destructive adjustment layer list plausible rather than aspirational.

Multithreaded filters matter more than they sound. Image filters are embarrassingly parallel, and running them across cores is the difference between a slider that responds and a slider that stutters. Combined with a GPU compositor, this is the architecture a modern editor should have.

The most unusual part is the command layer. Every action is a command, so the same engine can be driven from the UI, a CLI, a JSON control channel or an MCP server. The screenshots in the README were rendered offscreen through that control channel, which is a neat proof that the UI and the automation path share one code path.

That last point deserves emphasis because it is where most automation stories fall apart. When a script path is a separate implementation, it drifts from the interactive one and quietly produces different output. Here the claim is structural: the same command executes whether a human clicked a menu or a script sent JSON, so a batch job and a manual edit should agree. It also means the MCP server is not a bolted-on wrapper but a thin adapter over the existing command surface, which is the only version of an agent-ready editor that is likely to stay in sync.

## PSD support and the 307 of 309 claim

The single most concrete number in the README is this: re-saving keeps the render of 307 of the 309 psd-tools test files. That is a real benchmark against a public test corpus, not a vague compatibility promise.

It also tells you what is still broken. Two files out of 309 do not round-trip cleanly. For a project this young, that is a good result, but it is not the same as guaranteed fidelity on the layered documents a working designer has accumulated over a decade.

Round-tripping is the right test to care about. Anyone can open a PSD and flatten it. The hard part is reading layers, masks, adjustment layers and layer styles, letting you edit them, and writing them back so the file still renders correctly in Photoshop.

A useful way to read the number is as a rate rather than a verdict. Roughly 99 percent of a public corpus survives a save cycle, which suggests the parser and writer handle the common cases well and the failures are likely concentrated in edge cases. But a test corpus is not a workload. It is a set of files chosen by other people, and your documents carry whatever unusual combinations of blend modes, masks and styles you have accumulated.

If your workflow depends on handing files back to colleagues on Adobe's tools, test your own documents before you commit. The 307 figure is encouraging, but your files are not in that corpus.

## Who it is for, and who should wait

The clearest audience is developers and technical artists who want a native, offline editor they can script. The command layer, JSON control channel and MCP server are aimed squarely at people who would rather write a script than click a menu.

A second audience is anyone who needs Photoshop's muscle memory without Adobe's licensing. The README says the menus, shortcuts, panels and tools are where your hands expect them, from Command-J to Shift-Command-D. If you know Photoshop, you already know PhotoCraft.

A third group is people who care about offline operation and local ownership of their files. A native Rust app with no web view is a different proposition from a browser editor, and the README leans on that distinction deliberately.

Who should wait? Anyone in a production pipeline with deadlines. Early alpha means crashes, missing features and behaviour changes between pushes. The issue count of roughly 9,260 is not a rounding error.

Photographers doing simple colour correction might also find the learning curve steeper than they need. PhotoCraft is built around Photoshop's model of layers and adjustments, which is powerful but not the simplest path to a quick crop and a brightness nudge.

There is a fourth group worth naming: people who are already comfortable with a scripting-first workflow and who treat the editor as a component rather than a destination. For them the command layer is the product, and the UI is a debugging surface. That is a narrower audience than the star count suggests, but it is the one the architecture is actually optimised for.

## Where it breaks and what the trade-offs are

The obvious risk is maturity. A repository created at the end of September 2026 and still labelled early alpha in December is moving fast, and fast-moving software breaks. Expect regressions, incomplete dialogs and features that exist but misbehave.

The issue queue is the second risk. With around 9,260 open issues, triage is a real problem. Some of those will be duplicates, some will be feature requests, and some will be genuine bugs. Sorting them is work the maintainers have not finished.

The licence needs a careful read. Repository metadata lists Apache-2.0, while the README badge reads MIT OR Apache-2.0. Dual licensing is common in Rust projects and generally permissive, but if you plan to redistribute PhotoCraft inside a product, confirm which terms apply to the specific files you use.

There is also a naming problem in the wider ecosystem. Search results for PhotoCraft turn up unrelated projects, including an iOS app called PhotoCraft AI Photo Editor on the [App Store](https://apps.apple.com/us/app/photocraft-ai-photo-editor/id6756682393), a browser editor at [photocraftonline.org](https://photocraftonline.org/), and a ComfyUI-adjacent project called [LayerShop](https://github.com/SlavomirDurej/layershop). None of them are this repository. Check the URL before you download anything.

One more trade-off: clean-room reimplementation means compatibility is pursued by observation, not by specification. When Adobe changes PSD behaviour, PhotoCraft has to catch up by testing, and that lag is structural.

That structural lag has a second edge. Because the compatibility surface is defined by what has been observed and tested, the project cannot promise ahead of time that a given feature of the format is handled. It can only report what its corpus says today. For a user, that means compatibility is always a snapshot, and the snapshot is only as good as the next release.

## What to do about it

If you want to evaluate PhotoCraft this week, here is a concrete sequence.

1. Clone or download from [the repository](https://github.com/storytold/photocraft) and build it yourself, so you know exactly which commit you are running.
2. Open three of your own PSD files, not the test corpus, and re-save each one. Then open the re-saved file in Photoshop or another tool and compare renders.
3. Try one real task end to end: a masked Curves adjustment on a photo, saved as PSD, reopened, and checked.
4. Drive the same task through the CLI or the JSON control channel. If the automation path works, the agent-ready claim is real for your use case.
5. Read the licence files in the repository and confirm whether Apache-2.0 or the MIT-or-Apache dual grant applies to what you plan to ship.
6. Skim the open issues for your platform and your file types before you file a bug, because someone probably already has.

If you are a developer with time to contribute, the highest-value work is probably triage and PSD compatibility testing, not new features. The two failing files out of 309 are a concrete target.

A note on step two: compare renders rather than trusting the absence of an error dialog. A file can open and save without complaint and still lose a blend mode or a mask that only shows up when you look at the result. The point of the exercise is to find that difference on your own terms, before a deadline finds it for you.

## The bottom line

PhotoCraft is a genuinely interesting piece of engineering: a pure Rust, GPU-composited, offline image editor that reads real PSD files and exposes every action as a command. The 307-of-309 round-trip result is the kind of claim that deserves attention, and the wgpu architecture is the right foundation. But it is early alpha, with roughly 9,260 open issues and a licence badge that does not quite match the repository metadata. Try it on your own files before you trust it with your work, and treat it as a promising prototype rather than a finished replacement.
