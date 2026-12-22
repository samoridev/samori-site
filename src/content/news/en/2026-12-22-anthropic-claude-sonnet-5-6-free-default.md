---
title: "Claude Sonnet 5.6 Becomes Free Default, Prices Stay Flat"
description: "Anthropic launched Claude Opus 5.6 and Sonnet 5.6 at unchanged prices. Learn what Sonnet 5.6 changes for free users and how to test it on your own task."
date: 2026-12-22T06:30:36Z
permalink: "anthropic-claude-sonnet-5-6-free-default"
summary: ["Opus 5.6 and Sonnet 5.6 keep the per-token prices of the last generation, and Sonnet 5.6 is now the free-plan default.", "Artificial Analysis says the cost per task dropped, because the models use fewer tokens to reach an answer.", "In a 540-page document test, Sonnet 5.6 caught 94 percent of planted errors, up from 65 percent for Sonnet 5.5."]
tags: ["Claude", "Language Models", "AI Pricing", "Anthropic"]
image: ../images/anthropic-claude-sonnet-5-6-free-default.jpg
imageAlt: "A Claude chat screen on a phone next to simple charts comparing AI model scores and costs"
source: {"url": "https://the-decoder.com/anthropic-launches-claude-opus-5-6-and-sonnet-5-6-with-improved-computer-use-and-spatial-reasoning/", "name": "The Decoder"}
telegram: "https://t.me/tech_pulse_fa/60"
---

Anthropic has launched two new models, Opus 5.6 and Sonnet 5.6, and kept the price of each token where it was. The bigger change is for free users. Sonnet 5.6 is now the default model on the free Claude plan. If you use Claude, or you are thinking about it, here is what that actually means.

## 📌 What changed

A token is a small chunk of text that a model reads or writes. Most AI services bill by the token, so the price per token is the number people compare. Opus 5.6 costs $4 per million input tokens and $20 per million output tokens. Sonnet 5.6 costs half that: $2 and $10.

The per-token price did not move. The cost of finishing a job did. Artificial Analysis, an independent group that tests models, says the new versions use fewer tokens to get to an answer. That lowers the bill for the same task.

One example from the tests: Opus 5.6 on its "xhigh" setting roughly matches Fable 5.2 on "max" for about 10 percent of the cost, $3.35 versus $32.63 per task.

## 🔍 Reading the scores carefully

On the Artificial Analysis Intelligence Index, Opus 5.6 came first with 65 points on its "max" setting. Fable 5.2 scored 62 and GPT-6.3 Astra scored 61. Sonnet 5.6 scored 59, ahead of Opus 5.5 at 55 and Sonnet 5.5 at 52.

The picture is not all good news. On AA-Briefcase, a test of knowledge work, both new models scored lower than their predecessors. Sonnet 5.6 fell from 1,804 to 1,732 Elo. If your work is mostly document-heavy office tasks, test it before you switch.

## ⚙️ What this means for everyday work

Sonnet 5.6 did better at reviewing documents. In a test with 540 pages, it caught 94 percent of the planted errors. Sonnet 5.5 caught 65 percent. In one demo, it applied all 1,048 marked-up edits to a set of slides, while the older model missed 44.

If you review contracts, reports or long client files every week, those numbers are worth a look. Still, a lab test is not your own workflow. Here is a simple way to check:

- Give the model a small bug from one of your projects.
- Count how many tries it needs to fix it.
- Run the same bug through the previous version.
- Put both results side by side and decide.

## 🧠 What is still unclear

Anthropic says it made its safety filters stricter, especially around biology, cybersecurity, cryptanalysis and some AI research. The company admits these filters may block some legitimate work. It says it would rather start strict and loosen them over time.

You will probably not notice much of this in daily use. But if your work sits close to one of those areas, try a real task before you depend on the model.

The short version: the models got stronger, the cost per task went down, and the free plan got a better default. Now it is your turn to test it on a task you actually care about.
