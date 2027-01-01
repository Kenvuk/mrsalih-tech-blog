---
title: "Laya turns agent decisions into one forward pass, and says when it will not answer"
description: "Laya is an Apache-2.0 Python library that turns a question with options into a scored, calibrated choice in one pass, with an abstain signal. Here is how it works, what it costs, and who should..."
pubDate: 2027-01-01
category: "Open Source"
tags: ["Laya", "Open Source", "NLP", "Calibration", "Python"]
heroImage: "/images/articles/laya-typed-decisions-one-forward-pass.jpg"
heroAlt: "A paper particle rolling into one of several marked valleys, with one valley roped off to show a refusal."
author: "Mr Salih"
generator: n8n
topicKey: "gh-nandhakishorm-laya"
tldr:
  - "Laya scores a fixed set of candidate answers in a single forward pass instead of generating text, so cost stays constant and output stays typed."
  - "It returns a choice, a probability, a conformal prediction set and an abstain flag, and can route uncertain cases to human review."
  - "The repository is Apache-2.0, written in Python, and installs with pip; checkpoints live on Hugging Face."
  - "The unbound signal is noisy on real data: the README reports it fired on 71% of normal banking77 rows, so gate on route rather than confidence."
  - "It fits classification and routing tasks with a known option list, not open-ended generation."
faq:
  - q: "What is Laya used for?"
    a: "Laya is for decisions where the possible answers are known in advance: which department should handle a ticket, whether a message is a refund request, or which of several labels applies. It returns a typed answer with a probability rather than free text. It is not a chatbot or a writing tool."
  - q: "Is Laya free to use commercially?"
    a: "The repository is licensed Apache-2.0, which permits commercial use, modification and redistribution with attribution and a copy of the licence. The model checkpoints are published on Hugging Face under the convaiinnovations organisation, so check their model cards for any additional terms before shipping."
  - q: "How does Laya differ from calling an LLM?"
    a: "A generative model writes an answer token by token, so cost and latency grow with output length and the answer can drift from the allowed options. Laya reads the message and the option list together and scores each option in one pass, so cost is constant and the answer is always one of the options or an abstain."
  - q: "What does abstain mean in Laya?"
    a: "Abstain means the model declines to commit because the calibrated threshold says the error rate would exceed the configured risk, 10% by default. You can then send the item to review instead of guessing. The route field, not a raw confidence number, is what you should branch on."
  - q: "Does Laya need a GPU?"
    a: "No. The README notes that the default English encoder checkpoint was 5 to 10 times faster than the newer engine on a CPU for short English decisions. GPU builds and ONNX are optional extras described in the installation docs."
  - q: "Which languages does Laya support?"
    a: "The repository description claims typed decisions over text in 100+ languages, with a router that picks the right checkpoint per request. The README also lists multilingual as a topic. Verify accuracy on your own language and domain before relying on that claim."
sources:
  - title: "NandhaKishorM/laya on GitHub"
    url: "https://github.com/NandhaKishorM/laya"
  - title: "Laya models on Hugging Face"
    url: "https://huggingface.co/convaiinnovations/laya"
  - title: "Laya on Mac M4 CoreML Offline (gist)"
    url: "https://gist.github.com/fordnox/e592d0f68b543fd044be8e6d040863a0"
  - title: "Does an open-weight decision model beat a hosted one? Jev vs. Laya"
    url: "https://astgl.com/p/local-laya-vs-hosted-jev-typed-decisions"
  - title: "Laya's Prior Art Claim Is Absurd"
    url: "https://xtxinversexty.com/layas-prior-art-claim-is-absurd/"
---

Laya is an open-source Python library that answers a question with a fixed set of options by scoring each option in a single forward pass, then returning the choice, a probability, a prediction set and an abstain flag. It is licensed Apache-2.0, lives at [NandhaKishorM/laya](https://github.com/NandhaKishorM/laya), and is aimed at agents and workflows that need a typed decision rather than generated text. The reason it matters now is that most teams routing tickets or classifying messages still pay for a generative call and parse the output; Laya removes both the generation and the parsing.

## What Laya actually is

The README describes it as a non-autoregressive System 1 decision engine: typed choice, score and yes/no decisions over any text in a single forward pass. "Non-autoregressive" is the important phrase. The model does not write an answer one token at a time. It reads the message and the candidate options together and produces a score for each option.

That design has a practical consequence. Cost and latency do not grow with the length of the answer, because there is no answer being generated. The output is always one of the options you supplied, or an explicit refusal. You never get a paragraph that starts with the right label and wanders into an explanation.

It also changes what failure looks like. With a generative model, a malformed response is a parsing problem you can catch with a schema and retry. With Laya there is nothing to parse, so the failure mode moves upstream: either the score for the right option is low, or the model abstains, or it picks confidently and is wrong. The first two are visible in the return value. The third is what calibration exists to bound.

The project comes from vegaml.ai, also called Embedding Space, and the README says the team is building private, on-device AI that keeps learning in use and knows when to say no. The repository was created in September 2026 and had its last push at the end of December 2026. At the time of writing it shows 36,613 stars, 3,278 forks and 132 open issues, which is a large audience for a library this young.

The code is Python 3.10 or newer and installs with `pip install -U laya`. Optional extras cover an HTTP server, MCP, LangChain, ONNX, images and audio. Checkpoints are published on [Hugging Face](https://huggingface.co/convaiinnovations/laya), and there is a hosted demo and a Colab notebook linked from the README.

## How one forward pass produces a decision

The architecture is easier to picture than the name suggests. The message and the question with its options become one sequence, with a `[M]` marker before each option. A ModernBERT encoder reads the whole thing at once, a small decision head refines it, and each marker gets a score. The README's own example shows billing at 99.3 percent.

The README frames this as physics rather than text generation. Each candidate answer is a valley, and the input is a particle that rolls and settles in one. Where it settles, and how deep, is the answer and its probability. Deterministic, constant cost, nothing generated.

Because the options are part of the input rather than part of a prompt template, changing your taxonomy is a data change, not a prompt engineering exercise. You still have to write the criteria well, but you are not negotiating with a model's willingness to follow formatting instructions.

Around that core sit four outputs you should understand before you build on it:

- `choice`: the option the model picked.
- `prediction_set`: the conformal set of every option the answer could still be at alpha 0.10. One option means it is sure; two or more means the input really is ambiguous.
- `abstain`: the model declines to commit. The threshold is calibrated so that among the answers it does give, the error rate stays under the configured risk, 10% by default.
- `unbound`: the particle settled far from every valley, so the input looks unlike anything it knows. It is reported on every answer but does not route on its own.

There is also a `route` field with two values, `auto` or `review`. Without labels, it routes to review when the model abstains or the set holds more than one option. With labels, from `agent.fit` or `agent.calibrate`, a band placed where precision holds at 95% on your rows decides. The README is blunt about this: gate on `route`, never on a confidence number.

## Who it is for, and who should skip it

Laya fits tasks where the answer space is closed and you can write it down. A support inbox with departments, a moderation queue with categories, an intake form that needs a yes or no. Anything where a wrong answer has a cost and a human review queue already exists.

The quickstart makes the shape clear. You call `agent.predict` with a message and a dictionary describing the decision, including a type, instructions and criteria for each option. The result comes back under `out["answers"]["department"]`, with a choice, probabilities, a prediction set and an abstain flag.

The README also claims text, images, audio and video through the same `predict` call, and 73,728 tokens of context for whole contracts, threads and logs in one read. A router picks the right checkpoint per request across 100+ languages, and one small decision engine can sit on top of a frozen reader from 0.8B to 27B parameters.

It is a poor fit for open-ended work. If you need a summary, a draft reply or a list of extracted entities of unknown length, this is the wrong tool. It is also a poor fit if your team cannot maintain a labelled sample, because the calibration step is where the honest behaviour comes from.

A useful way to decide is to ask whether the value of your current LLM call is in the reasoning or in the routing. If it is routing, and the label set is stable, Laya is a candidate. If the LLM is doing work that has no fixed answer space, no amount of speed makes this the right fit.

## The trade-offs the README admits

The most useful thing in the README is the part where the authors argue against their own feature. The `unbound` signal is reported on every answer but does not route on its own, because measured, it also fired on 71% of normal banking77 rows. Routing on it would have sent most good answers to review.

That is a real trade-off, not a footnote. An out-of-distribution detector that flags seven in ten ordinary inputs is not a safety net, it is a queue generator. The project chose to expose it and tell you not to gate on it. If you build a review workflow, use `route`.

A second trade-off is the choice between engines. Since version 0.6.0, `laya.Agent()` with no argument loads the English encoder checkpoint, not the newer engine. The README says that on short English decisions it was about as accurate as the new engine with its fitted heads, more accurate than the engine alone, and 5 to 10 times faster on a CPU. That is a sensible default, but it means the headline architecture is not always what runs.

A third is calibration itself. The abstain threshold promises that among the answers it does give, the error rate stays under the configured risk. That promise is only as good as the data you calibrate on. Change the domain, the language or the option wording, and the guarantee needs rechecking.

There is a fourth, quieter trade-off: the guarantee is conditional on the inputs looking like the calibration rows. A support queue that shifts after a product launch, or a moderation feed that absorbs a new slang, is exactly the situation where a stale calibration set will still report a 10% risk while the real error rate drifts above it. Treat calibration as a scheduled job, not a one-time setup step.

## What the benchmarks do and do not show

The README includes a benchmark table for learning from a stream, dated November 2026, with a 4B reader on held-out rows, comparing laya against Jev 1.14 on banking77 with 924 rows held out. The excerpt available for this article is truncated, so the numbers themselves are not reproduced here.

Independent discussion is mixed and worth reading before you commit. A local benchmark post asks whether an open-weight decision model beats a hosted one and compares Jev with Laya directly at [astgl.com](https://astgl.com/p/local-laya-vs-hosted-jev-typed-decisions). A gist documents running Laya on a Mac M4 through CoreML offline at [this link](https://gist.github.com/fordnox/e592d0f68b543fd044be8e6d040863a0), which is the kind of evidence that matters if you care about on-device use.

Not everyone is convinced. One post argues that Laya's prior art claim is absurd, at [xtxinversexty.com](https://xtxinversexty.com/layas-prior-art-claim-is-absurd/). The project also cites its own preprint, "From Laya to Vega: Open Non-Autoregressive Decision Models with Calibrated Probabilities," in Preprints 2026. A self-published preprint is a claim, not a peer-reviewed result, and should be treated that way.

There is also a naming collision to watch for. Searching for Laya turns up an unrelated Wikipedia article about a name and an actress. If you are looking for the library, go through the GitHub repository or the Hugging Face organisation.

## What to do about it

If you want to test Laya this week, here is a sequence that will tell you something real in a few hours.

1. Install it with `pip install -U laya` and run the README quickstart on ten messages from your own queue. Confirm the output shape before writing any integration code.
2. Write down your option list and criteria exactly as you would explain them to a new hire. Vague criteria produce vague scores.
3. Collect a few hundred labelled rows from your real traffic, including the ambiguous ones. Calibrate with `agent.fit` or `agent.calibrate` and look at what `route` sends to review.
4. Compare the review rate against your current process. If review is a small fraction and precision holds, you have a candidate. If most rows land in review, you have a labelling problem or the wrong tool.
5. Check the licence and the model card before shipping. The repository is Apache-2.0, which is permissive, but the checkpoints are distributed separately.
6. Measure latency on your actual hardware. The CPU speed advantage claimed for the default checkpoint is worth verifying rather than assuming.

Two additions to that sequence are worth the extra hour. First, hold back a slice of your labelled rows and evaluate on it after calibration, so you are measuring on data the threshold was not fitted to. Second, log the prediction set size alongside the choice; a steady rise in rows with two or more options is an early warning that your traffic has moved away from your calibration set.

## The bottom line

Laya is a narrow, well-documented library for one job: turning a message and a fixed list of options into a scored, calibrated choice with an honest abstain. Its Apache-2.0 licence and pip install make it easy to try, and the README's admission that the unbound signal fires on 71% of normal banking77 rows is more trustworthy than a page of benchmarks. Teams routing tickets, moderating content or classifying intake messages should test it against their current LLM call, because the cost and parsing savings are real. Teams that need generated text should look elsewhere.
