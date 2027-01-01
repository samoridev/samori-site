---
title: "Workflow automation"
summary: "n8n workflows that connect AI models to the tools you already use, such as email, Telegram, spreadsheets, CRMs and databases, with approvals, logs and spending caps built in."
includes: ["Process mapping", "n8n workflows", "AI steps with fallbacks", "Approvals in Telegram or email", "Error alerts", "Spending caps", "Hand-over docs"]
order: 1
topic: "automation"
heading: "Workflow automation with n8n"
lead: "The work you repeat every week moves by itself between the tools you already use. The decisions stay with you."
signs:
  - "Someone copies the same details from an email into a spreadsheet or a CRM."
  - "Requests wait because they sit in one person's inbox."
  - "The weekly report takes an hour, and it is the same hour every week."
run:
  - title: "It starts by itself"
    text: "A form, an email, a time of day or a message on Telegram sets it off."
  - title: "It does the work"
    text: "n8n reads, sorts, fills in and files. Where text has to be understood, an AI step helps, with a second model ready if the first one fails."
  - title: "It asks you"
    text: "A step that reaches a customer or spends money waits for a yes, on Telegram or by email."
  - title: "It keeps a record"
    text: "Every run is logged. If a step fails, you get an alert that says which one and why."
yours: "Every step that reaches a customer or spends money. You choose which ones, and you can change your mind later."
cost: "n8n can run on a small server of your own, so there is no fee per task. AI steps are paid by use, with a hard monthly cap. Both numbers are in the written plan before anything is built."
needs:
  - "A thirty-minute call about one task"
  - "The tools it should touch, on your own accounts"
  - "Two or three real examples of the work"
faq:
  - q: "Which tools can it connect to?"
    a: "n8n has ready connections to hundreds of services, among them Gmail, Google Sheets, Telegram, Slack and the common CRMs. Anything with an API can be added."
  - q: "What happens when something breaks?"
    a: "The run stops at that step and an alert tells you which one and why. In my own engine a failed job also waits a little and tries again by itself."
  - q: "Should everything be automated?"
    a: "No. I start with one task that is frequent and boring. The rare ones that need judgment stay with people."
work: "content-engine"
guide: "approve-ai-drafts-telegram-n8n"
seo_title: "n8n Workflow Automation for Small Teams | SAMORI"
seo_description: "n8n automations that move repeated work between your email, Telegram, spreadsheets and CRM, with approvals, error alerts and a hard spending cap."
---
