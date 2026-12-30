---
title: "Text to speech in the browser: what the Web Speech API can and can't do"
description: "Every modern browser can speak. What SpeechSynthesis really is, why voice quality varies so much, and the jobs it does well — proofreading, pronunciation, reading hands-free."
pubDate: 2026-12-30
category: "Technology"
tags: ["Text to Speech", "Web Speech", "Accessibility", "Tools"]
author: "Mr Salih"
generator: human
tldr:
  - "speechSynthesis is built into browsers and uses the voices installed on the device — no API key, no upload."
  - "Local voices work offline and sound robotic on old systems; cloud voices sound natural but need a connection."
  - "Pages cannot record the synthesised sound, so the Web Speech API is for listening, not for exporting audio."
  - "It reads Arabic and other languages correctly if the device has a voice for that language."
faq:
  - q: "How do I get my browser to read text aloud for free?"
    a: "Open the Text to Speech tool on this site, paste the text, choose a voice and press Speak. Browsers expose the operating system's speech engine through an API called SpeechSynthesis; nothing is installed, no key is needed and the text is not sent anywhere by the page."
  - q: "Can I save the audio as an MP3?"
    a: "Not from the browser's speech API: pages can start and stop speech but cannot capture it. To produce an audio file you need a text-to-speech engine that renders audio — a local model or a paid service — which is a different tool."
  - q: "How do I make it read Arabic or French?"
    a: "Pick a voice whose language code matches — ar, fr, es and so on are shown next to each voice in the list. If no voice for that language exists, the operating system has no speech pack for it; installing one or switching browsers usually fixes that."
---

Every serious desktop and phone browser since around 2013 ships with a speech synthesiser reachable through a small JavaScript interface called SpeechSynthesis. You hand it a string, a voice, and a few numbers — rate, pitch, volume — and the machine talks. No account, no key, no network request from the page. The quality of what you hear, though, depends entirely on the voices the operating system provides, which is why the experience ranges from 1990s robot to something close to a podcast narrator.

## Two kinds of voices

Local voices run on your device through the OS speech engine. Windows and macOS have shipped decent ones for years; recent macOS versions and Windows 11 have genuinely good natural voices. They work offline and start instantly. Cloud voices — Edge's "Natural" voices, Chrome's "Google" voices — are streamed from the vendor's servers: extremely human-sounding, but they need a connection and are offered at the browser vendor's discretion. The tool here lists what your browser exposes, marks each voice local or online, and groups them by language code (en-US, fr-FR, ar, ja…). If the list is short, the device is short of speech packs.

## Where this is genuinely useful

- **Proofreading:** hearing your own text read back is the fastest way to catch repetitions and sentences that fall apart — the ear hears what the eye skims.
- **Pronunciation practice:** choose a target-language voice and slow it to 0.7×.
- **Accessibility:** listening to an article, an email or a document when reading is hard or your hands are busy.
- **Low-vision use:** the OS usually has a screen reader, but a simple paste-and-listen box is often quicker for one passage.

## What it cannot do

The API plays sound; it does not hand the audio to the page. There is no official way to record the synthesised speech into a file, which is the line between "text to speech" as a listening tool and TTS as an audio-production tool. Long text is passed as one utterance, and some engines stop after a few minutes — the tool here splits the text into sentence-sized chunks and queues them to work around that. Background tabs may also have speech paused by some browsers.

## Why a local tool, not a website with an account

Pasting text into a cloud TTS website means the text goes to that website. People read aloud drafts, emails, study notes and confidential documents. A page that hands the text straight to the device's own speech engine keeps that private and costs nothing; the <a href="/tools/text-to-speech/">Text to Speech tool</a> on this site is static HTML plus one small script, works offline with local voices, and always picks whichever voice you choose, in whichever language the device has. If you need to check how text is pronounced in Arabic, pair it with the <a href="/tools/arabic-tashkeel/">tashkeel tool</a> and listen with a vocalised voice.
