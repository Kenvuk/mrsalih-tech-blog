---
title: "CleanYourTV disables the bloat on Android TV over Wi-Fi, with no root"
description: "CleanYourTV is a Python tool that disables ads and bloatware on Android TV and Google TV over ADB, then installs a 609 KB Apple TV-style launcher. No root, one-line restore, and a licence that is..."
pubDate: 2026-12-28
category: "Open Source"
tags: ["Open Source", "Android TV", "Google TV", "ADB", "Privacy", "Debloat"]
heroImage: "/images/articles/cleanyourtv-debloat-android-tv-wifi.jpg"
heroAlt: "Abstract neon geometric illustration of a television form breaking into clean stacked rectangles against a dark violet"
author: "Salih Howto"
generator: n8n
topicKey: "gh-gathin23-cleanyourtv"
tldr:
  - "CleanYourTV connects to an Android TV or Google TV over Wi-Fi using Android's debug bridge, disables manufacturer telemetry and ad packages with pm disable-user, and installs a small replacement launcher."
  - "Nothing is uninstalled, so a one-line restore script can undo every change. No root and no cable are required."
  - "The repository reports 67,158 stars, 8,994 forks and 156 open issues, and was created on 2026-10-17."
  - "The licence field reads NOASSERTION, which means GitHub could not identify a standard licence. Check the repo before you redistribute or bundle it."
  - "It does not run on Samsung, LG, Roku, Vizio or Hisense VIDAA TVs, and it publishes no app in any app store."
faq:
  - q: "Does CleanYourTV work on Samsung, LG or Roku TVs?"
    a: "No. It relies on Android's debug bridge, which those platforms do not expose. The project's own README points owners of Samsung, LG, Roku, Vizio and Hisense VIDAA sets to a separate page at cleanyour.tv/not-android for turning off tracking with the remote."
  - q: "Do I need to root my TV or buy a cable?"
    a: "Neither. You enable USB debugging in the TV's developer options, allow your computer once over the same Wi-Fi network, and the rest is standard Android tooling. The README states plainly that there is no root, no cable and nothing uninstalled."
  - q: "Can I undo it if something breaks?"
    a: "Yes, in principle. Because the tool disables packages with pm disable-user rather than uninstalling them, a restore script can re-enable every step. The repository backs up the list of installed packages and settings before it changes anything."
  - q: "What licence is CleanYourTV under?"
    a: "GitHub reports the licence as NOASSERTION, which means it could not match the repository's licence file to a known standard licence. That is a real caveat if you plan to fork it, ship it in a product or bundle it into another app. Read the licence file in the repository before you do."
  - q: "Do I need a coding assistant to use it?"
    a: "No, but the quickest path assumes one. The README's three-step quick start is written for a coding assistant on a computer with Python 3, a JDK from 17 through 22 and Android SDK platform tools. You can run the same commands by hand, or use one of the community apps for Android phones, Mac and Windows."
  - q: "Will a firmware update bring the ads back?"
    a: "Assume yes. The README keeps a dedicated section on what happens after a firmware update, because a system update can re-enable packages you disabled or reset the default home screen. Re-running the tool is the usual fix, but check the repository's guidance for your model first."
sources:
  - title: "Gathin23/cleanyourtv on GitHub"
    url: "https://github.com/Gathin23/cleanyourtv"
  - title: "CleanYourTV homepage"
    url: "https://cleanyour.tv"
  - title: "CleanMyTV, a community app built from CleanYourTV"
    url: "https://github.com/wingedpanther/cleanmytv"
  - title: "CleanYourQuest, inspired by CleanYourTV"
    url: "https://github.com/nlhomme/cleanyourquest"
---

CleanYourTV is a Python tool that connects to an Android TV or Google TV over Wi-Fi, disables the manufacturer's ad and telemetry packages with Android's own debug bridge, and installs a small replacement launcher styled after Apple TV. Nothing is uninstalled, no root is needed, and a one-line restore script undoes every change. It matters now because it has become one of the most-forked TV utilities on GitHub, and because the thing it fixes, a home screen that sells ad space before it shows your apps, is standard on most sets sold today.

## What the repository actually is

The project lives at [Gathin23/cleanyourtv](https://github.com/Gathin23/cleanyourtv), with a homepage at [cleanyour.tv](https://cleanyour.tv). GitHub reports 67,158 stars, 8,994 forks and 156 open issues. It was created on 2026-10-17 and last pushed on 2026-12-27, so the code is moving daily.

The README's own card claims support for 565 TV models across 153 brands, in 36 languages, with a 609 KB launcher. It also claims the number one trending repository of the week for October 19 to 25, 2026, via trendshift.io. Treat those as the project's claims rather than audited figures.

The repository topics tell you the shape of it: adb, adblock, android-tv, android-tv-launcher, apple-tv, bloatware-removal, debloat, fire-tv, google-tv, launcher, privacy, smart-tv, sony-bravia, tcl. Two of them are less technical: claude-code and vibe-coding. The project is explicit that its fast path is written for a coding assistant.

There is a story page at cleanyour.tv/story describing how a fix for the author's parents' TV turned into the project. The README is translated into more than twenty languages, which is unusual for a utility this young and suggests a genuinely international user base.

One thing to get straight early: the project publishes no app in any app store. The README warns that other domains using the name, such as cleanyourtv.com and clean-your-tv.net, are not run by the project. If you find a CleanYourTV app in a store, it is not theirs.

## How it works under the hood

Android TVs ship with the same debug bridge as Android phones. You switch on USB debugging in the TV's developer options, allow your computer once, and from there the tooling is ordinary Android debugging over the network.

The process has three steps, and the README lays them out in a table. First, back up the list of installed packages and settings. Second, disable the manufacturer's telemetry, ad services, content rows and preloaded junk using pm disable-user. Third, install a small native launcher and make it the default home screen.

The choice of pm disable-user is the important design decision. It marks a package as disabled rather than deleting it, so the restore script can reverse every step. That is why the README can promise no root, no cable and nothing uninstalled, and mean all three literally.

Bloat differs by brand, so the tool does not ship a single hardcoded list. The prompt has your coding assistant discover what is installed on your specific TV and ask before touching anything you might actually use. That is a sensible default for a tool aimed at people who do not want to brick a television.

The quick start assumes a computer on the same Wi-Fi as the TV, with a shell, Python 3, a JDK from 17 through 22, and Android SDK platform tools. If you would rather not involve a coding assistant, the README has a section on doing the three steps by hand with the same commands.

A few practical notes on that setup, since they are where most first attempts stall:

- The computer and the TV must be on the same network. A guest VLAN or an isolated Wi-Fi network will block the debug bridge even though both devices have internet access.
- The JDK range is narrow on purpose. A JDK outside 17 through 22 is the most common reason the tooling fails before it ever reaches your TV.
- The one-time allow prompt appears on the television itself, not on your computer. If you miss it, the connection simply times out and looks like a network fault.
- The backup step is the only thing standing between a bad decision and a factory reset, so confirm the files exist on your computer before approving any changes.

## Who it is for, and who it is not for

The core audience is someone with an Android TV or Google TV set who is tired of a home screen that leads with sponsored rows. That covers a lot of Sony Bravia, TCL and Xiaomi hardware, plus Google's own Chromecast-style devices.

It is also for people who do not want to install anything from an app store. The project deliberately ships no store app, and the community apps it points to are described as free and open source, built by independent developers on the same TV lists.

It is not for Samsung, LG, Roku, Vizio or Hisense VIDAA owners. Those platforms do not expose Android's debug bridge, so the tool cannot run there. The README sends those readers to cleanyour.tv/not-android for remote-based ways to turn off tracking, which is an honest answer rather than a workaround.

It is not for anyone who wants a one-click consumer product. The README's own framing is a prompt for a coding assistant that takes about fifteen minutes, and the manual path needs Python, a JDK and platform tools on a computer. If that sentence makes you tired, use one of the community apps instead.

It is also not for the risk-averse. You are enabling debugging on a television and changing its default home screen. The restore path is real, but you should be comfortable with that before you start.

## The trade-offs nobody puts on the banner

The first trade-off is that you are trusting a prompt to decide what counts as bloat. The project mitigates this by asking before touching anything you might use, but the judgement still happens on your TV, driven by a model's reading of a package list. Read what it proposes before you approve it.

The second is firmware updates. A system update can re-enable packages you disabled or reset the default home screen. The README keeps a dedicated section on what happens after a firmware update, which tells you this is common enough to document.

The third is the licence. GitHub reports the repository's licence as NOASSERTION, meaning it could not match the licence file to a known standard licence. For a personal debloat that may not matter. For a fork, a bundled community app or anything commercial, it matters a great deal.

The fourth is the Apple TV look. A launcher that imitates another company's interface is a design choice, not a legal opinion, and the project is careful to describe it as looking like Apple TV rather than being affiliated with it.

The fifth is scale. With 156 open issues and near-daily pushes, this is a fast-moving project. Expect rough edges on less common models, and expect the package lists to change as brands ship new firmware.

## What to do about it

If you want to try it this week, here is a sensible order of operations.

1. Confirm your set is Android TV or Google TV. If it is Samsung, LG, Roku, Vizio or Hisense VIDAA, stop and use the remote-based guidance instead.
2. Read the licence file in the repository before you fork, bundle or redistribute anything. NOASSERTION is not the same as MIT.
3. Back up first. The tool does this as step one, but check that the package list and settings file actually landed on your computer.
4. Use the manual path if you do not want a coding assistant reading your package list. The commands are published in the README.
5. Approve changes one at a time. When the assistant asks whether a package is something you use, answer honestly rather than accepting everything.
6. Note the restore command before you need it. Write it down somewhere you will find it after a firmware update.

If you would rather not touch a terminal at all, the community apps listed on cleanyour.tv/app are the lower-effort route. They are built by independent developers on the same lists, so they inherit the same trade-offs, including the licence question.

## The licence question, and why it matters here

NOASSERTION is GitHub's way of saying it looked at the repository's licence file and could not identify a standard licence. It does not mean there is no licence. It means the terms are not machine-recognisable, and possibly not standard.

For a person debloating their own television, that is mostly academic. You are running the tool locally against hardware you own, and the project's own instructions are what you follow.

For anyone building on top of it, the picture changes. The README points to community apps made by independent developers, and there are forks such as [cleanmytv](https://github.com/wingedpanther/cleanmytv) and an inspired project for Meta Quest headsets at [cleanyourquest](https://github.com/nlhomme/cleanyourquest). If you are shipping any of that, read the licence file directly and ask the maintainer if the terms are unclear.

That is not a criticism of the project. Plenty of fast-moving repositories start without a tidy licence and fix it later. It is simply the one thing you cannot infer from the star count.

## The bottom line

CleanYourTV is a narrow, well-aimed tool: it uses Android's own debug bridge to disable ad and telemetry packages on a TV, installs a small replacement launcher, and leaves a one-line restore behind. The disable-rather-than-uninstall design is the reason it can make that promise honestly, and the brand-aware discovery step is the reason it does not brick sets it has never seen. It is not for Samsung, LG, Roku, Vizio or Hisense VIDAA owners, and it is not a consumer app. If you own an Android TV or Google TV, are comfortable with a terminal or a coding assistant, and want the sponsored rows gone, it is worth an evening. Read the licence file first, and write down the restore command before you need it.
