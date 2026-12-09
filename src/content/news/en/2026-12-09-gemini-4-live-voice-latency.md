---
title: "Gemini 4 Live replies in 0.39s: what it means"
description: "Google's Gemini 4 Live starts speaking in 0.39 seconds. Here's what that speed means for real conversations, how Live Translate performs, and how to test it."
date: 2026-12-09T18:57:07Z
permalink: "gemini-4-live-voice-latency"
summary: ["Google released Gemini 4 Live, which starts its first spoken reply in 0.39 seconds.", "Live Translate covers 70+ languages and starts faster, but each word arrives later.", "Prices are unchanged, and you can test it through the Live API and AI Studio."]
tags: ["Gemini", "Voice AI", "Google", "Live Translate"]
source: {"url": "https://www.marktechpost.com/2026/12/09/google-gemini-4-live-and-live-translate-release/", "name": "MarkTechPost"}
telegram: "https://t.me/tech_pulse_fa/30"
---

Google DeepMind just released a new voice model called Gemini 4 Live. It starts its first spoken reply in 0.39 seconds. So when you finish a sentence, the answer begins almost right away, instead of after a pause that makes you wonder if the phone froze. If you talk to AI a lot, or you want to build a phone agent, that gap matters.

## What does 0.39 seconds actually measure?

Google's main number is time to first audio. That's how long it takes before the first piece of the reply plays. The source doesn't say exactly when the clock starts, so we won't guess. For comparison, the previous model, Gemini 3.8 Live, needed 1.18 seconds.

Half a second is roughly the natural pause between two people talking. Ask 'It's going to rain tomorrow, should I take my umbrella?' and the reply starts without that awkward silence. The conversation feels more like talking and less like waiting for a machine.

## What about the live translation version?

Gemini 4 Live Translate handles speech-to-speech translation across more than 70 languages. Google says the wait before the first translated audio dropped from over 3 seconds to under 2. It also reduces echo, so the model doesn't translate its own output when the phone is on speaker.

There's a tradeoff, though. In Google's charts, the translation starts sooner, but word-by-word lag grew from 4.00 seconds to 4.81 seconds. So you hear the first words faster, but each word lands a little later. Quality scores in the same charts rose from 0.54 to 0.64.

## Read the benchmark numbers carefully

Google reports 79.6% on Tau Voice v2 at high thinking, up from 65.1% for Gemini 3.8 Live. That's a self-reported figure. Artificial Analysis, an independent tester, measured a score of 84.7 on its speech-to-speech index, which puts Gemini 4 Live fourth overall. On its own τ-Voice test, it measured 75.0%, and Phonic 1.1 leads that chart at 82.8%.

So treat the company's number as a starting point, and the independent results as the more reliable check.

## Pricing and how to try it

On the paid tier, audio input costs about $0.005 per minute and audio output about $0.018 per minute. Prices are the same as before. The free tier costs nothing, but Google may use that data to improve its products.

You can try it in a few places:
- The Gemini app and Search Live, which are rolling out now.
- AI Studio, for quick tests in the browser.
- The Live API, if you want to build a prototype, like a simple phone answering bot for a salon or a small shop.

Start with one short, real scenario and time the delay yourself on your own phone. A number on a chart doesn't always feel the same as a real call.

The bottom line: voice replies are now close to the pace of a natural conversation, but you still need to test quality and cost on your own work.
