---
title: "Content Engine"
summary: "An AI pipeline that researches, writes, illustrates and publishes a daily Persian tech channel, with every post approved by phone before it goes out."
status: live
year: 2026
role: "Design and build"
stack: ["n8n", "PostgreSQL", "OpenRouter", "Claude Haiku", "Telegram Bot API"]
order: 1
link: "https://t.me/tech_pulse_fa"
linkLabel: "See the channel"
category: "Content system"
challenge: "A daily news channel takes hours of reading, choosing, writing and design, and most AI tools skip the judgment and fill a channel with filler."
solution: "n8n workflows that read the sources, rank the stories, write in the channel's voice, make the image and send one card to Telegram for approval."
outcome: "The channel publishes on schedule. The owner's part is reading a card and tapping a button."
visual: telegram
---
## The problem

A good news channel takes hours a day: reading sources, deciding what matters, writing, making an image, posting on time. Most "AI content" tools skip the hard part, which is judgment, and fill a channel with filler.

## What it does

- Reads a set of tech news sources around the clock and ranks stories by how much readers will care.
- Proposes post ideas, writes the strongest one in the channel's voice, and reviews its own draft before I see it.
- Makes a matching image, or uses the article's own photo, and sends me a card in Telegram.
- I approve, edit, reject or ask for a new image with one tap. Approved posts go out at the scheduled times.
- Every rejection reason and every edit is stored, and the engine adjusts its guidance to them.

## How it is built

Thirteen n8n workflows handle the steps. The state and the decisions live in PostgreSQL, so every job can be traced and retried. Models are called through OpenRouter with fallbacks: free models sort the news, Claude Haiku writes, an image model makes the visuals. A spending cap stops costs before they become a problem, and models can be switched from the bot without touching a workflow.

## Lessons from the build

The model is the easy part. The work is in the details around it. A photo caption on Telegram has a hard limit of 1,024 characters. Right-to-left text needs invisible direction marks to stay readable. A dropped connection must not lose a card, and a scheduled post must still go out when earlier cards are unanswered. Each of these was a real failure first, then a fix.

## Result

The channel, [نبض تکنولوژی](https://t.me/tech_pulse_fa), publishes on schedule. My part is reading a card and tapping a button; the reading, writing and design happen before I see it.
