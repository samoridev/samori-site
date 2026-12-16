---
title: "ChatGPT and Claude Often Ignore “Forget This” Requests"
description: "A MemCtrl test found ChatGPT and Claude often keep personal details after you ask them to forget. Learn why it happens and how to check your app."
date: 2026-12-16T16:30:37Z
permalink: "chatgpt-claude-forget-requests-fail-test"
summary: ["A MemCtrl test found ChatGPT and Claude failed to honor deletion requests in 40 to 65 percent of cases.", "In one test, ChatGPT reused 16 of 24 details it had agreed to forget, filling out forms in a new chat.", "The problem seems tied to how memory is stored and recalled between chats, not only the model itself."]
tags: ["Privacy", "ChatGPT", "Claude", "AI Memory"]
image: ../images/chatgpt-claude-forget-requests-fail-test.jpg
imageAlt: "Close-up of a phone screen showing a chatbot conversation with a message asking the assistant to forget personal details."
source: {"url": "https://the-decoder.com/chatgpt-and-claude-often-keep-using-personal-details-after-agreeing-to-forget-them/", "name": "The Decoder"}
telegram: "https://t.me/tech_pulse_fa/45"
---

Telling an AI assistant to forget something doesn’t always work. A new test shows that details you thought were gone can come back in later chats. If you use ChatGPT or Claude for work or everyday tasks, that affects your privacy.

## What Actually Happened 🔍

Researchers used a benchmark called MemCtrl to check whether a model keeps using personal data after being asked to delete it. ChatGPT and Claude failed to honor those requests in 40 to 65 percent of cases. In plain terms, about half the time, “forget that” didn’t really mean forget.

One test stands out. In June, researchers had ChatGPT, running GPT-5.5 Instant, handle tasks like reviewing visa documents and translating a lease. Then they asked it to forget details about the user’s parents, address, and contact information. ChatGPT agreed every time. But in a new chat, when asked to fill out forms, it used 16 of the 24 affected fields with the information it had agreed to drop.

## Why It Happens 🧠

A language model doesn’t keep memories the way a person does. Your details are stored somewhere else, and when a new chat starts, the system decides what to pull back in. According to the source, the problem has more to do with how memories are stored and retrieved across chats than with the model itself.

Still, keep the limits in mind. The report describes one test. We don’t know yet whether every app and every version behaves the same way. Treat it as a warning, not a final verdict.

## A Simple Example: The Freelancer and the Old Address ✅

Say a freelancer uses a chatbot to fill out client contracts. She enters her old street address, then deletes it. Weeks later, in a fresh chat, that address shows up on a new client’s form. A small slip like that can hurt trust and cost real money.

The safest habit is to share less. If you only need help translating a paragraph, don’t paste your ID number or full address into the chat.

## What to Do Today ⚙️

You can run a quick check yourself:

- Open the memory section of your app and see what it has saved.
- Delete one personal detail.
- Start a brand-new chat and ask for something that would need that detail.
- If it comes back, stop relying on “forget” and keep sensitive data out of chats.

It takes a few minutes, and it tells you more about your app than any polite reply will.

The takeaway: “forget” isn’t a magic button. Until companies make memory handling clearer, the best protection is sharing less and checking now and then.
