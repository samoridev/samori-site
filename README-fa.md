# سایت SAMORI (samori.tech)

سایت ثابت با Astro، روی همان سرور n8n. هر تغییری که به شاخهٔ `main` برسد، حدود دو تا سه دقیقه بعد روی سایت است.

## مسیر انتشار

1. تغییر به `main` می‌رسد (از طرف تو، Claude یا موتور محتواساز).
2. GitHub Actions سایت را می‌سازد و فایل‌های آماده را روی شاخهٔ `live` می‌گذارد.
3. روی سرور، کانتینر `sync` هر دقیقه شاخهٔ `live` را می‌خواند و `nginx` همان را نشان می‌دهد.
4. Traefik که جلوی n8n است، HTTPS و دامنه را می‌دهد. `www.samori.tech` به `samori.tech` می‌رود.

## گذاشتن نوشتهٔ تازه

یک فایل در `src/content/posts/` با نام `YYYY-MM-DD-<slug>.md`:

```markdown
---
title: "تیتر نوشته"
description: "یک یا دو جمله که در فهرست و گوگل دیده می‌شود."
date: 2026-12-09
slug: english-words-with-dashes
tags: ["هوش مصنوعی", "OpenAI"]
cover: /images/posts/english-words-with-dashes.jpg
coverAlt: "توضیح کوتاه عکس"
source: engine
telegram: https://t.me/tech_pulse_fa/123
sources:
  - title: "نام منبع"
    url: https://example.com/article
draft: false
---

متن نوشته با Markdown.
```

- فقط `title`، `description` و `date` لازم‌اند. بقیه اختیاری است.
- `slug` نشانی صفحه است: فقط حرف انگلیسی کوچک، عدد و خط تیره. صفحه می‌شود `/blog/<slug>/`.
- عکس جلد در `public/images/posts/` می‌رود. عکس خبرگزاری‌ها را اینجا نگذار؛ فقط عکس ساخت خودمان.
- `draft: true` یعنی نوشته ساخته نمی‌شود و دیده نمی‌شود.
- موتور محتواساز همین قالب را با `source: engine` می‌نویسد.

## پروژه‌ها و متن‌های ثابت

- هر پروژه یک فایل در `src/content/projects/` است. `status` یکی از `live`، `building` یا `planned` است.
- نام برند، توضیح، متن صفحهٔ اول و لینک تلگرام در `src/site.config.ts` است.
- لوگوها از فایل‌های `F:\brand` ساخته می‌شوند: `node scripts/brand-assets.mjs F:/brand`

## روی کامپیوتر خودت

```bash
npm install
npm run dev      # پیش‌نمایش با تغییر زنده در http://localhost:4321
npm run build    # ساخت نهایی در dist/
```

## روی سرور

فایل‌های پوشهٔ `deploy/` در `/opt/samori-site` سرور هستند. کلید `deploy_key` فقط خواندنی است و فقط روی سرور می‌ماند.

```bash
cd /opt/samori-site
docker compose ps
docker compose logs --tail 20 sync
docker compose up -d     # بعد از تغییر docker-compose.yml یا nginx.conf
```
