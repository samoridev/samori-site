---
title: "SpaceX Trained Grok on Claude Answers, Report Says"
description: "NYT reports SpaceX spent over a year training its Grok chatbot on Anthropic's Claude answers. Here's what happened after access was cut and why API terms matter."
date: 2026-12-31T08:30:37Z
permalink: "spacex-grok-trained-on-claude-answers"
summary: ["According to the New York Times, SpaceX used Anthropic model outputs to help train Grok for more than a year.", "After access was cut, engineers reportedly moved to personal accounts and third-party providers to keep going.", "API terms often ban using outputs to train a rival model, so read them before you connect anything."]
tags: ["SpaceX", "Claude", "Grok", "API terms of service", "AI"]
image: ../images/spacex-grok-trained-on-claude-answers.jpg
imageAlt: "Two simple chat bubbles side by side, representing the Grok chatbot from SpaceX and the Claude assistant from Anthropic."
source: {"url": "https://the-decoder.com/elon-musks-spacexsi-reportedly-trained-grok-on-claudes-answers/", "name": "The Decoder"}
telegram: "https://t.me/tech_pulse_fa/79"
---

SpaceX spent more than a year using outputs from Anthropic's models to help train its own chatbot, Grok. That's according to The New York Times, which says it spoke with more than a dozen current and former employees and reviewed internal memos. It matters because API terms of service, the rules developers agree to when they connect to a model, usually ban using those outputs to build a rival.

## 🔍 What Actually Happened?

According to the report, SpaceX teams spent a long time comparing Grok's answers with Claude's. Sometimes they went further and used Claude's responses as training data for Grok. The practice has a name, distillation. It means teaching one model using the answers of another.

When Anthropic cut off access, the work didn't stop. Engineers turned to personal accounts and third-party services, which is what people often do when the main door closes. The report doesn't say exactly what kinds of outputs were collected, so treat that part with care.

## ⚙️ What Happened After the Complaint?

After Anthropic executives complained, SpaceX cut off access and shut down the training projects, which involved hundreds of people. A few days later, Tesla employees and some SpaceX engineers got access back. The team training Grok stayed locked out. Anthropic can now audit how SpaceX uses its models.

The report also offers a likely reason the fight never went public. Anthropic expects to pay SpaceX $3 billion a month for computing power from Musk's data centers. That kind of deal gives both sides a strong reason to keep things quiet.

## 💡 What This Means for You

Most of us won't train a large model. But many of us use APIs. Maybe you're a freelancer who connected Claude to an internal tool, or a shop owner who saves model replies to your website. If you never read the terms, you could cross a line without knowing it.

- 📌 Open the API terms page and search for the words 'training' and 'competitor.'
- ✅ If you find a rule against using outputs to train another model, write down who checked it and when.

## 📈 What to Watch Next

The report hasn't been fully confirmed by the companies, so for now it's The New York Times' account. If official statements come out from both sides, compare them with this story before you draw conclusions.

Companies are also tightening their defenses. Anthropic says its safeguards cut extraction of Claude's internal reasoning steps by 90 to 99 percent. OpenAI reports similar steps. The tighter the controls get, the more the fine print matters for anyone building on these tools.

If you use AI models for real work, read the terms first. It takes a little time and can save you a lot of trouble.
