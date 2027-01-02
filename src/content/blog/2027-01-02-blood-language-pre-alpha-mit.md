---
title: "Blood is a pre-alpha language with 38,000 stars and no promises"
description: "Blood compiles to native code and WebAssembly, checks ownership without a garbage collector, and replaces services in tests. It is also pre-alpha, MIT licensed, and changing fast."
pubDate: 2027-01-02
category: "Open Source"
tags: ["Blood", "Programming Languages", "Compilers", "Rust", "WebAssembly", "MIT Licence"]
heroImage: "/images/articles/blood-language-pre-alpha-mit.jpg"
heroAlt: "Cut-paper illustration of a hand swapping a labelled service module on a compiler workbench beside a small WebAssembly"
author: "Mr Salih"
generator: n8n
topicKey: "gh-anomalyco-blood"
tldr:
  - "Blood is an MIT-licensed general-purpose language written in C that compiles to native code and WebAssembly."
  - "Its pitch is speed of feedback: incremental checks, service replacement in tests, and model checking in the standard library."
  - "It is pre-alpha with no backward compatibility before 1.0, so treat it as a place to experiment, not to ship."
  - "The repository is unusually large for a new language, bundling UI, SQL, HTTP and other libraries with the compiler."
faq:
  - q: "What is the Blood programming language?"
    a: "Blood is a general-purpose language from the anomalyco organisation that compiles to native code and WebAssembly. It has compile-time ownership checking without a garbage collector, structured concurrency, and a standard library that includes native UI, SQL and HTTP. The repository is MIT licensed and written mostly in C."
  - q: "Is Blood ready for production use?"
    a: "No. The README carries a warning that Blood is early pre-alpha and will change a lot, with no backward compatibility before 1.0. Windows support is described as experimental. Use it for experiments, prototypes and reading the compiler source, not for anything you need to keep running."
  - q: "How does Blood handle memory without a garbage collector?"
    a: "The compiler checks ownership at compile time, so there is no runtime collector and no lifetime parameters to write. That is the claim in the README. The trade-off is that the rules are enforced by the compiler and the language is still changing, so code written today may need rewriting after a release."
  - q: "What does 'needs' mean in a Blood function?"
    a: "A function declares the services it uses, such as the file system or the clock, in a needs clause. The compiler resolves those service calls at compile time, which lets a test swap in a different implementation, like an in-memory file system, without changing the function."
  - q: "What licence is Blood under?"
    a: "The GitHub repository lists the MIT licence. That permits commercial use, modification and redistribution with attribution. The licence covers the code in the repository; the README does not say anything about a separate foundation or governance model."
  - q: "How does Blood compare with Rust?"
    a: "Both aim for memory safety without a garbage collector. Blood's README claims its WebAssembly benchmark module is 25% to 27% smaller than the Rust version after gzip compression. A widely shared critique argued the project needed more careful benchmarking, so treat size claims as a starting point rather than a verdict."
sources:
  - title: "anomalyco/blood on GitHub"
    url: "https://github.com/anomalyco/blood"
  - title: "Blood language: More sweat and tears than proper benchmarking"
    url: "https://gist.github.com/fschutt/f5004ca49686f72116dcb2ee999c2fb1"
  - title: "anomalyco/blood — README"
    url: "https://github.com/anomalyco/blood#readme"
---

Blood is a general-purpose programming language that compiles to native code and WebAssembly, written in C and released under the MIT licence. It appeared on GitHub on 12 December 2026 and had 38,162 stars and 2,046 forks by 2 January 2027, which is a lot of attention for a project its own README calls early pre-alpha. The reason to care now is not that you should write your next service in it. It is that the design choices in the repository, particularly service replacement in tests and compile-time ownership, are worth reading even if you never install the compiler.

## What Blood actually is

The repository is [anomalyco/blood](https://github.com/anomalyco/blood), and its one-line description is "A stupidly fast language for building anything." That is marketing copy, and the README is more specific. Blood compiles to native binaries and to WebAssembly, has its own libraries for native UI, SQL, HTTP, data formats and compression, and ships them in the same repository as the compiler.

The code is primarily C, the licence is MIT, and the project has a homepage at [blood-lang.org](https://blood-lang.org). The topics list includes refinement types, which is a hint about how the type system is meant to work: you describe what a value is, not just what type it has.

The README opens with a warning box that matters more than any feature list. Blood is early pre-alpha and will change a lot, with no backward compatibility before 1.0. The project was created on 12 December 2026 and last pushed on 2 January 2027, so the repository is three weeks old at the time of writing. A language with 38,000 stars and three weeks of history is a phenomenon, not a platform.

There is also a practical warning about cryptography and TLS in the README. The project points readers to a dedicated section rather than claiming the standard library is ready for security-sensitive work. If you are evaluating Blood for anything that touches credentials or network traffic, that section is the first thing to read.

## The speed claim and what it rests on

The README's headline number is about feedback time, not runtime speed. In Blood's own 3.6 million lines, checking a one-line change to a compiler function took about 0.2 seconds. That is the `blood check` command reusing earlier results rather than re-analysing the whole codebase.

The same idea applies to tests. `blood test` skips tests whose results cannot have changed, so a small edit does not trigger a full run. This is the kind of feature that is hard to appreciate from a benchmark table and obvious after a day of use. Most of a developer's time goes into the loop between edit and answer, not into the final binary.

The WebAssembly claim is different. The README says the benchmark module is 25% to 27% smaller than the Rust version after gzip compression. That is a size comparison on one module, not a general statement about the language.

A widely shared critique, ["Blood language: More sweat and tears than proper benchmarking"](https://gist.github.com/fschutt/f5004ca49686f72116dcb2ee999c2fb1), argued that the project needed more careful measurement before making these claims. The gist drew 693 points on its own, which tells you the community took the numbers seriously enough to push back. I have not reproduced either benchmark, so the honest position is that the size figure is a claim from the project's own repository.

The distinction matters because the two claims fail in different ways. An incremental check time is a property of the tooling, and it depends heavily on how a codebase is structured and how much of it a change touches; a single 0.2 second figure tells you the mechanism exists, not what you should expect on your own project. A gzipped module size is a property of one binary and the code in it, and the gap between 25% and 27% is itself a reminder that the measurement is a range on one sample. Read both as evidence that the project cares about the edit loop, and read neither as a promise about your workload.

## How testing works in Blood

The most interesting design decision in Blood is that functions declare the services they use. A function that reads a file says so in its signature with a `needs` clause, and the compiler resolves those service calls at compile time.

That makes replacement trivial. In the README's example, `page_size` needs `std.sys.Fs` to read a text file. A test wraps the call in `provide { std.sys.MemFs }`, writes a value into an in-memory file system, and asserts the result. The function under test does not change at all.

This is dependency injection enforced by the compiler rather than by convention. In most languages you pass a trait object or a mock, and nothing stops a function from reaching for the real clock or the real network behind your back. In Blood, the signature is the contract. The practical consequence is that a test cannot accidentally be slow or flaky because of an undeclared dependency: if a function reaches for the real file system, the compiler will say so before the test runs, and the failure surfaces as a type error rather than as a timeout in CI.

The repository also includes two kinds of testing that are less common in general-purpose languages:

- Property-based testing, where a test runs with generated input and the framework shrinks a failure to a small example. The README shows a pagination bug found this way, with a failing input of 535 rows shrunk to 1 row.
- Model checking through the `verify` library, which tests a condition in every reachable state of a finite model.

There is also structured concurrency. Tasks can race, run in parallel, or carry a time limit, and a scope waits for all of its tasks before it returns. The README's race example uses a deterministic task service so the test does not depend on real timing. That combination, deterministic tasks plus a declared service, is what makes concurrency testable without sleeping in a test suite.

## Who it is for

Blood is not aimed at teams shipping a product this quarter. The README says so directly. The realistic audience is people who like reading compilers, people who want a language with refinement types and ownership checking in the same type system, and people building small native or WebAssembly tools where the standard library already covers what they need.

The bundled libraries change the calculus. A native UI library that draws windows on the GPU, a SQL layer, HTTP, and data formats all live in the same repository. The README's checklist app is 59 lines, which is a real demonstration of what that buys you. If you want a small desktop utility without pulling in a framework, that is a credible use case even in pre-alpha.

Platform support is uneven. macOS 15 and later on Apple Silicon needs Xcode command line tools. Linux x86-64 needs glibc 2.27 or later, Clang 16 or later, and a Haswell or Zen CPU or newer. Linux arm64 needs Clang 18 and an AWS Graviton2 or Raspberry Pi 5 class chip. Windows 10 and 11 are described as experimental, with a separate bootstrap guide.

Installation is a shell script from the project's own domain, which is a normal pattern for new languages and also a reason to read the script before piping it into a shell. The README also suggests pasting a setup prompt into a coding agent, which tells you something about who the project expects to be its first users. Taken together, the platform matrix and the install path describe a project that has been exercised on modern Apple Silicon and recent x86-64 Linux, and has not yet been exercised much anywhere else.

## Where it breaks

The obvious problem is the version policy. No backward compatibility before 1.0 means every release can break your code. The project does ship a migration command, `blood rewrite --to X.Y.Z`, but the README labels it a preview and asks you to add `--apply` to actually write changes. A preview migration tool is a sign the maintainers know this is a weak point.

Toolchain pinning exists for the same reason. A project can pin a compiler version, and Blood will download it, prompting interactively or automatically with `BLOOD_TOOLCHAIN_AUTO=1`. Pins older than a minimum allowed checkout pin are refused unless you raise the pin or set `BLOOD_TOOLCHAIN` explicitly. That is a lot of machinery for a language that is weeks old, and it exists because the compiler moves fast.

The issue count is worth a second look. The repository shows 4,001 open issues against 2,046 forks. That ratio suggests a flood of reports, feature requests and questions arriving faster than a small team can triage them. It is not proof of neglect, but it is what a project looks like when attention outruns capacity.

Security is the other soft spot. The README explicitly directs readers to a cryptography and TLS section rather than making a blanket safety claim. Treat any network-facing code as something to audit yourself.

Finally, the naming. Searching for "blood programming language" returns a lot of noise, including a critique gist, a plant-based burger story and several medical articles. That is not a technical flaw, but it makes the project harder to find and harder to recommend to a colleague without a link.

## What to do about it

If you want to evaluate Blood this week, here is a sequence that costs an afternoon.

1. Read the README's warning box and the cryptography section first. If either rules the project out for your use case, stop there.
2. Install on macOS or Linux with the shell script from blood-lang.org, then run `blood new hello` and `blood test` to see the feedback loop for yourself.
3. Copy the pagination property test from the README into `main.blood` and run it with seed 0. Watching the input shrink from 535 rows to 1 is the fastest way to understand what the testing model offers.
4. Rewrite one small function you already own so it declares a `needs` clause, and write a test that provides a fake service. If the compiler catches a service call you forgot to declare, you have learned the main idea.
5. Pin the compiler version in anything you keep, and check the cache location. Since v0.0.23 the cache lives in `~/.cache/blood` on Unix and `%LOCALAPPDATA%\blood\cache` on Windows, outside your project directories.

Do not migrate existing production code. Do not assume the standard library's HTTP or TLS support is ready for untrusted input. Do keep an eye on the release notes, because the project's own promise is that things will change.

## The bottom line

Blood is a three-week-old, MIT-licensed language with 38,162 stars, a compiler written in C, and a testing model that replaces services at compile time instead of mocking them at runtime. That testing model is the part worth stealing, whatever you think of the language itself. The project is pre-alpha with no backward compatibility before 1.0, an experimental Windows target, and 4,001 open issues, so anyone who needs stability should wait. Anyone who builds small native or WebAssembly tools and enjoys reading compiler source has a genuinely interesting repository to open this month.
