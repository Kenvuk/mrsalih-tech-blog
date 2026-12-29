---
title: "Local-first software: apps that work offline and sync later"
description: "Local-first apps keep your data on your device and sync when they can. CRDTs make that possible, but conflicts, storage and trust still break the promise."
pubDate: 2026-12-29
category: "Technology"
tags: ["Local-First", "CRDT", "Offline Apps", "Data Ownership", "Sync"]
heroImage: "/images/articles/local-first-software-offline-sync-crdt.jpg"
heroAlt: "Cut-paper illustration of a laptop and phone linked by a dotted sync loop, with loose merged page sheets on a cream ba"
author: "Mr Salih"
generator: n8n
topicKey: "local-first-software"
tldr:
  - "Local-first software keeps the working copy of your data on your device and syncs changes later, so the app still works with no network."
  - "Conflict-free replicated data types (CRDTs) let replicas merge edits without a central server deciding who wins."
  - "The idea was laid out in a 2019 Ink and Switch essay that argued users should own their data in spite of the cloud."
  - "CRDTs solve merge conflicts but not access control, storage growth, or the trust problem of who runs the sync server."
  - "For small teams and personal tools the model fits well; for regulated or high-scale systems it adds real operational cost."
faq:
  - q: "What does local-first software mean?"
    a: "It means the primary copy of your data lives on your own device and the app is fully usable without a network connection. A sync layer later reconciles your changes with other devices or collaborators. The term was popularised by an Ink and Switch essay published in 2019."
  - q: "What is a CRDT in plain words?"
    a: "A conflict-free replicated data type is a data structure designed so that copies on different machines can be edited independently and then merged automatically, with every copy ending up in the same state. The merge rule is built into the data structure itself, so no central server has to pick a winner."
  - q: "Are local-first apps the same as offline apps?"
    a: "No. An offline app works without a network but may not sync at all, or may sync by overwriting. Local-first adds multi-device and multi-user sync on top of offline operation, which is the harder part."
  - q: "Where does local-first break down?"
    a: "Access control is the big one: once data is on a device, revoking someone's access is hard. Storage also grows because CRDTs keep edit history, and someone still has to run and pay for the sync server. Conflict resolution can also produce surprising merges in text and lists."
  - q: "Do I need a server for local-first software?"
    a: "Usually yes, but a much simpler one. The server stores encrypted updates and relays them between devices; it does not need to understand the data or resolve conflicts. Peer-to-peer sync is possible but harder to keep reliable."
  - q: "Is local-first software only for note-taking apps?"
    a: "No. The pattern fits any collaborative tool where edits are small and latency matters: documents, task boards, design tools, field data collection. It fits poorly where a single authoritative record must be enforced immediately, such as a bank ledger."
sources:
  - title: "Local-first software (Ink and Switch, 2019)"
    url: "https://www.inkandswitch.com/essay/local-first/"
  - title: "Local-first software: you own your data, in spite of the cloud (The Morning Paper)"
    url: "https://blog.acolyer.org/2019/11/20/local-first-software/"
  - title: "The cloud is a prison. Can the local-first software movement set us free? (Wired)"
    url: "https://www.wired.com/story/the-cloud-is-a-prison-can-the-local-first-software-movement-set-us-free/"
  - title: "Local-first software (Wikipedia)"
    url: "https://en.wikipedia.org/wiki/Local-first_software"
---

Local-first software keeps the working copy of your data on your own device, so the app runs at full speed with no network and syncs changes when a connection returns. The idea matters now because most of our tools stop working the moment the server is unreachable, and the 2019 Ink and Switch essay that named the category argued that users should own their data in spite of the cloud. The hard part is not offline operation. It is merging edits from several devices without a server deciding who wins.

## What local-first actually means

The term comes from a 2019 essay by Ink and Switch, published as [Local-first software](https://www.inkandswitch.com/essay/local-first/), with the subtitle "you own your data, in spite of the cloud". The authors listed seven ideals: fast response, working across devices, offline use, collaboration, long-term preservation, privacy by default, and user control over data. Read those together and the point is clear. Local-first is not a caching strategy bolted onto a web app. It is a claim about where the authoritative copy lives.

A conventional web app treats the server as the source of truth. Your browser holds a temporary view, and every keystroke may round-trip before it counts. A local-first app inverts that. Your device holds a full replica, edits apply immediately, and the network becomes a background process that catches up later. The Wired piece on the movement, [The cloud is a prison](https://www.wired.com/story/the-cloud-is-a-prison-can-the-local-first-software-movement-set-us-free/), frames the same argument in blunter terms: when the service shuts down or changes its terms, your data goes with it.

That inversion has a cost. Once several replicas can be edited at once, you need a way to reconcile them. If two people rename the same document while offline, someone has to decide what the merged result looks like. Naive approaches, like last-write-wins on the whole file, quietly destroy work. The rest of the design problem is how to merge without losing edits.

It helps to separate the two properties people often blur together. Availability is the ability to keep working with no connection. Convergence is the guarantee that replicas which have seen the same set of edits end up identical. Availability is easy; you just stop asking the network for permission. Convergence is the part that requires a data model, and it is where most of the engineering effort goes.

## The CRDT idea in plain words

A conflict-free replicated data type, usually shortened to CRDT, is a data structure built so that copies can be edited independently and merged automatically. The merge rule lives inside the data structure. Each replica applies the same rule to the same set of updates and arrives at the same result, regardless of the order the updates arrive in. No coordinator has to arbitrate.

A simple example is a grow-only set. Every item carries a unique identifier, and merging two sets means taking the union. Nothing can be removed, so nothing can conflict. Real apps need removal, so designers add tombstones or version vectors that record which replica has seen which change. The Alexey Klokov write-up on [local-first software](https://blog.acolyer.org/2019/11/20/local-first-software/) walks through the same trade-off: the data structures are well understood, but they are not free.

Text is harder than sets. Two people typing in the same paragraph produce interleaved characters, and a CRDT has to place each character relative to its neighbours without splitting a word in the middle. Modern sequence CRDTs do this by assigning each character a stable position that survives concurrent inserts. The result is usually readable, occasionally odd, and deterministic. Every device converges on the same oddity.

The key property is convergence. You do not need to know the order events happened in, only the set of events. That is what lets a phone that has been in airplane mode for a week rejoin and end up with the same document as a laptop that never disconnected. It is also why CRDTs are attractive for peer-to-peer sync, where no reliable ordering exists.

Two families of design are worth knowing. Operation-based CRDTs ship the individual edits and rely on the network delivering each one, which keeps messages small but demands more from the transport. State-based CRDTs ship a whole replica state and merge it, which tolerates lossy or delayed delivery at the cost of bandwidth. Most shipping products sit somewhere between the two, sending compact summaries rather than either extreme.

## How sync works when the network returns

Sync in a local-first system is a background reconciliation. Each device records local changes as a log of operations, and when a connection appears it exchanges those operations with other replicas, directly or through a relay. The relay can be dumb: it stores opaque updates and forwards them. It does not need to parse your document or decide anything.

That is a meaningful shift. A traditional backend is a business-logic layer that validates every write. A local-first relay is closer to a message queue with storage. You can run it yourself, use a hosted service, or in principle skip it and sync peer to peer. The [Wikipedia entry on local-first software](https://en.wikipedia.org/wiki/Local-first_software) describes the category in these terms: data lives primarily on devices, and synchronisation is a background concern.

Encryption fits naturally here. Because the relay does not need to read the data, updates can be encrypted on the device and stored as ciphertext. That is a better privacy story than a server that holds plaintext and promises not to look. It also means the relay cannot help with conflict resolution, access checks, or search.

A worked scenario helps. Two people edit a shared task board on a train with no signal. One marks a task done; the other moves it to a different column. When both reconnect, the CRDT merges the two operations: the task is done and it sits in the new column. A last-write-wins system would have kept one change and dropped the other. Neither user sees a conflict dialog.

Now extend the scenario. A third person on a laptop renames the board and deletes a column while both phones are still offline. When all three reconnect, the merge has to reconcile three independent histories. The rename applies, the deleted column disappears along with its tasks, and the task that was marked done in the moved column ends up in the surviving column with its completion flag intact. No one had to be online at the same moment, and no one had to pick a winner.

## Where it breaks

Access control is the sharpest failure. If a collaborator has a full copy on their laptop, revoking their access means asking them to delete it. You cannot enforce that. In a server-centric app, removing someone from a project cuts them off immediately. Local-first trades that guarantee for offline capability, and for some products that trade is unacceptable.

Storage growth is the second problem. CRDTs keep history so replicas can merge correctly. A long-lived document accumulates operations and tombstones, and the file grows even when the visible content does not. Teams handle this with compaction and snapshots, but compaction is subtle: you must not discard history that a disconnected replica still needs.

Conflict resolution can also surprise users. Automatic merges are deterministic, not necessarily sensible. Two people renaming a section may end up with a merged title neither wrote. Lists and tables are worse than prose, because concurrent inserts at the same position need a tie-break rule. The app converges, but the result can look like a bug.

Finally, someone still runs the server. Local-first reduces the server's job but does not remove it. You need storage, backups, and a way to get a new device up to speed. The Ink and Switch essay is honest about this: the ideals are aspirations, and real products land somewhere short of them.

A fifth issue is harder to see in a demo: schema change. When the document format evolves, every offline replica may still be writing the old shape. Migrations have to be designed so that an old device rejoining later does not corrupt the merged result, which usually means versioning the operations themselves rather than just the file.

## Who it suits and who should wait

Local-first fits tools where edits are small, latency matters, and users work in bursts: note-taking, task boards, design canvases, field data collection, and anything used on a train or in a basement. It also fits products where users care about owning their files, because the data is already on disk in a usable format.

It fits poorly where a single authoritative record must be enforced immediately. A bank ledger, an inventory count, or a booking system with double-booking risk needs a coordinator. You can build those on CRDTs, but you will spend your time re-imposing the constraints the CRDT was designed to relax.

Regulated environments are a middle case. Auditors want to know who changed what and when. CRDT logs can provide that, but the access-control gap and the encryption story complicate compliance. Expect legal review before adoption, not after.

For small teams the operational cost is low. A relay is simpler than a full backend, and the client does more of the work. For large products the cost shifts to client complexity: every device now runs merge logic, and bugs there are hard to reproduce because they depend on edit order.

## What to do about it

If you are evaluating local-first for a product, start with the data model, not the sync library.

1. Write down which operations must be immediately consistent and which can merge later. If the list of must-be-immediate items is long, local-first is probably wrong.
2. Pick a CRDT library that matches your data shapes, and test merges with realistic concurrent edits before you commit. Merge bugs are cheaper to find in a prototype.
3. Decide where the relay runs and who pays for it. Self-hosting is an option, but backups and key management are your job.
4. Design the access story explicitly. If revocation matters, plan for a server-enforced layer or accept that you cannot guarantee it.
5. Measure storage growth on a long-lived document. Set a compaction policy early.

If you are a user, the practical test is simple. Turn off the network and keep working for an hour. If the app still saves, syncs later, and gives you a file you can open without the vendor, you have most of the benefit. If it shows a spinner, you have a web app with a cache.

## The bottom line

Local-first software is a real architectural choice with a clear payoff: apps that stay fast and usable when the network does not. CRDTs make multi-device merging tractable without a central referee, and the 2019 Ink and Switch essay still describes the target well. The costs are access control, storage growth, and the fact that someone still runs a server. Teams building collaborative tools for small groups should look closely; teams enforcing strict consistency should not. The people who benefit most are users who want their files to outlive the service that made them.

## The bottom line
