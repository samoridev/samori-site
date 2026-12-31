---
title: "Voice Typer"
summary: "Persian push-to-talk dictation for Windows: hold Caps Lock, speak, let go, and the text is typed into whatever app has the cursor. Whisper turns the voice into text, and a language model fixes the spelling."
status: live
year: 2026
role: "Design and build, a personal tool"
stack: ["Python", "Whisper on Groq", "Groq language models", "Windows"]
order: 5
repo: "https://github.com/samoridev/voice-typer"
seo_title: "Voice Typer: Persian Voice Typing for Windows | SAMORI"
seo_description: "Persian push-to-talk dictation for Windows: hold Caps Lock, speak, let go, and the text is typed into any app. Whisper hears it, a language model fixes it."
---
## Why I built it

I write a lot of Persian every day: messages, notes, and the briefs I give my own systems. Typing it is slow. I wanted to speak instead, straight into the app I am already in, without copying text from a separate window.

## What it does

- **Works in any app.** Telegram, the browser, Word, Photoshop: hold Caps Lock, speak, let go, and the text is typed where the cursor is.
- **Fast.** The text appears about one to two seconds after the key is released.
- **Fixes what it hears.** A language model corrects misheard words, spelling, Persian half-spaces and punctuation. English terms inside a Persian sentence come out right, in Persian or Latin letters, whichever you choose.
- **Your own words.** A personal word list for your terms, and automatic "wrong => right" replacements.
- **Pauses your music.** Telegram, Spotify, YouTube in the browser and other players pause while you hold the key, and play again when you let go.
- **Shows its state** with a tray icon: green is ready, red is recording, yellow is converting. A short tap of Caps Lock still works as Caps Lock.

## Privacy and safety

- The API key is encrypted with Windows' own encryption, so only your Windows account can read it.
- The audio is never written to disk. It stays in memory and is thrown away after conversion.
- The log keeps times and errors, never your words. The history file deletes itself after 30 days.
- Only text is typed. Enter, Tab, Esc and invisible direction marks are removed, so a wrong transcript can never send a message or run a shortcut.

## Built for daily use

- If it crashes, it starts again within seconds, and stops with a message if that happens five times in ten minutes.
- If the internet or the VPN drops for a moment, it tries once more. If that fails, the recording is kept and can be sent again from the tray menu.
- A lost key release never leaves the key stuck, and each recording is capped at five minutes.

## Cost

Nothing. It runs on Groq's free tier: about 100 requests a day per speech model, so about 200 dictations a day with the two models it switches between. Groq may change these numbers.
