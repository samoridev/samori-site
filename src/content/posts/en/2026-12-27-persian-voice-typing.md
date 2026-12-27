---
title: "I built my own Persian voice typing for Windows"
description: "Hold a key, speak, let go: how a small Python tool types Persian into any app, and the safety rules that make it fit for daily use."
date: 2026-12-27T13:00:00Z
tags: ["Voice Typer", "Python", "Speech to text"]
---
I write Persian all day: messages, notes, and the long briefs I give my own systems. Typing it is slow. I wanted to speak instead, straight into the app I am already in.

So I built [Voice Typer](/work/voice-typer/), a small Windows tool that does one thing. Hold Caps Lock, speak, let go, and the text is typed wherever the cursor is: Telegram, the browser, Word, Photoshop.

## How it works

1. Holding the key starts a recording. It stays in memory and never touches the disk.
2. Letting go sends the audio to Whisper on Groq, which turns it into text.
3. A Groq language model cleans that text: misheard words, spelling, Persian half-spaces and punctuation.
4. The tool types the result where the cursor is, about one to two seconds after the key is released.

## The details that make it usable

Turning speech into text is the easy part. The work is in the small things around it.

- **Half-spaces.** Persian writes many words with a zero-width non-joiner inside them. The correction step puts them in, so the text needs no cleanup before it is sent.
- **English inside Persian.** I say "sound effect" or "transition" in the middle of Persian sentences all the time. The tool writes them correctly, in Persian or in Latin letters, whichever I chose in the settings.
- **My own words.** A personal word list for names and terms, and automatic "wrong => right" replacements for the few the model keeps missing.
- **Music pauses.** Telegram, Spotify and YouTube in the browser pause while I hold the key and play again when I let go.
- **Caps Lock still works.** A short tap toggles capitals as before; only holding it records.

## Rules for a tool that types for you

A program that types into any window can do harm if it types the wrong thing. So it has a few rules it never breaks.

- **Only text is typed.** Enter, Tab, Esc and invisible direction marks are stripped out, so a bad transcript can never send a message or trigger a shortcut.
- **The key is locked.** The API key is encrypted with Windows' own encryption, so only my Windows account can read it.
- **Nothing more is kept than needed.** The audio is thrown away after conversion. The log keeps times and errors, never words. The history deletes itself after 30 days, and pasted text stays out of the Windows clipboard history.

## Built to keep running

It restarts itself after a crash, and stops with a message if that happens five times in ten minutes. If my internet or VPN drops for a moment, it tries once more, then keeps the recording so I can send it again from the tray menu. A lost key release never leaves the key stuck, and each recording is capped at five minutes.

## What it costs

Nothing. Groq's free tier gives about 100 requests a day per speech model, and the tool switches between two models, so I get about 200 dictations a day. Groq may change these numbers; the tray icon shows what is left today.

## What it taught me

The same thing my bigger systems taught me. First decide what the tool must never do, then handle the small failures quietly. The code is [on GitHub](https://github.com/samoridev/voice-typer), with setup steps in Persian.
