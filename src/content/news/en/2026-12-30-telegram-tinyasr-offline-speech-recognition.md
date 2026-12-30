---
title: "Telegram TinyASR: 34 MB Offline Speech-to-Text Model"
description: "Telegram released TinyASR, a speech-to-text model of 30 to 38 MB per language that runs offline on phones. Learn how accurate it is and where it falls short."
date: 2026-12-30T08:30:36Z
permalink: "telegram-tinyasr-offline-speech-recognition"
summary: ["Telegram released TinyASR, a speech-to-text library covering 75 languages in packs of 30 to 38 MB each.", "It runs on a CPU with no server, and its license moved from GPL-3.0 to Apache 2.0, which suits commercial apps.", "Apple Speech still wins in English, and TinyASR is weaker on meeting audio and some low-resource languages."]
tags: ["speech recognition", "Telegram", "offline AI", "AI tools"]
image: ../images/telegram-tinyasr-offline-speech-recognition.jpg
imageAlt: "A smartphone turning a wave of sound into written text on its screen."
source: {"url": "https://www.marktechpost.com/2026/12/29/telegram-tinyasr-apache-2-on-device-speech-recognition/", "name": "MarkTechPost"}
telegram: "https://t.me/tech_pulse_fa/77"
---

Telegram has released TinyASR, a speech recognition library that turns voice into text right on your phone, laptop or browser. No audio has to leave the device. Each language pack is 30 to 38 MB, and the license has moved from GPL-3.0 to Apache 2.0. If you build apps, or just want voice notes to transcribe without a signal, this one is worth a look.

## 🎙️ What exactly happened?

TinyASR is a speech-to-text model, the kind of tool that turns spoken words into written ones. It covers 75 languages and script variants, and Persian is on the list. The model has about 60 million parameters. Parameters are the numbers a model learns during training, and fewer usually means a lighter model.

The bigger news is that it runs on a CPU and needs no GPU. Telegram's model card says it runs about 39 times faster than real time on a Galaxy Z Fold7, and about 120 times on an Apple M5 Pro. The GitHub README lists slightly different figures, so treat the exact speed as a range.

## 📊 How accurate is it?

Telegram says TinyASR beats Whisper Small on 193 of 197 shared test sets. Whisper is OpenAI's speech model. Against Apple Speech, the result is closer: TinyASR is ahead on 35 of 70 tests. These are Telegram's own numbers, so read them as a claim, not a verdict.

An independent test by ComputingForGeeks gives a more mixed picture. On 200 English clips from FLEURS, TinyASR scored a 9.01% word error rate, while Telegram reported 7.77%. On clean LibriSpeech audio, Whisper Base won by a small margin. On German, though, TinyASR was much better, at 9.11% against 18.95%. Word error rate is the share of words the model gets wrong, so lower is better.

## ⚙️ What does this mean for a real app?

Say you run a note-taking app. Some users send voice messages on the subway or somewhere with no signal. Until now, you either sent that audio to a server and paid for API calls, or made the user wait. With an offline model, the text gets made on the phone itself, and your server stays out of it. Telegram also says the on-device option is cheaper than paying per API call.

A few details matter for builders. Each recognition session accepts exactly one language, so switching languages means starting a new session. On licensing, the crates.io package is still GPL-3.0, so build from GitHub if you want Apache 2.0 terms.

## ⚠️ Where does it fall short?

If your app is mostly in English, Apple Speech is still ahead. Telegram's own table shows Apple leading in English, Spanish, French, German and Japanese.

- 🔍 Uneven languages: word error rate reaches 34.8% for Kurmanji Kurdish and 25.0% for Tamil.
- 🧠 Meeting audio: English error rate rises to 27.7% on the AMI corpus, against 20.6% for Apple Speech.
- 📌 Bigger models: Whisper Large v3 scores better on English, but it is a 3.1 GB download.

For apps that need voice input without a connection, TinyASR is worth testing. For English-heavy products, keep Apple Speech in the comparison and measure both on your own users' recordings.
