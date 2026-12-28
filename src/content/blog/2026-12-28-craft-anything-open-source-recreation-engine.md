---
title: "Craft Anything studies an app, then has an agent build your own in Rust"
description: "Craft Anything is an Apache-2.0, pure-Rust engine that inspects a website, app or game and has a coding agent rebuild it. It is early alpha, and the licence split is the first thing to check."
pubDate: 2026-12-28
category: "Open Source"
tags: ["Open Source", "Rust", "AI Agents", "Licensing", "Developer Tools"]
heroImage: "/images/articles/craft-anything-open-source-recreation-engine.jpg"
heroAlt: "A raven on a stack of magnifying glasses beside a half-built cardboard model house, a measuring tape and a clipboard o"
author: "Mr Salih"
generator: n8n
topicKey: "gh-storytold-craft-anything"
tldr:
  - "Craft Anything is a 100 percent Rust engine that inspects a website, app or game and drives a coding agent to build a new version of it."
  - "It ships 320 inspection tools, each a CLI command and an MCP tool, and inspection works without any AI model."
  - "The repository is Apache-2.0 while the README badge says MIT or Apache-2.0, so the licence terms need checking before commercial use."
  - "It is labelled early alpha, with 734 open issues and a first release in late October 2026."
  - "The tool checks a build against the original at three screen widths, but it does not settle whether you are allowed to copy the target."
faq:
  - q: "What does Craft Anything actually do?"
    a: "You point it at a website, desktop app, phone app, game or file, and it inspects how that target is built and what it does. A coding agent then builds a new project in the stack you name, and the tool compares the result with the original and refines it. The README describes four steps: study, build, check, ready."
  - q: "Is Craft Anything free and open source?"
    a: "The repository is public and the GitHub metadata lists Apache-2.0. The README badge says MIT or Apache-2.0, which is a different arrangement. Read the LICENSE files in the repository before you ship anything built on it."
  - q: "Do I need an AI model to use the inspection tools?"
    a: "No. The README says no AI is needed to inspect, and the 320 tools are each a CLI command and an MCP tool. The coding agent only enters the picture when you ask it to build or refine a project."
  - q: "Can I use it to clone someone else's website or game?"
    a: "The tool will attempt it, but the licence of the target is a separate question the software does not answer. Rebuilding a game's gameplay or a site's layout can reproduce copyrighted expression. Treat the output as a starting point and check the original's terms."
  - q: "What platforms does it run on?"
    a: "The README badges list macOS, Windows, Linux, FreeBSD and the web. It is written in Rust and the repository describes the engine as clean-room."
  - q: "How stable is it right now?"
    a: "The badge says early alpha. The repository was created on 31 October 2026 and has 734 open issues against 11,044 forks, so expect rough edges and fast movement."
sources:
  - title: "Craft Anything: understand how any software works, and craft your own"
    url: "https://github.com/storytold/craft-anything"
  - title: "Show HN: I built a Cargo-like build tool for C/C++"
    url: "https://github.com/randerson112/craft"
  - title: "storytold/craft-anything — README"
    url: "https://github.com/storytold/craft-anything#readme"
---

Craft Anything is an open-source engine that inspects a website, app or game, then hands the findings to a coding agent that builds a new version of it. It is written in pure Rust, published under Apache-2.0 on GitHub, and labelled early alpha. It matters now because it turns "recreate this thing" from a vague prompt into a loop with evidence: study, build, check, refine.

## What the repository actually is

The project lives at [storytold/craft-anything](https://github.com/storytold/craft-anything) and describes itself as "an open-source, clean-room engine in pure Rust." The README's one-line pitch is that you can see how any website, app or game works and then have AI build your own version.

By the numbers on the repository page: 56,647 stars, 11,044 forks, 734 open issues. It was created on 31 October 2026 and last pushed on 28 December 2026, so the code is moving daily. The listed language is Rust.

Those numbers deserve a moment of interpretation, because they are not the usual shape. A star count in the five figures against a two-month-old repository is a signal about attention, not about stability. The fork count is proportionally high, which usually means people are trying to run it rather than merely bookmarking it, and the open issue count is high in absolute terms but low relative to the forks. Read together, the three figures describe a project that many people have opened and a smaller number have used hard enough to file against.

The branding is ArtCraft. The repository points to getartcraft.com and a Discord community, and the README frames ArtCraft as "a community of artists from all walks of life." That framing matters for who the tool is aimed at: people who want to make things, not only engineers.

The README is translated into a long list of languages, including Japanese, Simplified and Traditional Chinese, Korean, Spanish, French, Italian, Vietnamese, Portuguese, Thai and Turkish. A project that ships fourteen translations in its first two months is optimising for reach, not for a narrow developer audience.

The engine is described as clean-room, meaning the rebuild is produced from inspection and behaviour rather than from copied source. That is a claim about method, not a legal shield, and I will come back to it.

## How the four-step loop works

The README lays out four steps, and the order is the interesting part. You point the tool at a target, say what you want, and press Start.

1. **Study.** The tool inspects the original: its pages at every width, its code, its files, how it runs.
2. **Build.** A coding agent builds a new project in the language, framework or engine your request names, or a sensible default.
3. **Check.** The build is compared with the original and the mismatches are listed.
4. **Ready.** You open, play or preview the result, or ask for changes and it refines.

Step one is where most of the engineering sits. The README advertises 320 tools, each one a CLI command and an MCP tool, so any agent can drive the same engine the app uses. It also states plainly that no AI is needed to inspect.

That last sentence is worth unpacking, because it is the strongest claim in the README. A tool surface exposed both as a CLI command and as an MCP tool means the same capability is reachable from a terminal, from a script, or from an agent that speaks the protocol. It means the inspection layer is not tied to a particular model or vendor. It also means you can audit what the engine found before any generation happens, which is the difference between a tool you can reason about and a black box that returns a folder.

Step three is the part that separates this from a chat window. The README says every build is compared with the original, and the screenshot caption describes a website project where "the check lists what doesn't match yet and how alike each page is." Pages are compared at three screen widths.

For games, the check uses the game's own self-test. For apps, it uses the app's runs. That is a behavioural comparison, not a pixel diff, and it is the right choice for anything with state.

A worked example makes the distinction concrete. Suppose you ask for a rebuild of a small browser game. A pixel diff would flag every frame where a sprite sits one pixel off, and would say nothing about whether the player can actually lose. A behavioural check runs the game's own self-test, so the mismatch list reads more like "the jump arc is shorter" or "the second level does not load" than like a wall of red rectangles. The same logic applies to an app: a run either reaches the state it should or it does not, and the report can name the state.

The README also mentions an approval card that asks before running a command, and a plan view showing how many steps are done. Those are small interface decisions that make a long agent run legible.

Legibility is the point. An agent that runs for twenty minutes and then hands you a folder is hard to supervise, because you cannot tell where it went wrong. An approval card turns the run into a sequence of decisions you can accept or reject, and a plan view tells you how far along the sequence is. Neither feature makes the output better on its own. Both make it easier to stop a run that has gone off course before it has spent an hour going further.

## Who this is for, and who it is not for

The README's own framing is artists. Painters, photographers, filmmakers, illustrators, designers, animators and hobbyists are named explicitly, along with "people who picked up a pencil last week." The pitch is that you describe what you want and the tool does the studying.

That audience is real. Someone who wants a small game in the style of one they love, or a portfolio site that behaves like a site they admire, now has a path that does not start with learning a framework.

It is also aimed at developers who want a head start. The README's example request is "Recreate this game's gameplay in Rust," which is a developer's phrasing. Choosing the output stack is a first-class option.

Who it is not for: anyone who needs a supported product today. The badge says early alpha, the repository has 734 open issues, and the last push is the same day I am writing this. There is no homepage listed in the repository metadata.

It is also not for anyone who wants a clean legal answer. The tool will inspect a target and rebuild it. Whether you may ship that rebuild depends on the target's licence, its terms of service and your jurisdiction, and none of that is in the repository.

## The licence question is the first thing to check

Here is the discrepancy. The GitHub repository metadata lists the licence as Apache-2.0. The README badge says "license: MIT / Apache-2.0." Those are not the same statement.

Apache-2.0 is a permissive licence with an explicit patent grant and a patent retaliation clause. MIT is shorter and says nothing about patents. A dual MIT-or-Apache arrangement is common in Rust projects, but it needs the actual LICENSE files to confirm.

If you are evaluating this for commercial work, open the repository and read the licence files rather than the badge. The badge is a rendering of a string in the README; the file is the grant.

The second licence question is about the output. The engine is clean-room in its method, but the thing it studies has its own licence. Rebuilding a website's layout or a game's gameplay can reproduce copyrighted expression even when no source file is copied.

I would treat Craft Anything's output the way I treat a cover song: the performance is yours, the composition may not be. Check the target's terms before you publish, and assume that a straight recreation of a commercial product is a legal question, not a technical one.

## Where it breaks

Alpha software breaks in predictable places, and the README's own claims point at them.

- **Comparison is only as good as the check.** Pages at three screen widths catch layout drift. They do not catch a broken checkout flow, a keyboard trap or a form that loses data.
- **Self-tests can be gamed.** If a game's self-test is thin, a rebuild can pass the check and still feel wrong. The README does not describe how the self-test is chosen.
- **The agent can wander.** A coding agent asked to recreate a game in Rust will make choices. The approval card exists because some of those choices run commands, and a plan view exists because the run is long.
- **Inspection is not understanding.** 320 tools produce evidence. Evidence still needs a reader, and when the reader is a model, the model's mistakes become the build's mistakes.
- **The issue count is the signal.** 734 open issues against 11,044 forks is a lot of people filing a lot of reports in under two months.

None of this is unusual for a project this young. It is worth saying out loud because the star count invites a different assumption. 56,647 stars in eight weeks is attention, not maturity.

There is a subtler failure mode in the check step that is worth naming. A comparison report tells you how alike each page is, but it does not tell you which differences matter. A rebuild that matches the original at three widths can still be wrong in ways the widths do not sample, and a rebuild that scores well on similarity can be wrong in ways that only appear when someone tries to use it. The check narrows the gap between the target and the build. It does not close it, and it does not decide which remaining gap you can live with.

## What to do about it

If you want to try it this week, here is the order I would use.

1. Read the LICENSE files in the repository before you install anything. Confirm whether the grant is Apache-2.0 alone or the MIT-or-Apache dual arrangement the badge implies.
2. Pick a target you own or one with a licence that clearly permits derivative work. A personal site or an MIT-licensed game is a better first run than a commercial product.
3. Run the inspection tools on their own first. The README says no AI is needed to inspect, so you can see what the engine finds before you spend tokens on a build.
4. Choose the smallest scope that still tests the loop. One page, one screen, one mechanic. The check step is more useful when the mismatch list is short enough to read.
5. Keep the approval card on. Anything outside the rules should ask you first, and you want to see what it is asking.
6. Watch the repository rather than the stars. The last push date and the issue count tell you more about readiness than the counter does.

If you are a maintainer considering it as a dependency, pin a commit. A repository pushed on the day you read this is not a stable target.

## The bottom line

Craft Anything is a real and unusually well-instrumented take on a problem most AI coding tools skip: checking the build against the thing it is meant to resemble. The 320 inspection tools and the three-width page comparison are the parts worth copying, and they work without a model. The licence badge and the licence metadata disagree, the project is early alpha, and the tool has no opinion on whether you are allowed to rebuild what you pointed it at. Artists and developers who treat it as a fast first draft, and who read the LICENSE files first, will get value from it now. Everyone else should wait for the issue count to come down.
