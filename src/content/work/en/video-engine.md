---
title: "Video Engine"
summary: "From a script to a finished short: shot prompts, generated clips, edit and captions, with approval at each step."
status: building
year: 2026
role: "Design and build"
stack: ["n8n", "Veo 3.1", "FFmpeg", "Remotion", "Telegram Bot API"]
order: 2
draft: true
---
## The idea

Short video is where attention is, and it is the slowest format to produce. The video engine applies the content engine's approach to it: the machine does the heavy lifting, and a person approves each step.

## How it will work

1. The engine writes a short script and a shot list from a topic.
2. Each shot gets a precise prompt for a video model, with the brand's look and pacing.
3. Clips are generated with free daily credits first, and a paid API as the fallback.
4. A render service on the same server assembles the edit: cuts, captions in the brand typeface, music and the logo.
5. The finished video arrives in Telegram for approval, then goes out.

## Status

In development. The plan and the costs are worked out; the render service is next.
