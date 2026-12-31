---
title: "Cloud egress fees explained: why leaving a provider costs money"
description: "Egress fees charge you to move data out of a cloud. Here is how they work, what regulators and rivals have said, and how engineering teams design around them."
pubDate: 2026-12-31
category: "Technology"
tags: ["Cloud Computing", "Egress Fees", "Data Transfer", "AWS", "Cloudflare", "OVHcloud"]
heroImage: "/images/articles/cloud-egress-fees-explained.jpg"
heroAlt: "A crane lifts a shipping container away from a pier, with a dotted line tracing its path out to sea."
author: "Mr Salih"
generator: n8n
topicKey: "cloud-egress-fees"
tldr:
  - "Egress fees are charges for data leaving a cloud provider's network, billed per gigabyte and often far above the cost of the transfer itself."
  - "The fees make switching providers expensive, which is why developers and regulators have questioned whether they are anti-competitive."
  - "Some providers have dropped egress charges on object storage, and caching tools exist specifically to cut how much data leaves the origin."
  - "Teams design around egress by caching at the edge, keeping workloads close to data, and modeling transfer costs before choosing a provider."
faq:
  - q: "What is a cloud egress fee?"
    a: "It is a charge for data that leaves a cloud provider's network, usually billed per gigabyte. Ingress, data coming in, is often free, while egress is metered. The fee covers transfer, but critics say it is priced well above the cost of moving the bytes."
  - q: "Why are egress fees considered anti-competitive?"
    a: "Because moving data out of a provider costs money, leaving that provider becomes expensive, which can lock customers in. Developers have raised this directly, and regulators have looked at whether the fees make switching harder than it should be."
  - q: "Do all cloud providers charge egress fees?"
    a: "No. Some providers have removed egress charges on object storage, and others market themselves on lower transfer costs. The big providers still meter egress, so the bill depends heavily on which provider and which service you use."
  - q: "How can I reduce cloud egress fees?"
    a: "Cache data closer to users so fewer requests hit the origin, keep compute near the data it reads, and compress or batch transfers. Tools like edge caching and cache reserve tiers exist to cut how much data leaves the origin."
  - q: "Is egress the same as bandwidth?"
    a: "Bandwidth is the capacity of a connection; egress is the data that leaves the network and is billed. Providers meter egress per gigabyte, so the bill grows with how much data you send out, not how fast the pipe is."
sources:
  - title: "Cloud Egress Fees: What They Are and How to Reduce Them"
    url: "https://www.backblaze.com/blog/cloud-101-data-egress-fees-explained/"
  - title: "Reduce origin load, save on cloud egress fees with Cache Reserve"
    url: "https://blog.cloudflare.com/cache-reserve-open-beta/"
  - title: "Ask HN: Aren't high Egress fees clearly anti competitive?"
    url: "https://news.ycombinator.com/item?id=34633657"
  - title: "OVH removes egress fees for Object Storage"
    url: "https://www.ovhcloud.com/en/public-cloud/prices/"
  - title: "Carolina Cloud – One third the cost of AWS for data science workloads"
    url: "https://carolinacloud.io/"
---

Egress fees are the charges a cloud provider bills when data leaves its network, and they are the reason moving off a provider can cost more than staying. The fees are metered per gigabyte, often priced well above the cost of the transfer itself, and they sit at the center of a long-running argument about lock-in. That argument has moved from developer forums into pricing pages and regulatory attention, which makes it worth understanding how the charges work and how teams design around them.

## What an egress fee actually is

Every cloud provider separates data moving in from data moving out. Ingress, the data you send into the provider, is usually free or cheap. Egress, the data that leaves, is metered and billed. The asymmetry is deliberate: it costs the provider little to accept your data and costs you money to take it back.

The fee is not one number. It depends on where the data goes. Traffic between regions inside the same provider is often charged at one rate, traffic to the public internet at another, and traffic to another cloud provider at a third. A bill can show several egress lines for what looks like one transfer.

That destination-based pricing is what makes egress hard to reason about from the outside. Two workloads can move the same number of gigabytes and produce very different bills, because one keeps the traffic inside the provider's network and the other sends it across the open internet. The headline rate you see quoted is rarely the rate you actually pay across every line item.

Backblaze's explainer on [cloud egress fees](https://www.backblaze.com/blog/cloud-101-data-egress-fees-explained/) lays out the basic model: providers charge for data leaving their network, and the charges can add up quickly for workloads that move large volumes. The explainer is written by a competitor, so read it with that in mind, but the mechanics it describes match what most teams see on their bills.

The practical effect is that a workload can look cheap on compute and storage and still be expensive once you count the data leaving. A service that reads from a database and serves results to the internet pays egress on every response. A backup job that copies data to another provider pays egress on the whole copy. A training job that pulls a dataset from one region into another pays on the move, before any useful work has happened.

It helps to think of egress as a tax on architecture rather than a line item on a bill. The bill is just where the architecture shows up.

## Why leaving costs money

The fee is not just a transfer cost. It is a switching cost. If moving your data out of a provider costs money, the decision to leave has a price tag attached, and that price tag grows with how much data you have stored. The larger your footprint, the more expensive it is to walk away.

That growth is the important part. A small team with a few terabytes can absorb the exit cost without much thought. A team with years of accumulated data, logs, snapshots, and model artifacts faces a number that scales with everything it has built on top of the provider. The fee turns storage volume into a kind of gravity.

Developers have said this plainly. An Ask HN thread titled [Aren't high Egress fees clearly anti competitive?](https://news.ycombinator.com/item?id=34633657) drew a long discussion about whether the fees are a fair charge for bandwidth or a way to keep customers in place. The thread is a useful snapshot of how practitioners talk about the problem: the complaint is not that transfer has a cost, but that the cost is set by the provider you are trying to leave.

The lock-in argument has a simple shape. You choose a provider, you store data there, and then the price to move that data elsewhere is set by the same company that benefits from you staying. That is not a normal market dynamic, and it is why the fees attract more scrutiny than other cloud charges.

There is a counterargument. Providers say egress covers real costs: network capacity, peering, and the infrastructure to move data across the internet. That is true as far as it goes. The question is whether the price reflects those costs or whether it reflects the cost of leaving.

A useful way to test that question is to ask what changes when a provider drops the fee. If the transfer cost were purely physical, removing the charge on a core service would be an expensive giveaway. If the charge is partly a switching cost, removing it is a competitive move that costs the provider less than it appears to. The behavior of rivals is the best evidence available on which explanation is closer to right.

## What regulators and rivals have said

The scrutiny is not only from developers. Regulators in several markets have looked at cloud switching costs, and egress fees are one of the charges that come up. The concern is the same one developers raise: if leaving a provider is expensive, competition between providers is weaker than it looks.

The rival response has been to remove the charge where it is most visible. OVHcloud has [removed egress fees for Object Storage](https://www.ovhcloud.com/en/public-cloud/prices/), which is a direct answer to the complaint. When a provider drops the fee on a core service, it puts pressure on the others to explain why theirs remains.

Other providers market themselves on the same axis. Carolina Cloud pitches itself as [one third the cost of AWS for data science workloads](https://carolinacloud.io/), and transfer cost is part of that pitch. The existence of these offers matters because it shows the fee is a choice, not a law of physics.

For buyers, these offers are a benchmark. Even if you do not switch, a competitor's published price gives you a concrete number to bring to a renewal conversation, and it makes the egress line on your own bill easier to justify or challenge.

The big providers have not removed egress charges across the board. They still meter data leaving their networks, and the bill still depends on volume and destination. The argument is live, and the pricing pages are where it shows up.

## How teams design around egress

The first move is to cut how much data leaves the origin. Caching at the edge does that: if a request is served from a cache close to the user, the origin does not send the bytes, and the egress bill does not grow. Cloudflare's [Cache Reserve](https://blog.cloudflare.com/cache-reserve-open-beta/) is one example of a tool built to reduce origin load and save on egress fees. The idea is simple: keep a copy of the data nearer the user so the origin is asked less often.

The second move is to keep compute near the data. If a job reads from a database and writes results to storage in the same region, the traffic stays inside the provider's network and is charged at the lower internal rate, or not at all. Moving the job to a different region to save on compute can cost more in egress than it saves.

The third move is to model the transfer cost before choosing a provider. A workload that looks cheap on compute can be expensive once egress is counted. Teams that do this often find the cheapest option is not the one with the lowest sticker price on compute.

A worked example makes the trade-off concrete. Suppose a service serves a large volume of responses from a single region and most of its users are far away. Serving every response from the origin means every byte crosses the internet at the internet rate. Adding an edge cache means most responses never reach the origin, so the egress line shrinks even though the service has not changed. The same logic applies to a batch job: moving the job to sit beside its data removes a cross-region transfer that would otherwise be paid on every run.

A short list of practical levers:

- Cache at the edge so fewer requests reach the origin.
- Keep compute and storage in the same region to avoid cross-region charges.
- Compress and batch transfers so fewer bytes leave.
- Check the egress rate for each destination, not just the headline number.
- Ask providers what they charge to move data out before you commit.

## Where it breaks

Designing around egress works until the workload does not fit the pattern. A backup that must leave the provider for compliance reasons pays the fee no matter how well you cache. A data pipeline that reads from one provider and writes to another pays on both sides. A migration to a cheaper provider pays egress on the way out, which can erase the savings.

The fee also interacts badly with autoscaling. A service that scales up in one region and reads data from another pays cross-region egress on every request. The bill grows with traffic, which is the opposite of what autoscaling is supposed to do.

There is a measurement problem too. Egress is often buried in a bill with many other lines, and teams do not always know which workload is responsible. Without per-workload tagging, the fee is hard to attribute and hard to reduce.

That measurement gap is often the real obstacle. A team can agree in principle that caching would help, but without knowing which workload generates which egress line, it cannot tell whether the cache is worth building or whether a region move would pay for itself. Attribution turns an abstract complaint about cloud pricing into a specific engineering task with a specific expected saving.

## What to do about it

This week, pull your last cloud bill and find the egress lines. Separate them by destination: internet, cross-region, and cross-provider. That gives you a baseline and shows which workload is responsible.

Then check the caching layer. If requests are hitting the origin when they could be served from a cache, that is egress you are paying for no reason. A cache reserve tier or an edge cache is the first place to look.

Next, check region placement. If compute and storage are in different regions, move one of them. The internal transfer rate is lower than the internet rate, and the change is often a configuration edit rather than a rewrite.

Finally, ask your provider what it charges to move data out, and compare it with the alternatives. The answer is part of the cost of choosing a provider, and it should be on the table before you commit, not after.

## The bottom line

Egress fees are a real charge for data leaving a provider, and they are also a switching cost that makes leaving expensive. Regulators and rivals have noticed, and some providers have dropped the fee on core services. Teams that model transfer cost before choosing a provider, and cache at the edge after, pay less and keep their options open. The fee is a design constraint, not a fixed law, and it is worth treating it that way.
