---
title: "AI Still Fails Full CT Scan Reports in Most Tests"
description: "An independent test finds top AI models wrote full CT scan reports with major errors most of the time. Here's where they fail and what it means for you."
date: 2026-12-17T06:30:37Z
permalink: "ai-ct-scan-full-report-benchmark-test"
summary: ["The best model wrote error-free full CT reports for only 13 of 70 scans, with no major clinical mistakes.", "AI did well on narrow tasks, like spotting fractures on limb X-rays and fluid in the lungs.", "Always check AI output against the original scan and report before you trust it."]
tags: ["AI in Healthcare", "CT Scans", "Medical Imaging", "AI Benchmarks", "Radiology"]
image: ../images/ai-ct-scan-full-report-benchmark-test.jpg
imageAlt: "A chest CT scan on a doctor's screen, next to a half-finished written report."
source: {"url": "https://radaibench.org/articles/why-impressive-radiology-ai-scores-fall-apart-on-real-ct-reports/", "name": "Hacker News (AI)"}
telegram: "https://t.me/tech_pulse_fa/46"
---

Ten years ago, Geoffrey Hinton said we should stop training radiologists. Now an independent test called RadAIBench shows AI still falls short at writing full CT scan reports. Even the best model in the test wrote a report with no major clinical error for only 13 of 70 scans.

## 🔍 What the test actually did

RadAIBench is a public, blinded benchmark. It compared 8 frontier and medical AI models across 356 scans, including X-rays, CT scans and MRIs.

The CT part used 70 paired chest and abdominal scans. Each one had an original radiologist report. The models got 48 image slices and had to write a normal, full clinical report. They never saw the original report.

An automated judge then compared each draft with the real report. It looked for missed findings that needed action, invented abnormalities and wrong locations.

## 📌 What the numbers say

The results are blunt:

- 🧠 GPT-6.3 Astra: 13 clean reports out of 70. That means 81.4% had at least one major error.
- ✅ Claude Fable 5.2: 8 clean out of 70, with 88.6% major errors.
- ⚠️ GPT-6.2 Astra: 7 clean out of 70, with 90.0% major errors.
- ⚠️ Gemini 4 Neon: 5 clean out of 70, with 92.9% major errors.
- ⚠️ NV-Reason-CT, NVIDIA's specialist model: 3 clean out of 70, even with full 3D scan data.

On average, each model missed roughly 1.4 to 1.9 important findings per scan. It also invented 0.9 to 2.1 false findings.

Turning up the model's reasoning effort from Low to High barely helped. GPT-6.3 Astra went from 11 clean reports to 13. The other frontier models didn't improve at all.

Specialist 3D tools didn't pass either. A November 2026 audit in the American Journal of Roentgenology looked at Stanford's Merlin model. It found major clinical errors in 62% of its reports (31 of 50). Those included missed metastases and bowel perforation.

## 🚀 What this means for clinics and small businesses

AI is useful on narrow jobs. The top models caught around 90% of fractures on limb X-rays in the test. They also did well on clear findings like pleural effusion and an enlarged heart.

But on emphysema on chest CT, performance was barely better than a coin flip. A first-year trainee would likely catch that quickly.

Dictation tells a similar story. Seven speech-to-text engines did well on clean, studio-style recordings. On 42 real radiologist dictations, with natural pauses and self-corrections, clinical error rates were 10 to 20 times higher. One swapped word, like left for right, can make a whole report wrong.

If you run a clinic, lab, or any business that uses AI to draft medical notes, treat the output as a first draft. Check it against the original scan and source material every time.

## ⚠️ What to watch next

The test has limits. The automated judge can make mistakes too. Sample sizes ranged from 30 to 120 scans per track, which is moderate, not a multi-center hospital trial.

The results also can't be applied to every AI tool. Methods and models vary from test to test. The author has said he will keep updating the leaderboard, and the Hacker News discussion drew 149 comments. That's worth following.

The takeaway is simple. AI can help a radiologist, but it can't replace one yet.
