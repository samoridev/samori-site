---
title: "Inside a content engine that asks before it posts"
description: "How a set of n8n workflows runs a daily tech channel, and why the hard parts have little to do with the model."
date: 2026-12-09T15:00:00Z
tags: ["Content engine", "n8n", "Automation"]
seo_description: "How a set of n8n workflows runs a daily tech channel in Persian and English, and why the hard parts have little to do with the model."
---
A daily news channel is a small factory. Someone reads dozens of sources, decides which few stories matter, writes them in a consistent voice, finds or makes an image and posts at the right time, every day, without exceptions.

I built a system that does that factory work for a Persian-language tech channel. It has been running since early December 2026. Here is how it is put together, and what I learned building it.

## The shape of it

The engine is a pipeline of stages, and each stage is a small n8n workflow:

1. **Research** reads the sources on a schedule and ranks new stories by how much readers will care. It reads the most text and needs the least finesse, so it runs on free models.
2. **Ideate** turns the best stories into post ideas and picks one.
3. **Write** drafts the post in the channel's voice.
4. **Review** checks the draft against the channel's rules and sends it back for a rewrite if needed.
5. **Image** makes an illustration, or uses the article's own photo.
6. **Approve** sends me a card in Telegram: the text, the image and a few buttons.
7. **Publish** posts it in the next scheduled slot.
8. **Learn** looks at what I approved, edited and rejected, and adjusts the guidance.

A dispatcher runs every 20 seconds, takes the next ready job from a queue in PostgreSQL and hands it to the right stage. The decisions are made by database functions, so the state of every post lives in one place and any stage can be retried.

## The approval card is the product

Everything before the card exists to make the card good. I see a finished post, not a draft to fix. One tap publishes it. One tap rejects it with a reason. A reply with a short note rewrites the post with that note in mind.

This is also the safety mechanism. The engine can be wrong, because a model can misread a headline, but it cannot publish without me.

## The hard parts were not the model

Swapping one model for another is a single setting. The work that took time was everything around the model:

- **Platform limits.** A photo caption on Telegram can hold 1,024 characters. A post that is a few words too long fails, or arrives as a photo without its text. The engine now counts before it sends, asks for a rewrite when a draft is too long, and trims safely as a last resort.
- **Right-to-left text.** Persian lines that start with a Latin word or a number flip direction on some phones. An invisible direction mark at the start of each line fixes it.
- **Networks drop.** A card that fails to send because of a network blip has to be sent again, buttons included, not lost.
- **Schedules must not stall.** An early version skipped scheduled posts when two cards were still waiting for an answer. Unanswered cards now wait without blocking the schedule.

Each of these was a real failure first. That is the nature of systems that run every day: the long tail of small failures is the real work.

## Costs

Free models do the heavy reading, Claude Haiku does the writing, and an AI image costs a few cents. A budget cap stops spending when it is reached, and the engine tells me instead of overspending. Models can be switched from the bot without touching a workflow.

## What I would do the same way again

- Keep a person in the loop for anything public.
- Put state and decisions in a database, not in workflow variables.
- Make every step retryable and every failure visible.
- Give the owner simple controls, buttons and short replies, instead of a dashboard.

If you want something like this for your channel or your blog, [let's talk](/contact/).
