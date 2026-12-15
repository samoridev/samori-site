---
title: "OpenAI Skydive: ChatGPT Controls Your Mac in Real Time"
description: "OpenAI's Skydive lets ChatGPT on macOS watch your live screen and act on voice or text. Learn what changed, who can use it, and how to test the speed yourself."
date: 2026-12-15T16:30:37Z
permalink: "openai-skydive-chatgpt-mac-live-control"
summary: ["Skydive watches a live video feed of your Mac screen instead of single screenshots, and acts on voice or text.", "OpenAI says one OSWorld 2.1 test task dropped from about 11 minutes to about 2 minutes.", "Usage limits are tight, so test a repeat task like form filling and time it against your old method."]
tags: ["OpenAI", "ChatGPT", "Automation", "Mac"]
image: ../images/openai-skydive-chatgpt-mac-live-control.jpg
imageAlt: "A Mac screen with a ChatGPT chat window floating over open desktop apps"
source: {"url": "https://the-decoder.com/openai-launches-skydive-to-let-chatgpt-control-computers-via-live-video/", "name": "The Decoder"}
telegram: "https://t.me/tech_pulse_fa/43"
---

OpenAI has added a new mode called Skydive to the ChatGPT desktop app for macOS. You can tell it what to do with your voice or by typing. It reads the screen, moves the pointer, clicks, types, and switches between apps. The big change is that it no longer works from separate screenshots. It watches a live video feed of your screen. MarkTechPost reports that one OSWorld 2.1 test task, which used to take about 11 minutes, now finishes in about 2 minutes.

## 🧠 How it worked before and what's different now

The old loop was slow. The model took a screenshot, analyzed it, took one step, then took another screenshot to check the result. Each round trip added time. Skydive streams the whole desktop as live video, so it sees a menu open or a button move as it happens. Spoken instructions stream in at the same time, so the model can start working before you finish your sentence.

OpenAI says the time from when the model notices a new change on screen to when it clicks is 17 times faster than its previous computer use feature in standard mode. In "Fastest" mode, the company says it's 26 times faster. These are OpenAI's own numbers, and outside testers haven't verified them yet. For a full workflow, the gain is smaller. OpenAI says the OSWorld 2.1 tasks averaged about two minutes, down from 11. It also cites a reported human average of 1.6 hours for the same benchmark.

## 📌 A simple test: filling out a form

Say you need to enter 30 rows from a spreadsheet into a web form. Normally you fill in each field by hand. With Skydive, you could say "enter row one," then "next row," and stop when the last row is saved without errors. Don't expect the same speed everywhere, though. If a site loads slowly or an app limits how fast you can interact with it, the model waits too, just like you would.

So don't treat the two-minute figure as a promise for every task. Run your own form, time it, and compare it with your usual method. Write the result down. That's the only number that matters for your work.

## ⚠️ Control, permission, and privacy

You stay in charge. Moving the mouse takes over from the model. Before sensitive actions, like sending a message or deleting files, Skydive pauses for a few seconds and asks you to review. You can end a session by clicking the stop button or pressing Escape twice.

OpenAI says it won't store screenshots, video, or microphone audio from the Skydive app. There's one exception. If its automated safety checks flag something, the company may keep a log of commands, a text summary of what was on screen, and a record of the actions taken.

Access is limited for now. Business Premium users get it worldwide. Pro users get it everywhere except the European Economic Area, Switzerland, and the UK. OpenAI says Windows support and Pro access in those regions should come soon. Usage also counts against your weekly allowance, even when Skydive is only listening:
- Pro 100: 5 hours per week
- Pro 200: 10 hours per week
- Pro 500 (Default): 25 hours per week
- Pro 500 (Fastest): 2.7 hours per week
- Business Premium: 5 hours per week

The takeaway: Skydive is worth testing on repeat desktop tasks, but time your own work before you trust the speed claims.
