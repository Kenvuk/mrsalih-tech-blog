---
title: "Freefall is a voice agent for your desktop that runs on any model"
description: "Freefall is an MIT-licensed voice and screen agent for macOS, with Windows and Linux in preview. It streams your screen and voice, starts acting while you talk, and works with any model."
pubDate: 2026-12-30
category: "Open Source"
tags: ["Open Source", "AI Agents", "macOS", "Voice Control", "MIT Licence"]
heroImage: "/images/articles/freefall-open-source-voice-screen-agent.jpg"
heroAlt: "A cut-paper desktop monitor with a microphone beside it and a looping arrow that turns into a clicking cursor entering"
author: "Mr Salih"
generator: n8n
topicKey: "gh-walidboulanouar-freefall"
tldr:
  - "Freefall is an MIT-licensed voice and screen agent for macOS 14+ on Apple silicon, with Windows and Linux builds in preview."
  - "It streams your screen and voice to any model you choose, including OpenAI, Anthropic, Gemini, OpenRouter or a local model."
  - "A fast decision model handles quick judgments while a larger model plans, so it can start acting before you finish speaking."
  - "The project is two weeks old and already has 47,564 stars, 7,771 forks and 1,914 open issues, which is a lot of surface area to maintain."
  - "The README warns about look-alike sites and repos, and asks users to verify downloads against the release SHA256SUMS and SBOM."
faq:
  - q: "What is Freefall?"
    a: "Freefall is an open-source voice and screen agent for the desktop. You speak a request, it reads your screen, and it clicks or types to carry it out. The code is on GitHub under the MIT licence, and the project describes itself as an alternative to OpenAI Skydive."
  - q: "Which operating systems does Freefall support?"
    a: "Version 0.6.0 ships for macOS, Windows and Linux. macOS 14 or later on Apple silicon is the supported Mac setup, and Intel Macs are not supported. Windows and Linux are labelled as preview builds, and the Windows MSI is not signed yet."
  - q: "Do I need an API key to use Freefall?"
    a: "No. The setup window lets you pick a model and paste its key, or choose Demo mode, which needs no key. You can point it at OpenAI, Anthropic, Google Gemini, OpenRouter or a model running on your own machine."
  - q: "How do I stop Freefall if it starts doing the wrong thing?"
    a: "Press Esc twice. The README says this stops it at any time. The app lives in the menu bar, and you can also open it from Applications or Spotlight if the icon is hidden by a full menu bar or the camera notch."
  - q: "Is Freefall safe to install?"
    a: "The maintainers say the only official downloads are the release assets on GitHub, the one-line installer from the project's GitHub Pages site, and freefall.run. Every release file is built in CI and comes with SHA256SUMS and an SBOM, and the README asks you to check each download against them."
  - q: "What licence is Freefall under?"
    a: "MIT. That means you can use, copy, modify and redistribute the code, including in commercial products, as long as you keep the copyright notice and licence text. The licence covers the code, not the models you connect it to."
sources:
  - title: "walidboulanouar/freefall on GitHub"
    url: "https://github.com/walidboulanouar/freefall"
  - title: "Freefall releases"
    url: "https://github.com/walidboulanouar/freefall/releases"
  - title: "Freefall issues"
    url: "https://github.com/walidboulanouar/freefall/issues"
  - title: "Freefall website"
    url: "https://freefall.run"
---

Freefall is an open-source voice and screen agent for the desktop, published under the MIT licence at [walidboulanouar/freefall](https://github.com/walidboulanouar/freefall). You speak a request, it watches your screen, and it clicks or types to carry it out. It matters now because the project went from creation on 15 December 2026 to 47,564 stars and version 0.6.0 on 30 December, and because it does the same job as a hosted product while letting you pick the model.

## What Freefall actually is

Freefall is a desktop app that sits in your menu bar and listens for a shortcut. The default talk shortcut is Control+Space, and you can hold it in any app and say what you want. The README's example is "open Calculator".

The app is written in Python, with Swift and SwiftUI for the Mac shell. The repository topics list MCP, computer-use, desktop-agent and screen-agent alongside macOS, Windows and Linux. The homepage is [freefall.run](https://freefall.run).

Version 0.6.0 ships for all three platforms. On Mac it needs macOS 14 or later on Apple silicon, and Intel Macs are not supported. The Windows MSI is not signed yet, and the Linux AppImage is labelled preview.

The project positions itself as "the #1 open-source alternative to OpenAI Skydive", and the tagline is "Talk, it clicks." That framing tells you what it is competing with: a hosted agent that watches your screen and acts on it.

What separates it from a plain voice assistant is the screen. Freefall reads what is on your display, so a request like "click the second email" has something to point at. A voice-only assistant would need you to describe the layout yourself.

That difference changes the kind of request you can make. With a voice-only tool you have to translate what you see into words: the third item in the list, the button next to the search box, the field below the address. With Freefall you can point at the screen with your sentence instead of describing it, because the screen is already part of the input. The cost is that the same capability is what makes screen access the central trade-off later in this piece.

## How it works in practice

The README describes a pipeline rather than a single model call. Freefall streams your screen and your voice, starts acting while you are still talking, and hands quick judgments to a fast decision model so the big model only plans.

The split matters for latency. A large model is good at planning a multi-step task and slow at deciding whether a button is where you think it is. A small model can answer the second question in time to be useful.

You choose the model. The README lists OpenAI, Anthropic, Google Gemini, OpenRouter, and a model running on your own machine. The first-run window asks you to pick one and paste a key, or to pick Demo mode, which needs no key.

Setup is a guided window. You agree to what is sent and to whom, then turn on the permissions the app asks for. Those permissions are the part that lets it click and type on your behalf.

The install path on Mac is one line in Terminal: `curl -fsSL https://walidboulanouar.github.io/freefall/install.sh | sh`. The script checks the SHA-256 before it installs anything and does not use sudo. There is also a DMG on the releases page, and Homebrew is not published yet.

From source you need the Command Line Tools and Python 3.11 or later. That is a low bar for a project that ships a signed-looking Mac app, and it means you can read the code before you run it.

Reading the code before you run it is worth more here than it sounds. The app takes screen and voice input and then acts on your behalf, so the interesting questions are not only about features but about what leaves your machine and where it goes. The Python source and the consent screen answer those questions in a way a closed binary does not. If you are evaluating Freefall for a team, the practical path is to clone it, read the pipeline, and decide whether the consent screen matches what the code actually sends.

## Who it is for, and who should wait

Freefall fits people who already pay for a model and want an agent that uses it. If you have an OpenAI or Anthropic key, or you run a local model, the app does not add a second subscription.

It also fits people who care where their screen goes. The README makes you agree to what is sent and to whom during setup, which is more explicit than most desktop agents. If you point it at a local model, the screen stream stays on your machine.

Developers are a second audience. The MIT licence and Python code make it reasonable to read, fork or embed. The topics list MCP, which suggests the project expects to plug into tool servers rather than hard-code every action.

MCP is the part to watch if you want to extend it. A tool-server interface means the agent's reach can grow by adding servers rather than by patching the app, which is how a small project covers a lot of workflows without writing every integration itself. It also means the set of things the agent can do is not fixed by the release you installed.

The people who should wait are on Intel Macs, because they are not supported. Anyone on Windows should know the MSI is unsigned, which will trigger a warning. Linux users get an AppImage labelled preview, so expect rough edges.

A fourth group should wait: anyone who needs an agent that has been tested against their workflow for months. This repository is fifteen days old. The issue count below explains why that matters.

## The trade-offs you are accepting

Screen access is the big one. An agent that reads your display sees your email, your bank tab and your private messages. Freefall asks for permission, but permission is a switch, not a guarantee about what the model provider does with the stream.

Acting while you talk is fast and slightly unnerving. The README tells you to press Esc twice to stop it at any time, which is a useful control, but you are still watching an agent click before your sentence is finished.

Model choice cuts both ways. A local model keeps data on your machine and is usually weaker at planning. A frontier model plans better and sees your screen. You are trading privacy against capability, and the app does not decide that for you.

The issue tracker is the third trade-off. At the time of writing the repository shows 1,914 open issues against 47,564 stars and 7,771 forks. That ratio is normal for a project that grew in two weeks, and it also means the maintainers are behind.

Finally, the name is crowded. The README names freefall.site, freefall.sh, freefallcheck.com and a look-alike repository as not theirs, and says not to download from them. That warning exists because people have been confused.

Taken together, these trade-offs point at one habit. Decide before you install what you are willing to let the agent see, and pick the model with that decision in mind rather than after. A local model for private work and a hosted model for planning-heavy work is a reasonable split, and the app lets you make it.

## Licence, downloads and the look-alike problem

Freefall is MIT licensed. You can use it commercially, modify it and redistribute it, provided you keep the copyright notice and the licence text. The licence covers the code, not the models or the APIs you connect to.

Downloads are the part to get right. The README says the only official sources are the release assets at [the releases page](https://github.com/walidboulanouar/freefall/releases), the one-line installer from the project's GitHub Pages site, and freefall.run.

Every release file is built in CI and ships with `SHA256SUMS` and an SBOM. The README asks you to check each download against the checksums before installing. That is a short step and it is the difference between running the project and running someone's copy of it.

If you find a repo or site using the Freefall name that is not on that list, the README asks you to report it in [an issue](https://github.com/walidboulanouar/freefall/issues).

The licence question people actually ask is about the model. MIT does not grant you rights to OpenAI's or Anthropic's models. Those are governed by your own account and their terms, and Freefall is just a client.

## What the numbers say about the project

The repository was created on 15 December 2026 and last pushed on 30 December 2026. In that window it reached 47,564 stars and 7,771 forks, with 1,914 open issues.

Stars are a signal of attention, not of quality. A project that gains this much attention in two weeks attracts users faster than it attracts maintainers, and the open issue count is the visible result.

Fork count is high relative to stars, which usually means people are trying to change the code, not just bookmark it. Some of those forks will be experiments, some will be fixes that never land upstream.

The release cadence is fast. Version 0.6.0 landed on 30 December, the same day as the last push. Fast releases are good for fixes and hard for anyone who needs a stable target.

None of this is a reason to avoid the project. It is a reason to read the issue tracker before you depend on it for work you cannot redo.

## What to do about it

If you want to try Freefall this week, here is a short sequence.

1. Install from the official releases page or the one-line installer, then check the download against the release `SHA256SUMS` before you open it.
2. Start in Demo mode, which needs no key, and ask it to do something harmless like opening Calculator. Watch how early it starts clicking.
3. Turn on screen and voice permissions only after you have read the consent screen about what is sent and to whom.
4. Learn the stop control. Pressing Esc twice halts the agent, and you should try it once on purpose.
5. If you use a local model, point Freefall at it first and compare the planning quality against a hosted model before you decide.
6. Keep an eye on the issue tracker for the things you hit. With 1,914 open issues, reporting a bug is more useful than a silent workaround.

If you are on an Intel Mac, do not install it. The README says Intel Macs are not supported, and there is no point fighting that.

If you are on Windows, expect the unsigned MSI warning. If you are on Linux, treat the AppImage as a preview and keep a working setup to fall back to.

## The bottom line

Freefall is a real MIT-licensed desktop agent that does what the hosted alternatives do, and it lets you pick the model, which is the part worth caring about. It is also fifteen days old with 1,914 open issues and a README that has to warn about look-alike downloads. If you already pay for a model and want to see how screen agents feel, install it, check the checksum, and start in Demo mode. If you need something to run unattended on a work machine, wait for the issue count to come down.
