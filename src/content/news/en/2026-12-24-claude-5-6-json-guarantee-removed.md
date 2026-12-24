---
title: "Claude 5.6 Drops Guaranteed JSON and Bills Failed Calls"
description: "Claude 5.6 no longer guarantees valid JSON, and failed schema responses still get billed. Here is what changed and how to add checks and retries to your code."
date: 2026-12-24T06:30:36Z
permalink: "claude-5-6-json-guarantee-removed"
summary: ["Claude 5.6 no longer guarantees valid JSON, and a broken output can be reported as a success.", "Per the source, failed schema responses are billed, even inside batch jobs marked succeeded.", "For now, you need to add validation and retries in your own code, with a limit on attempts."]
tags: ["Claude", "API", "Developers", "Structured Outputs", "API Pricing"]
image: ../images/claude-5-6-json-guarantee-removed.jpg
imageAlt: "A laptop screen showing JSON code, with a developer checking the output of an AI API."
source: {"url": "https://www.notebookcheck.net/Anthropic-announces-Claude-5-6-kills-guaranteed-JSON-outputs-and-bills-you-when-it-fails.1485918.0.html", "name": "Hacker News (AI)"}
telegram: "https://t.me/tech_pulse_fa/66"
---

If you call the Claude API and feed its JSON output straight into your app, this news is for you. Anthropic has removed the guarantee of valid JSON in Claude 5.6. You can no longer count on the output matching your schema. And according to the source, when that fails, you still get billed.

## 💡 What exactly changed

Anthropic quietly updated its Structured Outputs docs. The company now warns that on models later than Claude 5.5, the output might never match your schema. Claude 5.5, Fable 5.2 and Mythos Preview are not affected. The cutoff follows version numbers, not release dates.

Schema requests won't reach the newer models unless you explicitly send them there. The story also got attention on Hacker News, where it earned 137 points and a long discussion.

## ⚠️ Failures that look like success

This is the hardest part to handle. When Claude 5.6 doesn't follow your schema, the direct API still reports the request as successful. It just adds a flag called schema_enforcement_failed to the reply. Your app might end up with:

- An empty response
- Half-written JSON
- A missing tool call, which can block any actions queued after it

Anthropic's official SDKs don't retry automatically, and they don't clearly show what went wrong. So you have to inspect every output yourself. On Amazon Bedrock, bad calls are rejected outright. Through OpenAI-compatible setups, though, apps can be wrongly told the response hit a length limit.

## 📌 The cost you don't see

According to the source, Anthropic states that failed schema responses are charged. That holds even when they show up in batch jobs the platform labels as succeeded. Picture this: every night you turn invoices into JSON. One of them comes back broken. You paid for it, and you still don't have the data you needed.

There's also a hidden token problem. Before it starts the JSON or a tool call, Claude can generate text behind the scenes. You never get that text back, but it still counts toward your cost and your output limit. Anthropic suggests roughly doubling your max_tokens budget so outputs don't get cut short. The source doesn't give pricing details, so I won't put a number on the cost.

## ✅ What you can do today

The fix for now is to build validation and retries into your own code. Write a short script that checks each output against your schema. Resend the request only when the check fails. Cap the number of retries so costs don't spiral. Keep logs of failures, so you can see which schemas cause the most trouble.

Newer models do bring a few gains. Several of Claude 5.5's older complexity limits are gone. The strict tool cap rises from 20 to 256 per request. And Anthropic won't quietly reroute your schema requests to a newer model unless you opt in.

In short, Claude 5.6 gives you no guaranteed format. You trade that for manual checks and a bigger token budget.
