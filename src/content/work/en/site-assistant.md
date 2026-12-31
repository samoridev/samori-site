---
title: "Site assistant and support bot"
summary: "One written brief, two places to ask: the chat on this site and a Telegram bot. Both answer in the visitor's language, hand the conversation to me when they should, and stay inside strict limits."
status: live
year: 2026
role: "Design and build"
stack: ["n8n", "OpenRouter", "Claude Haiku", "Telegram Bot API"]
order: 3
link: "https://t.me/SAMORIDEV_SUPPORTBOT"
linkLabel: "Open the Telegram bot"
seo_title: "AI Site Assistant and Telegram Support Bot | SAMORI"
seo_description: "One brief, two places to ask: the chat on this site and a Telegram bot. Both answer in the visitor's language and hand the chat to me when they should."
---
## The problem

People have questions when I am asleep or busy: what exactly do you build, how does a project go, can it work with my shop? A contact form makes them wait a day. A generic chatbot answers at once, but it makes things up, promises prices and is easy to run up a bill on.

## What it does

- Answers questions about my services, my projects and how a project goes, from a written brief of facts, not from the open web.
- Replies in the visitor's language, Persian or English. Right-to-left lines stay readable even when they start with an English word or a number.
- Never invents a price or a promise. When it cannot help, or someone asks for a person, it says so and offers a hand-over: buttons on the site, and on Telegram a message with my Telegram and email.
- Sends people who want to start a project to the contact form.
- The same brief powers the Telegram bot [@SAMORIDEV_SUPPORTBOT](https://t.me/SAMORIDEV_SUPPORTBOT). It remembers the last few messages of a conversation, and it tells me once a day about each new person who writes, with their first message, so a client is never missed.

## How it is built

Two small n8n workflows, one for the site and one for Telegram. A check runs before any model is called: at most 800 characters a message, the last 12 turns of a conversation, 12 messages per person every 10 minutes and 200 a day in total. Only then does Claude Haiku answer through OpenRouter, with a free model as the fallback. The site's webhook only accepts requests from this site. The bot keeps its short memory in the workflow itself: it forgets a conversation after two hours, keeps nothing longer than a day, and needs no database.

On a phone the chat opens full screen and follows the keyboard, so the text box is never hidden.

## What I learned

The brief is the product. The assistant is exactly as good as the facts it is given, and it needs to be told just as clearly what it must not promise. And limits come first: they are what make it safe to put a model on a public page.

## Try it

The chat button is in the corner of every page. If you want one for your own site or Telegram, answering from your own material, [tell me about it](/contact/?topic=assistant).
