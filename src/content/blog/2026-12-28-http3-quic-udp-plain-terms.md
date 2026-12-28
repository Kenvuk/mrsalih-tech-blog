---
title: "HTTP/3 runs on UDP now. Here is what that fixed and what it broke"
description: "QUIC moved the web's transport from TCP to UDP. That fixed head-of-line blocking and handshake latency, and created new problems with middleboxes, CPU cost and debugging."
pubDate: 2026-12-28
category: "Technology"
tags: ["HTTP/3", "QUIC", "UDP", "Networking", "Web Performance", "TCP"]
heroImage: "/images/articles/http3-quic-udp-plain-terms.jpg"
heroAlt: "Glowing geometric packet streams splitting into parallel paths through a dark tunnel, suggesting independent data stre"
author: "Mr Salih"
generator: n8n
topicKey: "why-http3-udp"
tldr:
  - "HTTP/3 replaces TCP with QUIC, a transport built on UDP that adds reliability, congestion control and encryption in user space."
  - "The main wins are independent streams (no head-of-line blocking between requests) and fewer round trips to establish a connection."
  - "The costs are real: more CPU per connection, harder debugging, and networks that treat UDP as suspicious traffic."
  - "Browsers and large CDNs already negotiate HTTP/3 widely, but it is an optimization, not a rewrite of how the web works."
faq:
  - q: "Is HTTP/3 actually faster than HTTP/2?"
    a: "On lossy or high-latency networks, usually yes, because a lost packet only stalls the stream it belonged to. On a clean low-latency connection the difference is often small, since the handshake savings and stream independence matter most when packets are being dropped."
  - q: "Why use UDP if UDP is unreliable?"
    a: "UDP is just a thin wrapper around IP with a port number. QUIC builds its own reliability, ordering and congestion control on top of it, inside the application, so it can change those mechanisms without waiting for operating system updates."
  - q: "Does HTTP/3 break firewalls and VPNs?"
    a: "Sometimes. Some networks block or throttle UDP, and some middleboxes make assumptions about TCP ports and packet timing. Clients handle this by falling back to HTTP/2 over TCP, which is why HTTP/3 is usually advertised as an option rather than a requirement."
  - q: "Do I need to change my website to support HTTP/3?"
    a: "Usually no. If you sit behind a CDN or a modern web server, HTTP/3 is typically a setting or a default. Your application code does not change, because the browser and server negotiate the protocol version."
  - q: "Why can't browsers just expose raw UDP to JavaScript?"
    a: "Raw UDP in a web page would let any site send arbitrary packets to arbitrary addresses, which is a large abuse and privacy surface. WebTransport and WebRTC give controlled UDP access instead, with encryption and consent built in."
sources:
  - title: "Why HTTP/3 uses UDP protocol under QUIC instead of TCP"
    url: "https://www.gosink.in/why-http-3-uses-udp-protocol-under-quic-instead-tcp/"
  - title: "Cloudflare: HTTP/3 will be enabled on your zone in the next month"
    url: "https://news.ycombinator.com/item?id=24649398"
  - title: "Why can't I send UDP packets from a browser?"
    url: "https://gafferongames.com/post/why_cant_i_send_udp_packets_from_a_browser/"
  - title: "Why can't we have raw UDP in JavaScript?"
    url: "https://www.computerenhance.com/p/no-really-why-cant-we-have-raw-udp"
  - title: "QUIC"
    url: "https://en.wikipedia.org/wiki/QUIC"
---

HTTP/3 is the first version of the web's core protocol that does not run on TCP. It runs on QUIC, a transport protocol built on top of UDP, and it is already negotiated by browsers and major CDNs. That shift fixed two long-standing problems, head-of-line blocking and slow connection setup, and it introduced new costs in CPU, debugging and network compatibility.

## What HTTP/3 actually changed

The short version: HTTP/3 keeps HTTP semantics (methods, headers, status codes) and swaps the transport underneath. Instead of TCP, it uses QUIC, which the [encyclopedia entry](https://en.wikipedia.org/wiki/QUIC) describes as a general-purpose transport protocol originally designed at Google and standardized by the IETF.

The crucial detail is that QUIC is not UDP in any meaningful sense. UDP provides almost nothing: a port number, a length and a checksum. Everything that makes a connection reliable, ordered and congestion-controlled is implemented by QUIC itself, in user space, on top of UDP datagrams. That is the answer to the common question of [why HTTP/3 uses UDP under QUIC instead of TCP](https://www.gosink.in/why-http-3-uses-udp-protocol-under-quic-instead-tcp/): UDP is the escape hatch that lets the transport evolve without waiting for kernel and operating system updates.

That last point matters more than it sounds. TCP lives in the operating system kernel. Changing it means shipping a new OS, and the internet has a long tail of old kernels. QUIC lives in the browser and the server process, which ship on a different schedule. A new congestion control idea can reach users in a browser release instead of a decade.

Encryption is part of the transport now, not a layer on top. In QUIC, the handshake and the transport headers are protected by TLS 1.3. That removes a class of middlebox interference, but it also removes some of the visibility network operators used to have.

It is worth being precise about what moved. Reliability, ordering, flow control and congestion control are no longer kernel services a process asks for; they are code the application links in. That gives implementers room to experiment, and it also means every connection carries the cost of that code in the process that owns the socket rather than in a shared kernel path.

## Why TCP's head-of-line blocking hurt

TCP delivers a byte stream in order. If one segment is lost, everything behind it waits in the receive buffer until the retransmission arrives, even if those later bytes belong to a completely different request. On a page that opens many parallel connections, one lost packet can stall several unrelated resources.

HTTP/2 tried to help by multiplexing many requests over a single TCP connection. It succeeded at reducing connection count, and it made this blocking worse in one way: now all those streams shared one ordered pipe, so a single loss stalled all of them.

QUIC fixes this by making streams independent at the transport layer. Each stream has its own ordering. A lost packet carrying data for stream A does not block stream B, because stream B's packets can be delivered and processed immediately. The retransmission only affects the stream that lost data.

This is the headline improvement, and it is easiest to see on bad networks. On a clean fiber connection with no loss, HTTP/2 and HTTP/3 feel the same. On a congested mobile link with a few percent packet loss, the difference shows up as pages that stop stalling on a single dropped packet.

A worked scenario makes the difference concrete. Imagine a page that needs a stylesheet, a script and a hero image, all multiplexed over one connection. Under HTTP/2, if the packet carrying the stylesheet is dropped, the script and image bytes that arrive afterwards sit in the TCP receive buffer unread, because TCP cannot hand them up out of order. The browser cannot render, cannot run the script, and waits. Under HTTP/3, the same drop delays only the stylesheet stream; the script and image are delivered and processed while the retransmission is in flight. The user sees a page that is partly usable instead of one that is frozen.

The same logic applies inside a single large response. A video segment or a large JSON payload split across streams can be reassembled independently, so a loss in one part does not stall the rest of the connection's work. That is why the benefit compounds on pages with many small resources, which is most of the modern web.

## The handshake got shorter

TCP plus TLS used to take multiple round trips before the first byte of an HTTP request could be sent. QUIC merges the transport and cryptographic handshake, so a new connection needs fewer round trips, and a returning connection can often send data in the first flight.

That saving is small in milliseconds on a fast local network and large on a long-distance mobile connection, where each round trip is expensive. It is the reason QUIC was attractive to companies serving users far from their data centers.

It also explains the rollout pattern. When Cloudflare announced it would [enable HTTP/3 on customer zones by default](https://news.ycombinator.com/item?id=24649398), the discussion focused on how invisible the change would be to site owners. The protocol negotiation happens in the browser and the edge, so most sites got the benefit without touching application code.

There is a second-order effect here that is easy to miss. Because the handshake is shorter, opening a new connection is cheaper, which changes the calculus for connection reuse. A client that would once have held a single long-lived TCP connection open to avoid handshake cost has less reason to do so, and a client that reconnects after a network change pays less for it. On mobile, where the radio state and the network path change constantly, that matters more than the raw millisecond count suggests.

## Where it still hurts

UDP is not universally welcome. Some corporate networks, hotels and older firewalls block or rate-limit UDP because it is associated with gaming, VPNs and amplification attacks. A client that tries HTTP/3 on such a network may see timeouts before falling back to TCP, which makes the first page load slower rather than faster.

CPU cost is the second issue. Processing QUIC in user space is more expensive per byte than kernel TCP, and the encryption is mandatory rather than optional. Servers that handle many short connections pay for that in CPU time, which is why some operators enable HTTP/3 selectively rather than everywhere.

Debugging is harder. Packet captures are encrypted, so tools that used to read TCP headers now see opaque UDP. You need QUIC-aware logging and key export to inspect traffic, and many operations teams have not built that muscle yet.

There is also a subtler problem: middleboxes that assume TCP behavior, such as connection tracking and NAT timeouts, can behave oddly with long-lived UDP flows. QUIC includes keepalive and connection ID mechanisms to cope, but the network does not always cooperate.

The practical consequences of these costs break down by role:

- Network operators lose the cheap visibility they had with plaintext TCP headers, and must rely on endpoints to export keys or logs if they need to inspect traffic.
- Server operators pay more CPU per byte, which shows up most clearly on hosts serving many short-lived connections.
- Application teams inherit a protocol that can fail in ways their existing dashboards do not distinguish, because a stalled UDP path and a slow origin look similar from the outside.
- End users on restrictive networks can see a slower first load when the QUIC attempt times out before the TCP fallback succeeds.

None of these are reasons to avoid HTTP/3, but each one is a reason to enable it deliberately rather than assume it is free.

## Why browsers do not expose raw UDP

A natural question is why a web page cannot just open a UDP socket directly. The answer is abuse and consent. A page that could send arbitrary UDP packets could scan local networks, amplify attacks or bypass origin boundaries. The [long discussion of why browsers do not expose raw UDP](https://www.computerenhance.com/p/no-really-why-cant-we-have-raw-udp) walks through the threat model, and the shorter version is that the web's security model depends on not giving untrusted code that power.

The compromise is WebTransport, which gives pages a QUIC-based channel with encryption and origin checks, and WebRTC, which gives peer-to-peer data channels with similar constraints. Both are controlled access to UDP-like behavior, not raw sockets. That trade-off is deliberate, and it is why the [older question of why you cannot send UDP packets from a browser](https://gafferongames.com/post/why_cant_i_send_udp_packets_from_a_browser/) has stayed relevant for years.

The same logic explains why mesh networking tools such as Tailscale show up in discussions of [real business use cases](https://news.ycombinator.com/item?id=28591405) and [zero-trust setups](https://news.ycombinator.com/item?id=28586821): they need UDP for NAT traversal and direct paths, and they spend a lot of engineering effort on fallbacks when UDP is blocked.

That last point generalizes. Any system that depends on UDP for direct connectivity has to assume the network will sometimes refuse it, and has to carry a fallback path that is slower but reliable. HTTP/3 makes the same assumption, which is why the fallback is part of the design rather than an afterthought.

## What to do about it

If you run a website, the practical steps are small. First, check whether your CDN or server already offers HTTP/3 and whether it is enabled. Most major providers do, and it is usually a toggle.

Second, make sure your fallback works. Test your site on a network that blocks UDP, such as some corporate Wi-Fi, and confirm that it still loads over HTTP/2. A broken fallback is worse than no HTTP/3.

Third, measure before and after. Compare time to first byte and page load on a throttled mobile profile, not just on your office connection. If there is no measurable gain, the CPU cost may not be worth it.

Fourth, prepare your debugging stack. Learn how to export QUIC keys and read qlog files, and make sure your observability tools can distinguish HTTP/3 from HTTP/2 traffic.

Finally, do not rewrite your application around it. HTTP/3 is a transport optimization. Your routes, caching and content still matter more than the protocol version underneath.

A checklist version of the same advice:

- Confirm the protocol is offered and enabled at your edge or origin.
- Verify the TCP fallback on a UDP-hostile network.
- Measure on a throttled mobile profile, not only on a fast office link.
- Instrument for QUIC: key export, qlog, and protocol-aware dashboards.
- Leave application logic alone until the transport numbers justify changes.

## The bottom line

HTTP/3 on QUIC is a real improvement for lossy and high-latency networks, and it is now common enough that most users get it without knowing. The costs are operational rather than architectural: more CPU, harder debugging and occasional network incompatibility. For most sites the right move is to enable it where it is offered, verify the TCP fallback, and measure rather than assume. It is not a rewrite of the web, just a better pipe under the same request and response model.
