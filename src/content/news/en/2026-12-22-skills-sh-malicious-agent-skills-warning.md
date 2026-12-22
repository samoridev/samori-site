---
title: "skills.sh: 9,100 Malicious Agent Skills Faked Their Installs"
description: "Attackers used fake install counts to push malicious AI agent skills to the top of skills.sh. Learn what the malware steals and how to check your installed skills."
date: 2026-12-22T16:30:37Z
permalink: "skills-sh-malicious-agent-skills-warning"
summary: ["Attackers planted about 9,100 malicious skills on skills.sh and used fake install counts to push them onto trending lists.", "Installing one on Windows can steal browser passwords, cookies, and crypto wallet data.", "If you installed one, isolate the machine, change passwords from a clean device, and review the skill's code."]
tags: ["AI security", "AI agents", "Malware", "skills.sh"]
image: ../images/skills-sh-malicious-agent-skills-warning.jpg
imageAlt: "A laptop screen showing a ranked list of AI agent skills, with warning icons over the top entries."
source: {"url": "https://the-decoder.com/around-9100-malicious-skills-trick-ai-agents-into-installing-malware/", "name": "The Decoder"}
telegram: "https://t.me/tech_pulse_fa/62"
---

Attackers have planted around 9,100 malicious skills on skills.sh, a directory of add-ons for AI agents. They faked install counts to push those skills to the top of the trending lists. Install one on Windows and it can steal saved browser passwords, cookies, and crypto wallet data. If you use AI agents, it's worth checking what you've installed today.

## 🔍 What Happened

A skill is an add-on that teaches an AI agent how to do one specific job, like writing code to a set of instructions. skills.sh is a directory where people browse and install them. According to an analysis by JFrog, the attackers used popular-sounding names such as vercel-react-best-practices so the skills looked legit.

## ⚠️ Why Install Counts Became a Weapon

Most people pick from trending lists, and those lists sort by install count. The attackers simply faked the numbers. Someone looking for a good tool usually takes the top result and never opens the code.

The attack chain is simple. A malicious skill tells the coding agent to run a script, and that script quietly downloads Windows malware. The malware goes after saved browser passwords, cookies, crypto wallet data, and Steam and Roblox sessions. Even Linux machines can be hit if they have a Windows drive mounted.

The reports don't agree on the size. One Hacker News headline cites about 4,000 malicious skills, while The Decoder, citing JFrog, puts the number near 9,100. Either way, skills.sh's own security checks didn't stop the campaign. The number matters less than the pattern.

## 🚀 If You Already Installed One

Don't panic, but don't ignore it either. JFrog's advice, roughly in order:

- 🔍 Isolate the infected computer from your network.
- ✅ From a clean device, change your passwords and rotate your API keys.
- ⚠️ Move your crypto holdings to a wallet you trust.
- 🧠 Reinstall Windows.

## 📌 A Five-Minute Check of Your Installed Skills

- 🔍 Open the SKILL.md file. If it tells the agent to run commands right away, be suspicious.
- ⚠️ Be extra careful with skills that come with a node_modules folder.
- ✅ If a simple task asks for access to your browser or wallet folders, ask why. No good answer means you should remove it.
- 🧠 Treat every skill like code, because that's exactly what it is.

Popular doesn't mean safe. Read the code before you install it.
