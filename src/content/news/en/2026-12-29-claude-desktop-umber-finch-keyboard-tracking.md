---
title: "Claude Desktop Umber Finch Tracked Keyboard and Mouse"
description: "Anthropic shut down Umber Finch, a hidden Claude Desktop module that logged keyboard and mouse activity. Here's what it did and how to check your own apps."
date: 2026-12-29T08:30:37Z
permalink: "claude-desktop-umber-finch-keyboard-tracking"
summary: ["Anthropic shut down Umber Finch, a Claude Desktop module that logged keyboard and mouse activity during a test.", "A user reported the module ran 153 system queries and built a report with 136 fields.", "Anthropic says it was meant to catch account farms and that chats weren't read. You can check your own apps in minutes."]
tags: ["AI", "Privacy", "Claude", "Security"]
image: ../images/claude-desktop-umber-finch-keyboard-tracking.jpg
imageAlt: "A laptop screen showing the Claude Desktop app, with a keyboard resting in front of it."
source: {"url": "https://the-decoder.com/anthropic-faces-criticism-over-hidden-data-collection-in-claude-apps/", "name": "The Decoder"}
telegram: "https://t.me/tech_pulse_fa/75"
---

Anthropic has disabled a module called Umber Finch in Claude Desktop. During one test, the module ran 153 system queries and tracked keyboard and mouse activity at the same time. If you run AI apps on your computer, this matters. Those apps may have more access than you think.

## 🔍 What Actually Happened

A user started the story. He tested the offline Windows version of Claude Desktop and noticed a module called Umber Finch running in the background. According to his report, it ran 153 system queries and generated a file with 136 fields.

The data included device identifiers, hardware and network details, and information about keyboard and mouse activity. He also said Claude Code, the command-line version of Claude, collects its own data, including Git data.

## 🧠 Anthropic's Response

Addy Osmani, an engineer at Anthropic, responded. He said the feature was switched on for select accounts. The goal was to catch account farms, meaning people who create many accounts from one device, or who resell access to Claude without permission.

He said the module did not read users' chats. In a follow-up post, he also said he had not been involved in the changes. Once the issue came to light, he pushed to shut the feature down. If Anthropic uses a similar method to stop abuse in the future, he said the company will explain how it works in more detail.

That answer doesn't settle everything. The key point is that reading keyboard and mouse activity is not the same as reading a conversation. A program could know what you type and where your cursor moves, even with no chat window open.

## 📌 What to Check on Your Own Computer

You don't need to panic. But a quick check is worth the five minutes.

- ✅ On a Mac, open System Settings, go to Privacy & Security, and look at Input Monitoring. Apps allowed to read keyboard input are listed there.
- ⚠️ On Windows, there's no single list like the Mac one. Go to Settings, then Apps, then Installed apps, and remove anything you don't use.
- 🔍 Remove apps you no longer need. This isn't only about Claude. Any app on your machine deserves the same look.

The short version is simple. A test module went too far, and Anthropic shut it down. From now on, it's smart to check what access every app you install really has.
