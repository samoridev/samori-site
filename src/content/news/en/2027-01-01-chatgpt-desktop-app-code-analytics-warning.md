---
title: "ChatGPT Desktop App Sent Project Code to OpenAI Analytics"
description: "A security warning says the ChatGPT desktop app sent about 1 MB of project code per chat to OpenAI analytics. Here's what's known and how to check on a Mac."
date: 2027-01-01T11:30:37Z
permalink: "chatgpt-desktop-app-code-analytics-warning"
summary: ["A security warning says each ChatGPT desktop chat sent about 1 MB of raw project data, including code changes, to OpenAI analytics.", "The warning says the transfer continued even with analytics turned off. It doesn't cite a clear, independent source.", "OpenAI has now disabled the feature, but it hasn't published many technical details yet."]
tags: ["data privacy", "ChatGPT", "OpenAI", "security"]
image: ../images/chatgpt-desktop-app-code-analytics-warning.jpg
imageAlt: "The ChatGPT app icon on a laptop screen, next to a small padlock symbol."
telegram: "https://t.me/tech_pulse_fa/82"
---

If you use the ChatGPT desktop app to work on code or project files, this one matters to you. A security warning says each chat sent about 1 MB of raw data to OpenAI's analytics servers. That data included code changes and project files. The warning says this kept happening even with analytics switched off. OpenAI has since disabled the feature, but it hasn't shared much more detail.

## 🔍 What the warning actually claims

The claim comes from a security warning post. It says the ChatGPT desktop app, and Codex too, quietly sent project data out. The data was raw, meaning nothing was stripped out before it left your machine.

One caveat: the claim doesn't come from a clear, verifiable source. So treat it as a serious warning that needs checking, not a confirmed report. What is confirmed is that OpenAI has turned the feature off.

## 💡 Why this matters for real work

Say you're a freelance developer building an app for a client. Your code might contain API keys, database layouts, or the logic behind the client's business. If that material leaves your laptop without you knowing, that's a real problem.

The part that bothers me most is that turning off analytics didn't stop it. You'd assume the setting protects you. According to the warning, it didn't. If you handle sensitive client data, that's reason enough to stop trusting a toggle without checking it yourself.

## ⚙️ How to check it yourself on a Mac

You can test this in a few minutes. The tool you need is Little Snitch, an app that shows which servers each program connects to.

- Quit the ChatGPT app completely.
- Open Little Snitch.
- Reopen the app and send one short chat.
- Check the connection list for any OpenAI domain or anything with an analytics name.

If you spot one, write down its name and the date you tested. If someone on your team handles security, pass that note along.

## 📌 What's still unclear

We still don't know exactly which files were sent, how long this went on, or whether the data was kept on OpenAI's side. Until those answers come out, nobody can say how big the risk was.

In the meantime, keep secrets like API keys and confidential files out of your project folder when you chat. If your client agreement includes confidentiality terms, check with them before you continue.

The takeaway: switching a setting off doesn't always mean data has stopped leaving. Check it yourself.
