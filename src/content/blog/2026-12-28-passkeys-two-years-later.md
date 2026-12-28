---
title: "Passkeys after two years: what changed, what broke, and who still needs a password manager"
description: "Passkeys moved from demo to default login on major platforms. The gains are real, but account recovery, cross-platform sharing and legacy systems still trip people up."
pubDate: 2026-12-28
category: "Technology"
tags: ["Passkeys", "WebAuthn", "FIDO2", "Password Managers", "Authentication", "Security"]
heroImage: "/images/articles/passkeys-two-years-later.jpg"
heroAlt: "Abstract neon geometric key and vault forms glowing in lime green, cyan and magenta against a dark violet background."
author: "Mr Salih"
generator: n8n
topicKey: "passkeys-explained"
tldr:
  - "Passkeys replace the shared secret with a key pair tied to your device or password manager, so there is no password to phish or reuse."
  - "The biggest practical change is that major platforms now prompt for passkeys by default, which makes the technology visible to ordinary users."
  - "The hard parts are no longer cryptographic: account recovery, syncing across ecosystems and supporting old systems cause most of the friction."
  - "A password manager is now the closest thing to a portable passkey vault, and choosing one carefully matters more than it did before."
  - "Organisations rolling out passkeys should plan recovery and fallback paths before they turn passwords off."
faq:
  - q: "Are passkeys safer than passwords?"
    a: "Yes, in the specific sense that there is no shared secret to steal or guess. A passkey is a key pair: the private half stays on your device or in your password manager, and the site only ever sees the public half. That removes phishing and credential-stuffing as attack paths, though it does not remove the need to protect your device and your account recovery."
  - q: "What happens if I lose the device that holds my passkey?"
    a: "It depends entirely on where the passkey lives. If it is synced through a platform account or a password manager, you sign in on a new device and the passkey comes with you. If it is device-bound and unsynced, you fall back to whatever recovery method the service offers, which may be an email link, a backup code or a support ticket."
  - q: "Can I use the same passkey on an iPhone and a Windows laptop?"
    a: "Increasingly yes, but it is not automatic. Cross-platform use works when the passkey is stored in a password manager that runs on both systems, or when the platforms support cross-device authentication. Passkeys that live only in a platform keychain tend to stay inside that ecosystem."
  - q: "Do passkeys replace multi-factor authentication?"
    a: "In practice they often collapse two factors into one step. Unlocking the device or the password manager is the second factor, and the cryptographic challenge is the first. That is why passkey sign-in usually feels like a single tap rather than a password plus a code."
  - q: "Why do some sites still ask for my password after I set up a passkey?"
    a: "Because passkeys are usually added alongside passwords rather than replacing them. Many services keep the password as a fallback for recovery, for older clients, or for accounts that have not finished migrating. Until a service explicitly retires password login, expect both options to appear."
  - q: "Is it worth setting up passkeys now?"
    a: "For most people, yes, on the accounts that matter most: email, banking and anything that can reset the others. Start there, keep your recovery codes somewhere you can reach, and do not delete your password until you have confirmed you can sign in from a second device."
sources:
  - title: "Don't implement passkeys. Five Day 2 issues explained"
    url: "https://www.corbado.com/blog/passkey-day-2-problems"
  - title: "What is FIDO2? WebAuthn, CTAP and passkeys explained"
    url: "https://u2secured.com/blog/what-is-fido2"
  - title: "Microsoft is changing how you log in to your accounts"
    url: "https://www.washingtonpost.com/technology/2024/05/02/passkeys-explained-microsoft-xbox-password/"
  - title: "Multi-factor authentication"
    url: "https://en.wikipedia.org/wiki/Multi-factor_authentication"
  - title: "Passkeys, Explained for a Developer"
    url: "https://gist.github.com/david-crespo/0a4e5fcf8cd95d02e2673bcfff25cae4"
---

Passkeys are no longer a demo. Two years after the major platforms started prompting for them, they have become a default sign-in option on phones, laptops and a growing list of services, and the security case has held up. What has changed is less about cryptography and more about plumbing: where the key lives, how it moves between devices, and what happens when it does not.

The short version is that passkeys work, but the experience is still uneven. The people having the worst time are not the ones being phished. They are the ones who set up a passkey on one device, bought another, and discovered that the two ecosystems do not share a keychain.

## What a passkey actually is

A passkey is a key pair, not a password. When you create one, your device generates a private key that never leaves the hardware or the vault holding it, and a public key that gets registered with the service. Signing in is a challenge-response exchange: the site sends a random value, your device signs it, and the site verifies the signature against the public key it stored.

That design removes the two things that make passwords dangerous. There is no shared secret sitting on a server for an attacker to dump, and there is nothing to type into a fake login page, because the signature is bound to the real domain. A phishing site can copy the look of a login form, but it cannot make your device sign a challenge for a domain it does not control.

Underneath, this is the FIDO2 stack: WebAuthn in the browser and CTAP between the browser and the authenticator, as outlined in [this overview of FIDO2, WebAuthn and CTAP](https://u2secured.com/blog/what-is-fido2). The important part for users is that the standard is deliberately boring. It defines the ceremony, not the storage. Whether the private key sits in a phone's secure enclave, a hardware token or a password manager's encrypted vault is an implementation choice.

That choice is where most of the real-world variation comes from. Two people can both say they use passkeys and have completely different experiences, because one has a synced vault and the other has a key bound to a single laptop. The ceremony looks identical in both cases; the consequences diverge the moment a device is replaced, lost or reset.

## Why you are suddenly seeing passkey prompts

The visibility change is the clearest shift. Major platforms began pushing passkeys into mainstream account flows, and coverage such as [the Washington Post's explainer on Microsoft's login changes](https://www.washingtonpost.com/technology/2024/05/02/passkeys-explained-microsoft-xbox-password/) captured the moment when a consumer account, not just an enterprise one, started asking for a passkey.

Once the prompt appears in a sign-in flow people already use daily, adoption stops being a security decision and becomes a tap. That matters more than any standards document. Most people do not go looking for authentication upgrades; they accept the one that appears in front of them.

The prompts also changed expectations. Users who have signed in with a fingerprint once tend to notice when a service still demands a password and a six-digit code. That impatience is now pressure on product teams, and it is arguably doing more for adoption than any security awareness campaign.

There is a downside to the prompt. A passkey offered before a user understands where it is stored can create a false sense of safety. If the key lives only on a phone that is about to be traded in, the user has gained convenience and lost a recovery path they did not know they needed. The prompt rarely explains which of those two outcomes just happened, and the account settings page where the answer lives is a place most people never visit.

## Why password managers matter more than ever

A password manager used to be a place to keep strings of characters. Now it is often the closest thing to a portable passkey vault, and that changes what you should want from one.

The core problem is ecosystem gravity. Platform keychains are excellent inside their own walls and awkward outside them. A passkey created in one vendor's keychain tends to work beautifully on that vendor's devices and require a workaround everywhere else. A password manager that runs on multiple operating systems and browsers can hold the same passkey and present it wherever you sign in, which is the difference between a credential and a credential you can actually use.

That makes three questions worth asking before you commit:

- Does the manager support passkey storage at all, and on every platform you use?
- Can you export or back up your vault, or are you locked into one vendor's cloud?
- What is the recovery process if you lose the device that unlocks the vault?

None of these are glamorous questions. They are the ones that decide whether a passkey is an asset or a liability two years from now.

There is a trade-off worth naming. A synced vault is convenient and portable, but it concentrates risk: whoever compromises the vault's master credential gets the passkeys inside it. A device-bound key is harder to move and harder to steal. Most people will end up with a mix, and that is fine as long as they know which accounts sit in which bucket.

A useful habit is to write that bucket list down once. Email, banking and work identity in the synced vault; low-value accounts on the device; anything you cannot afford to lose duplicated in both. The list takes five minutes and turns an abstract trade-off into a decision you can actually check later.

## The migration headaches nobody demoed

This is where the honest reporting belongs. The cryptographic core of passkeys has been solid. The operational edges have not, and a [developer write-up on Day 2 passkey problems](https://www.corbado.com/blog/passkey-day-2-problems) is blunt about it: getting passkeys working is the easy part, and living with them is where teams get stuck.

The issues tend to cluster in predictable places:

1. Account recovery. A passkey can be lost with a device, and every service needs a fallback. Email links and backup codes become the weakest link in an otherwise strong chain.
2. Cross-device flows. Signing in on a device that does not hold the key depends on cross-device authentication, which is supported unevenly and confuses users when it fails silently.
3. Legacy clients. Old apps, command-line tools and internal systems often assume a password field exists. Retiring it breaks things nobody remembered were connected.
4. Shared and service accounts. Passkeys are built around a person with a device. Teams that share a login, or automate one, find the model awkward.
5. Support load. When a passkey fails, the user cannot read an error message to a helpdesk agent. The failure is opaque, and that makes triage slow.

None of these are reasons to abandon passkeys. They are reasons to stop treating passkey rollout as a security project alone. It is a support project, a documentation project and, in large organisations, a change-management project.

The sequencing matters too. Teams that turn off passwords on the same day they turn on passkeys inherit every one of these problems at once, with no fallback to point users toward. Teams that run both in parallel for a quarter get something more valuable than a clean launch: a list of the accounts and devices that were quietly depending on the old flow.

## Where it breaks in practice

The failures users actually hit are mundane. A passkey created on a work laptop does not appear on a personal phone. A browser profile that was reset loses access to a synced vault. A site offers a passkey, then still asks for the password on a different subdomain.

Multi-factor authentication literature is a useful frame here: the [Wikipedia entry on multi-factor authentication](https://en.wikipedia.org/wiki/Multi-factor_authentication) describes factors as something you know, something you have and something you are. A passkey collapses the first two into a single gesture, because possession of the device plus the unlock is doing the work. That is elegant, and it also means the device becomes the account.

That concentration is the real risk. If your phone is the only place your passkeys live and your phone is stolen or wiped, you are not dealing with a forgotten password. You are dealing with a recovery process, and recovery processes are where attackers have historically done their best work.

A practical rule follows: never let a single device be the only route into an account that can reset your other accounts. Email first, then banking, then everything else.

## What to do about it

Concrete steps for this week, in order of payoff:

1. Turn on passkeys for your primary email account. It is the account most likely to be used to reset everything else, and most major providers now support it.
2. Check where the passkey is stored before you rely on it. If the prompt says it will be saved to a platform keychain, understand that it will not follow you to a different ecosystem.
3. Set up a password manager that supports passkeys on the platforms you actually use, and move your most important accounts into it.
4. Store backup codes somewhere you can reach without the device. A printed sheet in a drawer beats a note on the phone you might lose.
5. Test recovery once. Sign in from a second device or a private window and confirm the fallback path works before you need it.
6. For anything you administer, keep passwords enabled alongside passkeys until you have documented the recovery flow for people who lose a device.

None of this takes long. The point is to find the gaps on a quiet afternoon rather than on the day a phone goes into a river.

## The bottom line

Passkeys have earned their place. They close off phishing and credential reuse in a way that no password policy ever managed, and the fact that major platforms now prompt for them means ordinary users are getting the benefit without reading a spec.

The unfinished business is portability and recovery. Until cross-ecosystem sharing is boring and recovery is obvious, the device you hold and the vault you trust will matter as much as the cryptography. Choose a password manager the way you would choose a backup drive: for what happens when things go wrong, not for how it looks when they do not.

If you set up passkeys this week, do it on your email account first, confirm you can recover it from a second device, and leave the password in place until you have. That is the whole migration in three steps, and it is still the part most people skip.
