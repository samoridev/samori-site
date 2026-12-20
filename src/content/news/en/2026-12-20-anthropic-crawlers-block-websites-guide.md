---
title: "How to Block Anthropic Crawlers on Your Website"
description: "Site owners want to block Anthropic's crawlers. Learn what robots.txt can and can't do, and how firewall rules or Cloudflare can block them for real."
date: 2026-12-20T16:30:37Z
permalink: "anthropic-crawlers-block-websites-guide"
summary: ["Anthropic says its next Opus model will block public users from LLM pretraining research and cap released models' AI R&D.", "robots.txt is a polite request. Reputable crawlers honor it, but it does not stop a bot that ignores it.", "Real blocking needs firewall rules or a Cloudflare WAF rule, plus regular updates, since IP address lists change."]
tags: ["Anthropic", "web crawlers", "robots.txt", "website security", "Cloudflare"]
image: ../images/anthropic-crawlers-block-websites-guide.jpg
imageAlt: "A padlock sitting on a screen of code, standing for blocking AI crawlers from reaching a website."
source: {"url": "https://github.com/LEXUGE/robotic", "name": "Hacker News (AI)"}
telegram: "https://t.me/tech_pulse_fa/55"
---

Two days ago, Anthropic made an announcement that got a lot of people talking. Now site owners are asking how to keep its crawlers out. A post titled "Block Anthropic traffic from your websites" hit 594 points on Hacker News, with 276 comments. Clearly, a lot of people care.

## 💡 What Actually Happened

On December 18, 2026, Anthropic said that starting with its next Opus model, public users will no longer be able to run LLM pretraining research. That covers training data, tokenizers, model architectures, optimizers, and scaling. A tokenizer is the part that chops text into small pieces the model can read.

The company also plans to cap the AI R&D abilities of the models it releases. Its own internal research models will stay uncapped.

A GitHub project called robotic was built around this exact worry. Its author argues that independent builders should not hand their code, research, and writing to a lab that restricts public AI research while keeping its own work open. The repo lists known Anthropic network addresses so you can block them.

## 🔍 What robots.txt Can and Can't Do

The easiest first step is robots.txt. It's a plain text file at the root of your site that tells bots which pages they should skip. Most reputable crawlers follow it, since it works like an unwritten agreement between your site and the bot.

But it is not a lock. A careless bot, or a tool that simply ignores the rules, can read your pages anyway. If all you add is a Disallow line, you are relying on well-behaved bots to do the right thing.

## ⚙️ If You Want Real Blocking

Real blocking happens at the server or firewall level. The repo shows two routes:

- 📌 On a Linux server, you can add an nftables rule that drops incoming traffic from the listed Anthropic addresses. You save the file, include it in your config, and reload it after any reset.
- ✅ If your site runs behind Cloudflare, you can create a WAF custom rule and an account-level IP list named anthropic_sources. You import the addresses from a CSV file. If the rule gets too big, the repo suggests a version that points to the list instead.

The catch is that the list will not stay perfect. Addresses change, so you need to refresh the list now and then. The repo advises you to review the diff before you deploy and to keep a rollback path. Also, the server rule only filters traffic coming into that machine, not traffic it simply forwards.

## 📈 What to Watch Next

Watch how the next Opus model actually ships and whether the limits look the way Anthropic described them. The story is still moving, so anyone claiming final answers today is ahead of the facts.

The short version: robots.txt is a polite request, and a firewall is a real wall. Check your own file first, then decide how far you want to go.
