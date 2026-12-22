---
title: "Anthropic Rattle: A Language That Proves Your Code Works"
description: "Anthropic released Rattle, a research language that proves code correct down to machine level. Learn how that differs from testing and why it isn't production-ready."
date: 2026-12-22T09:30:37Z
permalink: "anthropic-rattle-formal-verification-language"
summary: ["Anthropic released Rattle, a research programming language inspired by Rust, that aims to formally verify code.", "Rattle checks a written proof of correctness for every possible input, not just a handful of test cases.", "Anthropic says Rattle is not for production use and has not yet had a security audit."]
tags: ["Code Security", "AI", "Rattle", "Anthropic", "Formal Verification"]
image: ../images/anthropic-rattle-formal-verification-language.jpg
imageAlt: "An illustration representing the Rattle programming language and code being checked by mathematical proof"
source: {"url": "https://the-decoder.com/anthropic-built-rattle-a-rust-inspired-language-that-formally-verifies-code-down-to-machine-level/", "name": "The Decoder"}
telegram: "https://t.me/tech_pulse_fa/61"
---

Anthropic has released Rattle, a research programming language inspired by Rust. It claims to prove code correct using mathematics, all the way down to the machine code that actually runs. Instead of hoping your tests catch every bug, you could prove that a rule always holds. The catch is that Anthropic says plainly that Rattle is not meant for real products yet.

## 🔍 What Actually Happened

Rattle is available as a research preview on GitHub. Its core idea is a system called AnTT. Developers, or the AI models writing code for them, put specifications and proofs next to the code. Rattle then checks those proofs automatically.

Speed matters too. Anthropic says that after small changes, Rattle should recompile in under 100 milliseconds, because it only rebuilds the parts that changed. It also claims debug builds compile 10 times faster than Rust's.

To show what it can do, Anthropic ships two demos. One is a fast data compression tool. The other is a formal model of a CPU that can boot Linux and, of course, run Doom.

## 🧠 Why Testing Isn't Enough

Testing means you try a few inputs and hope the rest behave. Formal verification works differently. You first write a precise statement, like "this function never returns a negative number." Then the tool proves that statement holds for every possible input.

Say you have a function that calculates a product's price. (This is a made-up example, not one from Rattle.) Testing might check ten prices. A proof can guarantee the final price never goes negative, even for an odd input nobody thought of. For a small online shop, that is the kind of bug that shows up one morning because of a strange discount code.

## ⚠️ Is It Useful for a Small Business Today?

Not yet. Anthropic says Rattle isn't ready for production. It hasn't had a security audit, it has known gaps, and it assumes the CPU and the Linux kernel are bug-free. Even building Rattle depends on a Rust toolchain that hasn't been verified. So some layers are still taken on trust.

Still, Anthropic argues the project lays useful groundwork. It also includes Agent Skills, guides meant to help more capable AI models write complex proofs more reliably.

## 📌 What to Watch Next

- 📈 Will Rattle keep growing? The source notes it might not be developed further.
- ✅ Will proof tools reach popular languages like Rust? That's still an open question.
- 🚀 Will AI models start writing proofs in practice? If they do, this won't stay a niche research job.

Rattle isn't built for everyday use yet. But it shows where things might go. As AI writes more of our code, the real question may shift from "Does this code work?" to "Can we prove it's correct?"
