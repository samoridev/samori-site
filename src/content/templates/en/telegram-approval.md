---
title: "n8n template: AI draft, approved in Telegram"
summary: "An n8n workflow that writes a short post with AI every morning, sends it to you in Telegram with two buttons, and posts it to your channel only after you press ✅."
seo_title: "Free n8n Template: Approve AI Posts in Telegram | SAMORI"
seo_description: "Free n8n workflow: AI writes a draft every morning, Telegram asks you to approve it, and only approved posts go to your channel. Import it in a minute."
file: "/downloads/telegram-approval.n8n.json"
format: "n8n workflow (JSON)"
includes:
  - "A schedule that runs every morning at 9 (change it to any time)"
  - "One Settings box: your topic, your chat, your channel and the model"
  - "A draft written through OpenRouter, so you can use any model with one key"
  - "A Telegram message with ✅ Post it and ❌ Skip, which waits up to 24 hours"
  - "The post goes to your channel only after ✅"
needs:
  - "n8n 2.0 or newer, self-hosted or n8n Cloud, reachable from the internet (Telegram buttons call it back)"
  - "An OpenRouter key (a short post costs well under one US cent)"
  - "A Telegram bot from @BotFather, added to your channel as an admin"
order: 1
---

This is the smallest version of the idea my content engine is built on: **AI writes, a person decides.** Nothing reaches your readers until you press a button on your phone.

## How to set it up

1. In n8n, open **Workflows → Import from file** and choose the file.
2. Open **Settings** and write your topic, your own Telegram chat id, your channel (for example `@my_channel`) and the model you want.
3. In **Write draft**, add your OpenRouter credential. In the two Telegram nodes, add your bot.
4. Press **Test workflow** once. A draft arrives in your Telegram with two buttons.
5. When you like it, turn the workflow on.

## Where to go next

- Change the prompt in **Settings** to your own voice and rules. The prompt pack has the ones I use.
- Add a review step before Telegram: a second model call that scores the draft and sends it back once if it is weak.
- Log the cost of each run. OpenRouter returns it with every answer.
