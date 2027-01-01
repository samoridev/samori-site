---
title: "How to approve AI drafts in Telegram before they post"
description: "See how to make n8n send every AI draft to Telegram with Approve and Decline buttons, so nothing is published until you say yes. Free template included."
date: 2026-12-31T20:35:13Z
permalink: "approve-ai-drafts-telegram-n8n"
kind: "guide"
image: "../images/approve-ai-drafts-telegram-n8n-en.png"
imageAlt: "The workflow of this guide: a schedule starts it, AI writes a draft, Telegram asks a person, and only an approved draft is posted to the channel."
learn: ["Why an approval step beats trusting AI to post alone", "How n8n's Send and Wait for Response works in Telegram", "The steps to build the simplest approval flow", "What my full version adds: edit, photo swap, timing"]
tags: ["n8n", "Telegram", "AI automation", "approval", "OpenRouter"]
template: "telegram-approval"
---

AI can write a post in seconds. The risk is that it also publishes in seconds, and one bad draft goes out under your name. I fixed this by making my content engine ask me first. Every draft lands in my private Telegram bot as a card, and nothing goes out until I press a button.

By the end of this guide you will know how to build the simplest version: an n8n workflow that writes a draft, shows it to you in Telegram with Approve and Decline buttons, and posts only what you approve.

## What you need

- An n8n instance. Mine is self-hosted, meaning I run it on my own server. n8n is a tool that connects apps through visual workflows.
- A Telegram bot of your own, and the channel where approved posts should go.
- An OpenRouter account. OpenRouter is one service that gives you access to many AI models with a single key.
- The free workflow "Approve AI drafts in Telegram". It is on the Free templates page of samori.tech, and it is the simplest form of what I run.

## How it works

The idea is simple: the workflow pauses and waits for you. A schedule starts it, the AI writes a draft, and the draft is sent to you in a private chat. The workflow then stops until you answer. If you approve, it continues and posts to the channel. If you decline, it ends there and nothing is published.

n8n has this built in. The Telegram node has an operation called "Send and Wait for Response". It sends your message with buttons and holds the workflow until someone presses one.

## Build the approval flow

1. Import the template. Open the Free templates page on samori.tech, get the workflow "Approve AI drafts in Telegram", and import it into n8n.
2. Check the Schedule trigger. This is the node that starts the workflow at the times you choose. Set it to the rhythm you want drafts to arrive.
3. Connect OpenRouter. Add your OpenRouter key as a credential and pick the model that writes your draft. Adjust the instruction so it describes the kind of post you want.
4. Connect Telegram. Create your bot, add its token as a credential in n8n, and set the chat so the card goes to you privately, not to the public channel.
5. Look at the approval node. It uses the Telegram operation "Send and Wait for Response", and it shows Approve and Decline buttons under the draft.
6. Check the branch after it. Only the Approve path leads to the node that posts to your channel. The Decline path should lead nowhere.
7. Run it once by hand. Wait for the card on your phone, press Approve, and confirm the post appears in the channel. Then run it again and press Decline to confirm nothing is posted.
8. Turn the workflow on, so the schedule takes over.

## What my full version adds

The template is the base. My own engine goes further, and you can grow yours in the same direction.

- **The card shows everything.** I see the full text and the picture, with buttons for ✅ publish, ✏️ edit and ❌ reject. Website articles also get "now", "the next free hour" and "pick an hour".
- **Editing by message.** When I press ✏️, I write one message about what should change, for example "make the title shorter". The AI rewrites the draft with that instruction and a new card arrives.
- **Picture swap.** I can reply to a card with my own photo or screenshot, and it replaces the picture.
- **Only me.** The bot answers only my Telegram account. Messages from anyone else are ignored, and if someone adds the bot to a group, it leaves.
- **Automatic mode, still stoppable.** I can choose automatic mode per section in the bot. Even then, a website article's card arrives before its hour, so I can still stop it.
- **Decisions stored.** Every decision is saved in PostgreSQL on Supabase. The business logic lives in SQL functions, and n8n only runs them, so the rules sit in one place instead of being scattered across nodes.

You do not need any of this on day one. Start with the template and add pieces when you feel the need.

## What it costs

I have no price to give for n8n, Telegram or OpenRouter, so I will not guess. For the AI part, here are real numbers from my own database today: AI spend this month is $2.90 in total, and the average AI cost per post in my Persian channel is $0.0269. The same system has published 45 articles on my website. Your costs will depend on the model you choose.

## Common mistakes

- **Sending the card to the public channel.** The approval message must go to a private chat with you. Otherwise the draft is public before you approve it.
- **Connecting the Decline path to the posting node.** Only Approve should lead to publishing. Test Decline once to be sure.
- **Letting anyone answer.** If the bot reacts to every account, a stranger could approve your drafts. Mine answers only my own Telegram account and ignores everyone else. In the simple template, keep the approval chat private to you.
- **Switching to automatic too early.** Run in manual approval until you trust the drafts. Even in automatic mode I keep a card arriving before the publishing hour, so I can still stop it.

## Start with one button

An approval step means no draft goes out without your decision, so you do not wake up to a bad post. Import the template, test both buttons, and let the system grow from there.
