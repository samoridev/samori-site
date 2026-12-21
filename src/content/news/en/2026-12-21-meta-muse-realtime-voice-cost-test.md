---
title: "Meta Muse Realtime Voice: Speech Model at $0.02 a Minute"
description: "Meta's Muse Realtime Voice keeps talking while agents work in the background. Here's the price, the benchmark scores, and how to test a simple voice assistant."
date: 2026-12-21T16:30:36Z
permalink: "meta-muse-realtime-voice-cost-test"
summary: ["Muse Realtime Voice talks while a Muse model or your own agent works behind the scenes, so users don't sit in silence.", "It costs $0.02 per minute and scores 87 on the AA index, 4 points behind Gemini Live Duplex 1.", "Only 11 languages are verified, and Persian isn't one of them, so test before you launch."]
tags: ["Voice AI", "Meta", "Speech-to-speech", "AI agents"]
image: ../images/meta-muse-realtime-voice-cost-test.jpg
imageAlt: "A microphone and a simple chat window on a screen, representing a voice AI assistant that talks during a live conversation."
source: {"url": "https://www.marktechpost.com/2026/12/18/meta-muse-realtime-voice-speech-to-speech/", "name": "MarkTechPost"}
telegram: "https://t.me/tech_pulse_fa/59"
---

Meta has released Muse Realtime Voice, a speech-to-speech model you can use through the Meta Model API. It costs $0.02 per minute. The big idea is that the voice assistant keeps talking while the heavy work happens in the background, so the user isn't left waiting in silence.

## 🧠 A voice assistant that talks while the work runs

Usually, when an AI agent has to think, search, or run several tools, the user just waits. This model fills that gap. While a Muse model or your own agent works in the background, the voice model answers simple questions right away and gets the deeper result ready.

Say a customer asks, "Where is my order?" The assistant replies that it's checking now. Meanwhile, the agent pulls the account details. When the answer is ready, the assistant brings it up on the next turn. Meta says the model doesn't talk over the user, and it gets short progress notes while the work runs.

## ⚙️ Cost and setup

The list price is $0.02 per minute, or about $1.20 per hour. Reasoning tokens used by the background text model bill separately. Artificial Analysis puts the total at about $1.41 per hour, and $0.21 of that comes from Ember tokens.

- 📌 Connections run over WebSocket, and each connection counts as one session.
- 📌 A session can last up to 60 minutes.
- 📌 Meta advises keeping API keys on your server and routing web or mobile traffic through LiveKit or Pipecat.

Sample code lives in the Meta Model cookbook.

## 📈 Strong at understanding, weaker at finishing the job

On the Artificial Analysis Speech-to-Speech Index, the model scores 87. That's 4 points behind Gemini Live Duplex 1, which scores 91. Its best result is 98.4% on Big Bench Audio, a speech reasoning test. Its weak spot is task success at 82.7%, the lowest among models scoring 86 or higher. It understands well, but it doesn't always finish the job.

Language support is narrower than the training list suggests. Meta trained the model on more than 70 languages but verified only 11: English, Spanish, French, German, Italian, Portuguese, Mandarin, Japanese, Korean, Hindi, and Malay. If your customers speak another language, test it before you commit.

## 🔍 How to test it without a big commitment

If you just want to know whether this fits your work, start small. Connect to the Meta Model API and build a ten-minute conversation. Ask the questions your customers ask most, and time how quickly the replies arrive.

Cheaper voice is good news. Still, before you hand real customer calls to a voice assistant, check that it finishes tasks, not just that it sounds good.
