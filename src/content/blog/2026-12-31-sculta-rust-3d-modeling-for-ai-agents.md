---
title: "Sculta is a 1.2 MB Rust 3D modeler built for AI agents, not people"
description: "Sculta is an MIT-licensed, pure-Rust 3D modeling engine with a text language, CLI and MCP server. It targets agents that need checked geometry without Blender or a GPU."
pubDate: 2026-12-31
category: "Open Source"
tags: ["Rust", "3D Modeling", "AI Agents", "MCP", "CAD", "Open Source"]
heroImage: "/images/articles/sculta-rust-3d-modeling-for-ai-agents.jpg"
heroAlt: "A small open toolbox on a workbench holds a machined flange with five holes and a strip of script, with a cable to a t"
author: "Mr Salih"
generator: n8n
topicKey: "gh-wrong-nebula-sculta"
tldr:
  - "Sculta is an MIT-licensed, pure-Rust 3D modeling engine aimed at AI agents rather than human modelers."
  - "It ships as a CLI, a Node package and an MCP server, so an agent can build, check and render parts in one loop."
  - "The README reports 95.5% task pass rate within three tries for Sculta scripts against 79.1% for Blender's Python API in earlier-version tests."
  - "It is small: native binaries under 9 MB each, or 3 MB of WebAssembly, with no GPU required."
  - "The trade-off is scope: it is not a full Blender replacement, and some formats need extra tools or Blender."
faq:
  - q: "What is Sculta?"
    a: "Sculta is a 3D modeling engine written in Rust and released under the MIT licence. It describes parts in a short text language, checks the resulting geometry for defects, and exports formats such as GLB, STEP and 3MF. It is designed to be driven by AI agents through a command line, a JavaScript API or an MCP server."
  - q: "Is Sculta a replacement for Blender?"
    a: "Not in general. The README calls it an independent alternative to headless Blender for agent-driven modeling, and it covers parametric and B-rep work well. Writing .fbx needs Blender, and .blend files need Blender in both directions, so Blender still sits in some pipelines."
  - q: "Does Sculta need a GPU?"
    a: "No. The README states that no Blender and no GPU are needed. Rendering previews and building meshes run on the CPU, and the engine also ships as 3 MB of WebAssembly for Node.js, browsers and edge workers."
  - q: "How do I connect Sculta to Claude Code or Cursor?"
    a: "Add an MCP server entry that runs npx with the sculta-3d package and the sculta-mcp command. The --root flag keeps the agent's reads and writes inside your project folder. The README also points to an agent skill and a setup document an agent can run itself."
  - q: "Which file formats does Sculta read and write?"
    a: "It handles web and AR formats such as .glb, .gltf and .usdz, printing formats such as .3mf and .stl, and CAD formats such as .step and .dxf. Reading .step needs a separate tool called sculta-cad that you build from source."
  - q: "Is Sculta safe to install?"
    a: "The README warns that only GitHub Releases, npm and the repository itself are official sources, and that sites such as sculta.cc are not theirs. It also points to a SECURITY.md file. As with any new project, read the install scripts before piping them into a shell."
sources:
  - title: "wrong-nebula/sculta on GitHub"
    url: "https://github.com/wrong-nebula/sculta"
  - title: "Show HN: Sculta, parametric CAD and 3D modeling for AI agents"
    url: "https://sculta.net/"
  - title: "sculta-3d on npm"
    url: "https://www.npmjs.com/package/sculta-3d"
---

Sculta is a 3D modeling engine written in Rust, released under the MIT licence, and built for AI agents rather than for people sitting at a viewport. It takes a short text script, builds a checked model, and can render a preview image or export CAD files without Blender or a GPU. The repository drew 43,017 stars and 3,303 forks in under a month, which says less about the software than about how badly agents need a way to make geometry.

## What Sculta actually is

The project lives at [wrong-nebula/sculta](https://github.com/wrong-nebula/sculta) and describes itself as "A 1.2 MB pure-Rust 3D modeling engine for AI agents, an independent alternative to headless Blender: B-rep modeling, CLI, and MCP server." The repository was created on 2 December 2026 and last pushed on 29 December 2026, with 292 open issues at the time of writing.

The core is a language for describing parts. A script names a shape, applies operations, and picks edges by name instead of by index. The README shows a flange built from a box, a material, and five cylinder cuts, all in a few lines. The engine then checks the result for gaps and broken edges, and a failed step is undone with an error that says why.

That checking loop is the part that matters for agents. A language model can write plausible geometry all day, but it cannot see the result unless something hands it text or an image. Sculta reports size, volume and defects as text, and can render a preview PNG. The agent gets a feedback signal without a human in the loop.

It is not a mesh editor in the Blender sense. There is no sculpting, no rigging, no shader graph. The README points to sibling projects for those jobs: Clipen for 2D vector CAD, Hullyeah for retopology and baking, BoneDry for rigging and animation, Jolteon for rendering, and Planner to run them together.

## How the agent loop works in practice

The simplest path is npm. With Node.js 18 or newer, `npx -y sculta-3d eval --out flange.glb --render flange.png` builds a model and a preview from a heredoc. Nothing is installed globally. The README's example pipes a script into the command and gets a GLB file and a PNG back.

For agents that speak MCP, the README gives a server entry for clients such as Claude Code, Cursor or Codex. The `--root` flag is the important detail: it keeps the agent's reads and writes inside your project folder. Without a root, an agent with file tools and a modeling engine is a broad permission.

There is also an agent skill you can add with `npx skills add wrong-nebula/sculta`, a guide written for agents in `AGENTS.md`, and a grammar file for local models. The grammar is a quiet signal about intent: the authors expect small models to write this language, so they constrain its shape.

The workflow I would expect in a real session looks like this:

1. The agent writes a short script describing the part.
2. It runs `sculta eval` and reads the reported size, volume and defects.
3. If a step failed, it reads the error and edits the script.
4. It runs `sculta lint` to catch thin walls, gaps and overlaps.
5. It renders a preview with `sculta render` and checks the image.
6. When the part is right, it converts to `.step` or `.3mf`.

That loop is cheap because each step is a process call, not a GUI session. The token cost of the script is small, which is where the README's benchmark claim comes from.

## The benchmark claim and what it does not say

The README states that in tests of an earlier version with 12 AI models, Sculta scripts passed 95.5% of tasks within three tries, against 79.1% for Blender's Python API, and took 3.5 times fewer tokens to write. The benchmarks are linked from the repository in `docs/BENCHMARKS.md`.

Those numbers are worth reading carefully. They come from an earlier version, and the comparison is against Blender's Python API, not against Blender used by a person. The task set is not described in the README excerpt, and "within three tries" is a generous window that rewards a fast retry loop. A tool with good error messages will win on that metric even if its first attempt is no better.

The token figure is the more interesting one. A shorter language with named edges means less text to generate, and less text to generate wrong. For agents paying per token, that is a real cost difference, not a vanity metric.

The honest reading is that Sculta is easier for a model to drive than bpy, and that the gap is large enough to matter. Whether the resulting parts are as good as what a skilled Blender user produces in an afternoon is a different question, and one the benchmark does not answer.

## Size, formats and the pieces around it

The selling point is smallness. Native programs are under 9 MB each, according to the README, and the WebAssembly build is 3 MB. That build runs in Node.js, browsers and edge workers, with no dependencies in the JavaScript package. A Cloudflare Worker can turn text into a mesh without a server behind it.

The format list is broad for a project this age:

- Web, games and AR: `.glb`, `.gltf`, `.usda`, `.usdz`, `.x3d`, `.wrl`
- Printing and meshes: `.3mf`, `.stl`, `.obj`, `.ply`, `.off`, `.amf`
- CAD and 2D: `.step`, `.dxf`, `.svg`
- Editors and voxels: `.dae`, `.vox`, `.fbx`, `.blend`

There are holes. Reading `.step` requires `sculta-cad`, a separate tool you build from source. Writing `.fbx` needs Blender, and `.blend` needs Blender in both directions. `.dxf` and `.svg` are read as flat outlines and turned into solid shapes, which is a convenience rather than a full CAD import.

The CLI covers the rest of the loop: `sculta spec` prints the language on one page, `sculta draw` produces an SVG drawing with dimensions, `sculta inspect` measures an existing file, and `sculta convert` moves between formats. A `--scene` flag exports several parts together.

## Who it is for, and who should skip it

Sculta fits three kinds of user. The first is anyone building an agent that needs to produce a physical part: a bracket, a flange, an enclosure. The second is a pipeline that already generates parametric geometry and wants a small, scriptable engine instead of a headless Blender install. The third is a browser or edge developer who wants to render a 3D preview from text without shipping a renderer.

It is a poor fit for anyone who needs sculpted organic shapes, animation, or materials work. It is also a poor fit for a CAD team that depends on STEP import today, since that path needs a tool built from source. And it is a poor fit for anyone who wants a mature, quiet dependency: the repository is weeks old, with 292 open issues and a fast-moving API.

The licence is MIT, which is permissive and unsurprising for a tool meant to be embedded. You can ship it in a commercial product, and the only obligation is attribution. That matters for agents: a permissively licensed engine can be bundled into a hosted service without a legal review that stalls the project.

The README also carries a warning worth repeating. Only GitHub Releases, npm and the repository itself are official sources, and sites such as `sculta.cc` are not theirs. Typo-squatting around a fast-growing project is predictable, and the install instructions are shell pipes, so the warning is not decorative.

## Trade-offs and what is still unclear

Speed of growth cuts both ways. A project that goes from zero to 43,017 stars in four weeks has a lot of new users hitting the same edges. The README already documents format gaps and a separate build step for STEP reading. Expect more of that as people push it beyond parametric parts.

The checking system is the strongest claim and the hardest to verify from outside. "Every result is checked for gaps and broken edges" is a good promise, but the definition of a defect, and how strict it is, decides whether agents get useful feedback or noise. The `sculta lint` command for thin walls, gaps and overlaps suggests the checks go beyond topology.

The pure-Rust, no-GPU claim is plausible for B-rep work, which is mostly arithmetic on surfaces. Rendering a preview is the part I would want to test on a large scene. The README does not give render times, and the WebAssembly build will be slower than native.

The ecosystem around it is a bet. Clipen, Hullyeah, BoneDry, Jolteon and Planner are all from the same account, and Planner is described as running them together. That is a coherent vision of small tools for agents, and it is also a lot of surface area for a young project. If one piece stalls, the pipeline has a gap.

## What to do about it

If you want to try Sculta this week, start small and keep the blast radius tight.

1. Run the README's flange example with `npx -y sculta-3d` in an empty folder. Look at the PNG and compare it to what you expected.
2. Run `sculta lint` on the same script and read what it flags. That tells you how strict the checks are before you trust them.
3. If you are wiring an agent, add the MCP server with `--root` pointed at a scratch directory, not your home folder.
4. Read the install script before running the `curl` or `irm` one-liners. The README says to do this, and it is the right habit.
5. Check `docs/BENCHMARKS.md` and see whether the task set resembles your work. If it does not, run your own three tasks and count the tries.
6. Pin the npm version in any pipeline. A project this young will change its CLI.

None of this requires a GPU or a Blender install, which is the point. The whole evaluation fits in an afternoon.

## The bottom line

Sculta is a small, MIT-licensed Rust engine that gives AI agents a checked path from text to a 3D model, and it does so without Blender or a GPU. The benchmark claim, an earlier version passing 95.5% of tasks within three tries against 79.1% for Blender's Python API, is the number to watch, and it is a claim about agent ergonomics rather than about design quality. It is worth a try for anyone building agents that make parts, and worth waiting on for anyone who needs STEP import or a stable API. The repository is three weeks old, the issues are piling up, and the format gaps are real, so treat it as a promising tool rather than a settled one.
