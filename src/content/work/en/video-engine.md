---
title: "Video Engine"
summary: "From photos, a ready clip or a script to a finished short: the edit, captions, voice and music, with approval at each step."
status: building
year: 2026
role: "Design and build"
stack: ["n8n", "Remotion", "FFmpeg", "faster-whisper", "edge-tts", "OpenRouter"]
order: 2
category: "Video system"
challenge: "Short video is where attention is, and it is the slowest format to make: script, footage, edit, captions and music, again for every post."
solution: "A render service on SAMORI's own server turns photos, a ready clip or a script into an edited short, and each video waits for approval in Telegram."
visual: phone
---
## The idea

Short video is where attention is, and it is the slowest format to produce. The video engine applies the content engine's approach to it: the machine does the heavy lifting, and a person approves each step.

## How it works

1. A video starts from photos, a ready clip, or a short script the engine writes from a topic.
2. When there is speech, the engine listens to it first, picks the strongest moments and plans the edit: cuts, titles, captions and simple motion graphics.
3. A voice-over is made when one is needed, and the captions follow the language that is spoken.
4. A render service on the same server assembles the edit with the brand's type, music and logo.
5. The finished video arrives in Telegram for approval. Nothing is posted automatically.

## Status

In development, and already in use: the render service runs on the server, and new styles and formats are added step by step.
