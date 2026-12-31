---
title: "Content Engine"
summary: "An AI pipeline that researches, writes, illustrates and publishes a daily tech news channel in Persian and in English. Every post waits for my approval on my phone."
status: live
year: 2026
role: "Design, build and daily use"
stack: ["n8n", "PostgreSQL", "OpenRouter", "Claude Haiku", "Claude Sonnet", "Gemini image models", "Telegram Bot API"]
order: 1
link: "https://t.me/tech_pulse_en"
linkLabel: "See the channel"
seo_title: "Content Engine: AI News Channel Automation | SAMORI"
seo_description: "An AI pipeline that researches, writes, illustrates and publishes a daily tech news channel in Persian and English. Every post waits for my approval."
---
## The problem

A good news channel takes hours a day: reading sources, deciding what matters, writing, making an image, posting on time. Most "AI content" tools skip the hard part, which is judgment, and fill a channel with filler.

## What it does

- Reads a set of tech news sources around the clock and ranks new stories by how much readers will care.
- Turns the best stories into post ideas, writes the strongest one in the channel's voice, and reviews its own draft before I see it.
- Uses the article's own photo when it has a good one, and makes an image only when it does not.
- Sends me one card in Telegram with the finished post. I approve, edit, reject or ask for a new image with one tap.
- Publishes approved posts at the scheduled times. Since December 20, 2026 every post also gets an English version for the English edition. Both are on the same card, so one tap approves both, and the English post goes out at a US hour.
- Turns approved stories into articles for the [news section](/news/) of this site, in both languages, without me touching the site.
- When I press a button, it drafts a short post for my LinkedIn profile from my own work or the day's news. I post it myself.
- Stores every rejection reason and every edit, and adjusts its writing guidance to them.

## How it is built

Eighteen n8n workflows, one for each job. A dispatcher runs every 20 seconds, takes the next ready job from a queue in PostgreSQL and hands it to the right stage. The decisions are made by database functions, so the state of every post lives in one place and any step can be traced and retried.

Every AI call goes through OpenRouter, and each task has its own model with fallbacks: free models sort the news, Claude Haiku writes and translates, Claude Sonnet learns from my edits and drafts the LinkedIn posts, and a Gemini image model makes the pictures. I can switch the model of any task from the bot without touching a workflow. Every call is logged with its cost, each card shows what its post cost, and a spending cap stops the engine before the bill grows.

## What I learned

The model is the easy part. The work is in the details around it. A photo caption on Telegram has a hard limit of 1,024 characters. Right-to-left text needs invisible direction marks to stay readable. A dropped connection must not lose a card, and a scheduled post must still go out when earlier cards are unanswered. Each of these was a real failure first, then a fix.

## Result

The Persian channel, [نبض تکنولوژی](https://t.me/tech_pulse_fa), and its English edition, [Tech Pulse](https://t.me/tech_pulse_en), publish on schedule, and the news section of this site fills itself after each yes. My part is reading a card and tapping a button; the reading, writing and design happen before I see it.

If you want the same for your own channel, blog or newsletter, [tell me about it](/contact/?topic=content).
